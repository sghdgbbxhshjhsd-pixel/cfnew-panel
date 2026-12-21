import { createSubscriptionEngine } from './engine.mjs';
import { loadPreferredCatalog, rankedPreferredResponse } from './preferred-sources.mjs';
import { isPublicAddress, fetchPreferredList, probePreferred } from './preferred.mjs';
import { PANEL_VERSION, coreRelease } from './release.mjs';
import themeCss from './theme.css';
import indexHtml from './index.html';
import bridgeJs from './bridge.txt';
import geistFont from './geist.woff2';
import geistMonoFont from './geist-mono.woff2';
import rulesNotice from './singbox-rules.NOTICE.md';
import rulesLicenseText from './singbox-rules.LICENSE';

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const privateTesting = process.env.CFNEW_ALLOW_PRIVATE === 'yes';
const theme = '<style>' + themeCss + '</style>';
const landing = indexHtml.replace('__CFNEW_PANEL_VERSION__', PANEL_VERSION).replace('</head>', theme + '</head>');
const bridge = bridgeJs;
// Geist 字体随面板下发，不走外部 CDN；许可见 geist.LICENSE
const fonts = { '/fonts/geist.woff2': geistFont, '/fonts/geist-mono.woff2': geistMonoFont };
const rulesLicense = rulesNotice + '\n' + rulesLicenseText;
const safeJson = value => JSON.stringify(value).replaceAll('<', '\\u003c');
const preferredAuth = new Map();

async function authorizePreferred(workerBase, uuid) {
  workerBase = selectWorker(workerBase);
  const key = workerBase + '/' + uuid;
  let entry = preferredAuth.get(key);
  if (!entry || entry.expires < Date.now()) {
    entry = { expires: Date.now() + 30000, pending: loadWorkerConfig(workerBase, uuid) };
    if (preferredAuth.size >= 128) preferredAuth.delete(preferredAuth.keys().next().value);
    preferredAuth.set(key, entry);
  }
  try { await entry.pending; }
  catch (error) { if (preferredAuth.get(key) === entry) preferredAuth.delete(key); throw error; }
}

export function normalizeWorker(value) {
  const url = new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value);
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) throw new Error('请输入 Worker 域名');
  if (!privateTesting && url.protocol !== 'https:' && url.hostname !== '127.0.0.1' && url.hostname !== 'localhost') throw new Error('Worker 须使用 HTTPS');
  if (url.pathname !== '/' && url.pathname !== '') throw new Error('域名中不要带路径');
  return url.origin;
}

function allowedWorker() {
  const value = String(process.env.w || '').trim();
  if (!value) return '';
  try { return normalizeWorker(value); }
  catch { throw Object.assign(new Error('面板 w 配置无效，请填写 Worker 的 HTTPS 根地址'), { status: 503 }); }
}

function selectWorker(value) {
  const allowed = allowedWorker();
  const workerBase = normalizeWorker(String(value || allowed).trim());
  if (allowed && workerBase !== allowed) throw Object.assign(new Error('此面板仅允许接入指定的 Worker'), { status: 403 });
  return workerBase;
}

export function normalizeAccess(value) {
  const access = String(value || '').trim().replace(/^\/+|\/+$/g, '');
  if (!access || access.length > 2048 || /[?#\\\u0000-\u0020\u007f]/.test(access)) throw new Error('请填写 UUID 或自定义路径');
  let decoded;
  try { decoded = decodeURIComponent(access); } catch { throw new Error('自定义路径格式无效'); }
  if (/[?#\\\u0000-\u0020\u007f]/.test(decoded) || decoded.split('/').some(part => part === '.' || part === '..')) throw new Error('自定义路径格式无效');
  return uuidPattern.test(access) ? access.toLowerCase() : new URL('/' + access, 'https://path.invalid').pathname.slice(1);
}

const workerAddresses = new Map();
const recentConfig = new Map();

async function requestWorkerApi(workerBase, uuid, suffix, method = 'GET', body = undefined) {
  workerBase = selectWorker(workerBase);
  // 合并版：面板与内核在同一 Worker，内部直调内核，不经公网回环。
  const core = globalThis.__cfnewCore;
  if (!core) throw new Error('内核未就绪');
  const request = new Request(workerBase + '/' + uuid + suffix, {
    method,
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0 (compatible; CFnewPanel)' },
    ...(body !== undefined ? { body } : {}),
  });
  const response = await core.fetch(request, globalThis.__cfnewEnv, globalThis.__cfnewCtx);
  return { status: response.status, body: await response.text() };
}

export async function loadWorkerConfig(workerBase, access) {
  workerBase = selectWorker(workerBase);
  const uuid = normalizeAccess(access);
  const key = workerBase + '/' + uuid;
  const recent = recentConfig.get(key);
  if (recent && recent.expires > Date.now()) return recent.config;
  recentConfig.delete(key);
  const response = await requestWorkerApi(workerBase, uuid, '/api/config');
  if (response.status !== 200) throw Object.assign(new Error('读取配置失败，请确认 Worker 域名、UUID 或自定义路径和核心版本'), { upstreamStatus: response.status });
  const config = JSON.parse(response.body);
  if (!config || Array.isArray(config) || typeof config !== 'object' || typeof config.kvEnabled !== 'boolean') throw new Error('该地址没有兼容的配置接口');
  const resolvedUuid = typeof config.uuid === 'string' ? config.uuid.toLowerCase() : uuidPattern.test(uuid) ? uuid : '';
  if (!uuidPattern.test(resolvedUuid)) throw new Error('请更新精简内核后再使用自定义路径登录');
  return { ...config, uuid: resolvedUuid };
}

function targetForAgent(agent = '') {
  const ua = (agent || '').toLowerCase();
  if (ua.includes('sing-box') || ua.includes('singbox')) return 'singbox';
  if (ua.includes('clash') || ua.includes('mihomo') || ua.includes('stash')) return 'clash';
  if (ua.includes('surge')) return 'surge';
  if (ua.includes('loon')) return 'loon';
  if (ua.includes('quantumult')) return 'quanx';
  return 'base64';
}

async function handleWorkerApi(request, workerBase, access, suffix) {
  try {
    workerBase = selectWorker(workerBase);
    access = normalizeAccess(access);
    if (!['/api/config', '/api/preferred-ips', '/region', '/test-api'].includes(suffix) || !['GET', 'POST', 'DELETE'].includes(request.method)) throw new Error('接口不支持');
    if (suffix === '/api/config' && request.method === 'GET') return Response.json(await loadWorkerConfig(workerBase, access));
    const uuid = uuidPattern.test(access) ? access : (await loadWorkerConfig(workerBase, access)).uuid;
    const result = await requestWorkerApi(workerBase, uuid, suffix, request.method, request.method === 'GET' ? undefined : await request.text());
    let value;
    try { value = JSON.parse(result.body); } catch {}
    if (!value || Array.isArray(value) || typeof value !== 'object') {
      return Response.json({ success: false, message: result.status === 413 ? '配置过大，请减少优选条目或改用列表 URL' : 'Worker 返回无效响应（HTTP ' + result.status + '），请稍后重试' }, { status: result.status >= 400 ? result.status : 502 });
    }
    if (result.status === 200 && request.method !== 'GET') {
      const key = workerBase + '/' + uuid;
      if (value.success && value.config) {
        if (recentConfig.size >= 128) recentConfig.delete(recentConfig.keys().next().value);
        // 以 Worker 已成功持久化后的有效快照消除 KV 跨边缘的短暂旧值。
        recentConfig.set(key, { expires: Date.now() + 70000, config: { ...value.config, uuid, kvEnabled: true } });
      } else if (value.success) recentConfig.delete(key);
    }
    return new Response(result.body, { status: result.status, headers: { 'Content-Type': 'application/json' } });
  } catch (error) { return Response.json({ success: false, message: error.message }, { status: error.status || 400 }); }
}

export async function handlePanel(request) {
  const url = new URL(request.url);
  if (url.pathname.startsWith('/worker-api/')) {
    const match = url.pathname.match(/^\/worker-api\/([^/]+)\/([0-9a-f-]+)(\/.*)$/i);
    if (!match || !uuidPattern.test(match[2])) return Response.json({ success: false, message: '接口地址无效' }, { status: 400 });
    return handleWorkerApi(request, Buffer.from(match[1], 'base64url').toString('utf8'), match[2], match[3]);
  }
  let boundWorker;
  try { boundWorker = allowedWorker(); }
  catch (error) { return new Response(error.message, { status: error.status || 503 }); }
  if (boundWorker) {
    const match = url.pathname.match(/^\/(.+)(\/api\/config|\/api\/preferred-ips|\/region|\/test-api)\/?$/);
    if (match) return handleWorkerApi(request, boundWorker, match[1], match[2]);
  }
  if (['/api/preferred/probe', '/api/preferred/list'].includes(url.pathname)) {
    if (request.method !== 'POST') return Response.json({ message: '只支持 POST' }, { status: 405 });
    try {
      const data = await request.json();
      const workerBase = selectWorker(data.host);
      const uuid = normalizeAccess(data.uuid);
      await authorizePreferred(workerBase, uuid);
      if (url.pathname.endsWith('/list')) return new Response(await fetchPreferredList(data.url, request.signal), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      return Response.json(await probePreferred(workerBase, data.address, data.port, request.signal));
    } catch (error) {
      return Response.json({ success: false, message: error.message, latency: -1 }, { status: error.status || 400 });
    }
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('只支持 GET', { status: 405 });
  if (fonts[url.pathname]) return new Response(fonts[url.pathname], { headers: { 'Content-Type': 'font/woff2', 'Cache-Control': 'public, max-age=31536000, immutable', 'Access-Control-Allow-Origin': '*' } });
  if (url.pathname === '/health') return Response.json({ ok: true });
  if (url.pathname.startsWith('/preferred/')) {
    return await rankedPreferredResponse(url.pathname, request.method) || new Response('Not Found', { status: 404 });
  }
  if (url.pathname === '/rules-license') return new Response(rulesLicense, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' } });
  if (url.pathname === '/') {
    if (boundWorker) return new Response('hello', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    try { return new Response(landing, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }); }
    catch (error) { return new Response(error.message, { status: error.status || 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }
  }
  const legacy = ['/panel', '/sub'].includes(url.pathname) && (!boundWorker || url.searchParams.has('uuid') || url.searchParams.has('host'));
  const protectedPath = /^\/(?:api|data|public|tools)(?:\/|$)/.test(url.pathname) || url.pathname.startsWith('/.') || /^\/(?:server\.mjs|engine\.mjs|preferred\.mjs|release\.mjs|package(?:-lock)?\.json|index\.html|bridge\.js|theme\.css|favicon\.ico|robots\.txt)$/.test(url.pathname);
  if (!legacy && (!boundWorker || protectedPath)) return new Response('Not Found', { status: 404 });
  const pathname = url.pathname.replace(/\/+$/, '');
  const subscription = legacy ? url.pathname === '/sub' : pathname.endsWith('/sub') && pathname.length > 4;
  try {
    const workerBase = selectWorker(url.searchParams.get('host'));
    const access = normalizeAccess(legacy ? url.searchParams.get('uuid') : pathname.slice(1, subscription ? -4 : undefined));
    const config = await loadWorkerConfig(workerBase, access);
    const uuid = config.uuid;
    const engine = createSubscriptionEngine(config, uuid, { catalog: loadPreferredCatalog });
    // 节点生成用 Worker 主机，不能误用面板主机作为 SNI/Host。
    const workerUrl = new URL(workerBase + '/' + uuid + '/sub');
    workerUrl.searchParams.set('target', url.searchParams.get('target') || targetForAgent(request.headers.get('User-Agent')));
    if (url.searchParams.get('region')) workerUrl.searchParams.set('region', url.searchParams.get('region'));
    if (subscription) return await engine.subscribe(new Request(workerUrl, { headers: request.headers }));
    const rendered = await engine.render(new Request(workerBase + '/' + uuid, { headers: request.headers }));
    const subParams = new URLSearchParams({ host: workerBase, uuid });
    const context = { host: workerBase, uuid, apiBase: boundWorker ? '/' + uuid : '/worker-api/' + Buffer.from(workerBase).toString('base64url') + '/' + uuid, subPath: boundWorker ? '/' + uuid + '/sub' : '/sub?' + subParams, ...(boundWorker ? { panelPath: '/' + uuid } : {}), config, release: coreRelease(config) };
    const boot = '<script>window.CFNEW=' + safeJson(context) + ';window.CFNEW.subUrl=location.origin+window.CFNEW.subPath;' + bridge + '</script>';
    let html = await rendered.text();
    html = html.replace('<head>', '<head>' + boot + theme);
    return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  } catch (error) {
    if (subscription) return new Response('订阅更新失败：' + error.message, { status: error.status || 503 });
    if (!legacy && [403, 404].includes(error.upstreamStatus)) return new Response('Not Found', { status: 404 });
    const message = String(error.message).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
    return new Response('<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>连接未完成</title>' + theme + '<body class="landing"><main><div class="brand">CFNEW</div><h1>连接未完成</h1><p>' + message + '</p><a href="/">返回重新填写</a></main></body></html>', { status: error.status || 400, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
}
