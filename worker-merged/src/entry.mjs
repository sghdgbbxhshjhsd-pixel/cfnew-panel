// CFnew 合并版入口：精简内核（代理转发）+ 独立面板（配置/订阅生成）单 Worker。
// 路由：WS upgrade、XHTTP 与内核 API 走内核；面板页/订阅/静态资源走面板。
// 面板以 bound 模式运行（w = 本 Worker 域名），读配置内部直调内核，不经公网。
import core from './core.js';
import { handlePanel } from './server.mjs';

const RULES_URL = 'https://raw.githubusercontent.com/sghdgbbxhshjhsd-pixel/cfnew-panel/main/src/singbox-rules.json.gz';
let rulesLoading;

async function ensureSingboxRules() {
  if (globalThis.__cfnewSingboxRules) return;
  if (!rulesLoading) {
    rulesLoading = (async () => {
      const response = await fetch(RULES_URL);
      if (!response.ok) throw new Error('sing-box 规则快照拉取失败 HTTP ' + response.status);
      const text = await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).text();
      globalThis.__cfnewSingboxRules = JSON.parse(text);
    })().catch(error => { rulesLoading = undefined; throw error; });
  }
  await rulesLoading;
}

function isPanelPath(url, request) {
  const path = url.pathname.replace(/\/+$/, '') || '/';
  if (path.startsWith('/fonts/') || path.startsWith('/preferred/') || path.startsWith('/worker-api/')) return true;
  if (['/health', '/rules-license', '/panel', '/sub', '/api/preferred/probe', '/api/preferred/list'].includes(path)) return true;
  // /<入口> 面板页与 /<入口>/sub 订阅；入口为自定义路径 d（如 /cfwk）或 UUID。
  // 内核 API 后缀（/api/config 等）也交面板的 bound 模式处理，内部再直调内核。
  if (/^\/(.+)(\/sub|\/api\/config|\/api\/preferred-ips|\/region|\/test-api)$/.test(path)) return true;
  if (request.method === 'GET' && /^\/[^/]+$/.test(path) && path !== '/') {
    // 单段路径：可能是面板入口，也可能是内核的其它路径。
    // 内核单段 GET 只有 /（hello）与入口 API；其余返回 404，
    // 交给面板处理可让 /cfwk 与 /<uuid> 打开控制台，无效入口面板返回 404。
    return true;
  }
  return false;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const upgrade = (request.headers.get('Upgrade') || '').toLowerCase();
    if (upgrade === 'websocket') return core.fetch(request, env, ctx);
    if (isPanelPath(url, request)) {
      globalThis.__cfnewCore = core;
      globalThis.__cfnewEnv = env;
      globalThis.__cfnewCtx = ctx;
      try { process.env.w = url.origin; } catch {}
      if ((url.searchParams.get('target') || '') === 'singbox') {
        try { await ensureSingboxRules(); } catch (error) {
          return new Response('订阅更新失败：' + error.message, { status: 503 });
        }
      }
      let response;
      try {
        response = await handlePanel(request);
        if (response.status === 404 && request.method === 'GET' && /^\/[^/]+$/.test(url.pathname)) {
          const retry = new URL(request.url); retry.pathname += '/';
          response = await handlePanel(new Request(retry, request));
        }
      }
      catch (error) { return new Response('面板处理失败：' + (error && error.stack || error), { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }
      const headers = new Headers(response.headers);
      headers.set('Cache-Control', 'no-store');
      headers.set('Referrer-Policy', 'no-referrer');
      headers.set('X-Content-Type-Options', 'nosniff');
      return new Response(request.method === 'HEAD' ? null : response.body, { status: response.status, headers });
    }
    return core.fetch(request, env, ctx);
  },
};
