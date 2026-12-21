# CFnew 合并版 Worker（内核 + 面板单 Worker）

把 cfnew 精简内核（代理转发）与 cfnew-panel 独立面板（配置/订阅生成）合并成一个
Cloudflare Worker，面板与订阅都在自己的域名下，不再依赖作者面板 cfnew.xy.kg。

- 内核：byJoey/cfnew 精简内核 2026.10.17.2（`src/core.js`，原样）
- 面板：byJoey/cfnew-panel 源码（`src/engine.mjs`、`src/server.mjs` 等，见下方裁剪/适配）
- 入口：`src/entry.mjs` 路由分发；构建产物 `_worker.js`（gzip 约 260KB，免费版可部署）

## 路由

| 路径 | 处理 |
| --- | --- |
| WS upgrade、XHTTP POST、`/` | 内核 |
| `/<入口>`（自定义路径 `d` 或 UUID） | 面板控制台 |
| `/<入口>/sub?target=jk\|clash\|base64\|singbox\|...` | 订阅生成 |
| `/<入口>/api/config`、`/region`、`/test-api`、`/api/preferred-ips` | 面板 bound 模式，内部直调内核 |
| `/fonts/*`、`/preferred/*`、`/rules-license`、`/health` | 面板静态/接口 |

面板以 bound 模式运行（`w` = 本 Worker 域名，运行时自动设置），读/写配置内部直调
内核，不经公网回环。

## 部署

1. Worker 变量 `u` = 自己的 UUID；绑定 KV，名称 `C`（存配置，键 `c`）。
2. 兼容日期 `2026-01-20`，开启 `nodejs_compat` 兼容标志（面板用到 `node:net` 的
   `isIP`、`Buffer`、`process.env`）。
3. 上传本目录 `_worker.js` 部署，绑定自定义域名。
4. 打开 `https://你的域名/<入口>`（如 `/cfwk`）进面板；
   家宽订阅 `https://你的域名/<入口>/sub?target=jk`。

重新构建：`npm install && npm run build`，产物在 `dist/_worker.js`。

## 相对独立面板的适配/裁剪

- 静态资源（theme.css、index.html、bridge、Geist 字体、规则许可）内联打包，
  不再读文件系统。
- `singbox-rules.json.gz`（677KB）不打包，`target=singbox` 时从本仓库
  `main` 分支 raw 地址拉取并缓存（DecompressionStream 解压）。
- 优选目录 `preferred-catalog.json` 的在线更新地址改指本 fork 的
  `preferred-data` 分支；拉不到时用打包内置目录。
- 服务端优选探测（`/api/preferred/probe`）在 Worker 内无法指定出口 IP 做 TLS
  探测，返回不支持，请用客户端测速；优选列表拉取改为普通 `fetch`。
- 去掉 Node HTTP 服务器入口（`createPanelServer`），只保留 fetch 风格 `handlePanel`。
