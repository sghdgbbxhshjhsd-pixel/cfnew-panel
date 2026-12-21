import { isIP } from 'node:net';

const privateTesting = process.env.CFNEW_ALLOW_PRIVATE === 'yes';
const tlsPorts = new Set([443, 2053, 2083, 2087, 2096, 8443]);
const plainPorts = new Set([80, 8080, 8880, 2052, 2082, 2086, 2095]);

export function isPublicAddress(address) {
  const value = address.toLowerCase();
  if (isIP(value) === 4) {
    const [a, b] = value.split('.').map(Number);
    return !(a === 0 || a === 10 || a === 127 || a >= 224 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || (a === 198 && (b === 18 || b === 19)));
  }
  if (value.startsWith('::ffff:') && value.includes('.')) return isPublicAddress(value.slice(7));
  return isIP(value) === 6 && /^[23][0-9a-f]{3}:/.test(value) && !value.startsWith('2001:db8:');
}

export async function resolveAddress(host) {
  const clean = String(host).replace(/^\[|\]$/g, '');
  if (!isIP(clean) && !/^[a-z0-9.-]+$/i.test(clean)) throw new Error('地址格式无效');
  if (isIP(clean) && !privateTesting && !isPublicAddress(clean)) throw new Error('只能检测公网地址');
  return [{ address: clean, family: isIP(clean) || 4 }];
}

async function readPublic(url, { timeout = 8000, limit = 1048576, signal } = {}) {
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) throw new Error('来源须为 HTTP 或 HTTPS 地址');
  const host = url.hostname.replace(/^\[|\]$/g, '');
  if (isIP(host) && !privateTesting && !isPublicAddress(host)) throw new Error('只能检测公网地址');
  const response = await fetch(url, {
    signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(timeout)]) : AbortSignal.timeout(timeout),
    redirect: 'manual',
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; CFnewPanel)', 'Accept': '*/*' },
  });
  const body = (await response.text()).slice(0, limit);
  const headers = {};
  response.headers.forEach((v, k) => { headers[k.toLowerCase()] = v; });
  return { status: response.status, headers, body };
}

export function normalizePreferredList(text, defaultPort = '443') {
  const lines = text.split(/\r?\n/).map(line => line.trim()).filter(line => line && !line.startsWith('#'));
  if (!lines.length) return '';
  const headers = lines[0].split(',').map(value => value.trim());
  const ipIndex = headers.findIndex(value => /IP/i.test(value));
  if (lines.length > 1 && ipIndex >= 0 && headers.some(value => ['端口', '数据中心', '平均延迟', '下载速度'].some(label => value.includes(label)))) {
    const portIndex = headers.indexOf('端口'), tlsIndex = headers.indexOf('TLS');
    const nameIndex = ['国家', '城市', '数据中心'].map(label => headers.indexOf(label)).find(index => index >= 0);
    return lines.slice(1).flatMap(line => {
      const fields = line.split(',').map(value => value.trim());
      if (tlsIndex >= 0 && fields[tlsIndex]?.toLowerCase() !== 'true') return [];
      const host = fields[ipIndex];
      if (!host) return [];
      const wrapped = isIP(host) === 6 ? '[' + host + ']' : host;
      return [wrapped + ':' + (portIndex >= 0 ? fields[portIndex] : defaultPort) + (nameIndex !== undefined ? '#' + fields[nameIndex] : '')];
    }).join('\n');
  }
  return lines.flatMap(line => line.split(',').map(value => value.trim()).filter(Boolean)).join('\n');
}

export async function fetchPreferredList(value, signal) {
  let url = new URL(value);
  for (let redirects = 0; redirects <= 3; redirects++) {
    const response = await readPublic(url, { signal });
    if ([301, 302, 303, 307, 308].includes(response.status) && response.headers.location) {
      url = new URL(response.headers.location, url); continue;
    }
    if (response.status !== 200) throw new Error('列表来源返回 HTTP ' + response.status);
    return normalizePreferredList(response.body, url.searchParams.get('port') || '443');
  }
  throw new Error('列表来源重定向过多');
}

export async function probePreferred(workerBase, address, port, signal) {
  // 合并版运行在 Worker 内，无法像独立面板那样指定出口 IP 做 TLS 探测；
  // 优选探测请用客户端本地测速，或单独部署独立面板。
  return { success: false, latency: -1, colo: '', error: '合并版不支持服务端优选探测，请用客户端测速' };
}
