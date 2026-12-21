var __toBinary = Uint8Array.fromBase64 || /* @__PURE__ */ (() => {
  var table = new Uint8Array(128);
  for (var i = 0; i < 64; i++) table[i < 26 ? i + 65 : i < 52 ? i + 71 : i < 62 ? i - 4 : i * 4 - 205] = i;
  return (base64) => {
    var n = base64.length, bytes = new Uint8Array((n - (base64[n - 1] == "=") - (base64[n - 2] == "=")) * 3 / 4 | 0);
    for (var i2 = 0, j = 0; i2 < n; ) {
      var c0 = table[base64.charCodeAt(i2++)], c1 = table[base64.charCodeAt(i2++)];
      var c2 = table[base64.charCodeAt(i2++)], c3 = table[base64.charCodeAt(i2++)];
      bytes[j++] = c0 << 2 | c1 >> 4;
      bytes[j++] = c1 << 4 | c2 >> 2;
      bytes[j++] = c2 << 6 | c3;
    }
    return bytes;
  };
})();

// src/core.js
import { connect as Ae } from "cloudflare:sockets";
var ht = "2026.10.17.2";
var se = /* @__PURE__ */ new WeakMap();
var K = /* @__PURE__ */ new Map();
var He = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Expose-Headers": "X-ECH-Status, X-ECH-Config-Length", "Access-Control-Max-Age": "86400" };
function P(A, R = 200) {
  return new Response(JSON.stringify(A), { status: R, headers: { ...He, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}
function jn(A) {
  const R = new Headers(A.headers);
  for (const [C, k] of Object.entries(He)) R.set(C, k);
  return R.set("Cache-Control", "no-store"), new Response(A.body, { status: A.status, headers: R });
}
async function Bn(A, R = false) {
  if (!A) return {};
  const C = se.get(A);
  if (!R && C && Date.now() - C.time < 3e4) return { ...await C.value };
  const k = A.get("c", "json").then((N) => N || {});
  se.set(A, { time: Date.now(), value: k });
  try {
    return { ...await k };
  } catch (N) {
    throw se.delete(A), N;
  }
}
var Wn = { async fetch(A, R = {}, C) {
  try {
    return await $n(R)(A, R, C);
  } catch {
    return P({ error: "\u8BF7\u6C42\u5904\u7406\u5931\u8D25" }, 502);
  }
} };
function pt(A) {
  let R = 0, C = 0, k = false;
  const N = /* @__PURE__ */ new Set(), $ = new Error("Free \u4FDD\u62A4\uFF1A\u8FDE\u63A5\u9884\u7B97\u5DF2\u7528\u5B8C");
  return $.code = "FREE_CPU_BUDGET", { enabled: A, get exhausted() {
    return k;
  }, onExhausted(I) {
    N.add(I), k && I();
  }, consume(I) {
    if (A) {
      if (k) throw $;
      if (!Number.isSafeInteger(I) || I < 0 || R + I > 384 * 1024 || C >= 96) {
        k = true;
        for (const _ of N) try {
          _();
        } catch {
        }
        throw N.clear(), $;
      }
      R += I, C++;
    }
  } };
}
function $n(A) {
  const R = new TextDecoder();
  function C(e) {
    const n = atob(e), t = new Uint8Array(n.length);
    for (let r = 0; r < n.length; r++) t[r] = n.charCodeAt(r);
    return R.decode(t);
  }
  let k = "351c9981-04b6-4103-aa4b-864aa9c91469", N = "", $ = "", I = [], _ = [], Q = false, q = false, yt = false, wt = false, ee = true, J = "", B = "", gt = "", be = "", Re = true, Ne = false, Ie = false, ce = "", Pe = false, bt = "https://223.5.5.5/dns-query", mt = "cloudflare-ech.com", xt = "", Et = C("aHR0cHM6Ly91cmwudjEubWsvc3Vi"), Ut = true, Ct = true, St = true, Lt = false, Tt = false, D = null, M = {}, vt = 0, kt = "", v = pt(false);
  const F = { freeCpu: "no", wk: "", ev: "yes", et: "no", ex: "no", ech: "no", tp: "", customDNS: "https://223.5.5.5/dns-query", customECHDomain: "cloudflare-ech.com", alpn: "", d: "", p: "", yx: "", yxURL: "", s: "", homepage: "", scu: C("aHR0cHM6Ly91cmwudjEubWsvc3Vi"), ena: "no", epd: "yes", epi: "yes", egi: "yes", ae: "", rm: "", qj: "", dkby: "no", yxby: "", ipv4: "yes", ipv6: "yes", ispMobile: "yes", ispUnicom: "yes", ispTelecom: "yes", jk: "no" };
  function De(e, n = false) {
    if (e == null || e === "") return n;
    if (e === true || e === false) return e;
    const t = String(e).trim().toLowerCase();
    return t === "yes" || t === "true" || t === "1" || t === "on" ? true : t === "no" || t === "false" || t === "0" || t === "off" ? false : n;
  }
  function At(e, n = false) {
    return De(e, n) ? "yes" : "no";
  }
  function Ht(e) {
    const n = { ...F, ...e };
    return ["freeCpu", "ev", "et", "ex", "ech", "ena", "epd", "epi", "egi", "ipv4", "ipv6", "ispMobile", "ispUnicom", "ispTelecom", "jk"].forEach((t) => {
      n[t] = At(n[t], De(F[t]));
    }), n.ev === "no" && n.et === "no" && n.ex === "no" && (n.ev = "yes"), n.ech === "yes" && (n.dkby = "yes"), n;
  }
  function Rt(e, ...n) {
    if (e) {
      for (const t of n) if (e[t] !== void 0 && e[t] !== null && e[t] !== "") return e[t];
    }
  }
  function Nt(e = {}) {
    const n = { freeCpu: ["freeCpu", "FREE_CPU"], wk: ["wk", "WK"], ev: ["ev", "EV"], et: ["et", "ET"], ex: ["ex", "EX"], ech: ["ech", "ECH"], tp: ["tp", "TP"], customDNS: ["customDNS", "CUSTOMDNS", "CUSTOM_DNS"], customECHDomain: ["customECHDomain", "CUSTOMECHDOMAIN", "CUSTOM_ECH_DOMAIN"], alpn: ["alpn", "ALPN"], d: ["d", "D"], p: ["p", "P"], yx: ["yx", "YX"], yxURL: ["yxURL", "YXURL", "YX_URL"], s: ["s", "S"], homepage: ["homepage", "HOMEPAGE"], scu: ["scu", "SCU"], ena: ["ena", "ENA"], epd: ["epd", "EPD"], epi: ["epi", "EPI"], egi: ["egi", "EGI"], ae: ["ae", "AE"], rm: ["rm", "RM"], qj: ["qj", "QJ"], dkby: ["dkby", "DKBY"], yxby: ["yxby", "YXBY"], ipv4: ["ipv4", "IPV4"], ipv6: ["ipv6", "IPV6"], ispMobile: ["ispMobile", "ISPMOBILE", "ISP_MOBILE"], ispUnicom: ["ispUnicom", "ISPUNICOM", "ISP_UNICOM"], ispTelecom: ["ispTelecom", "ISPTELECOM", "ISP_TELECOM"], jk: ["jk", "JK"] }, t = {};
    for (const [r, o] of Object.entries(n)) {
      const a = Rt(e, ...o);
      a !== void 0 && (t[r] = a);
    }
    return t;
  }
  function ie(e = A) {
    return Ht({ ...Nt(e), ...M });
  }
  const Me = ["pp.xy.kg"];
  function Oe() {
    return { domain: Me[Math.floor(Math.random() * Me.length)], region: "CF", regionCode: "CF", port: 443 };
  }
  let Ve = [{ domain: C("UHJveHlJUC5ISy5DTUxpdXNzc3MubmV0"), region: "HK", regionCode: "HK", port: 443 }, { domain: C("UHJveHlJUC5VUy5DTUxpdXNzc3MubmV0"), region: "US", regionCode: "US", port: 443 }, { domain: C("UHJveHlJUC5TRy5DTUxpdXNzc3MubmV0"), region: "SG", regionCode: "SG", port: 443 }, { domain: C("UHJveHlJUC5KUC5DTUxpdXNzc3MubmV0"), region: "JP", regionCode: "JP", port: 443 }, { domain: C("UHJveHlJUC5LUi5DTUxpdXNzc3MubmV0"), region: "KR", regionCode: "KR", port: 443 }, { domain: C("UHJveHlJUC5ERS5DTUxpdXNzc3MubmV0"), region: "DE", regionCode: "DE", port: 443 }, { domain: C("UHJveHlJUC5TRS5DTUxpdXNzc3MubmV0"), region: "SE", regionCode: "SE", port: 443 }, { domain: C("UHJveHlJUC5OTC5DTUxpdXNzc3MubmV0"), region: "NL", regionCode: "NL", port: 443 }, { domain: C("UHJveHlJUC5GSS5DTUxpdXNzc3MubmV0"), region: "FI", regionCode: "FI", port: 443 }, { domain: C("UHJveHlJUC5HQi5DTUxpdXNzc3MubmV0"), region: "GB", regionCode: "GB", port: 443 }, { domain: C("UHJveHlJUC5PcmFjbGUuY21saXVzc3NzLm5ldA=="), region: "Oracle", regionCode: "Oracle", port: 443 }, { domain: C("UHJveHlJUC5EaWdpdGFsT2NlYW4uQ01MaXVzc3NzLm5ldA=="), region: "DigitalOcean", regionCode: "DigitalOcean", port: 443 }, { domain: C("UHJveHlJUC5WdWx0ci5DTUxpdXNzc3MubmV0"), region: "Vultr", regionCode: "Vultr", port: 443 }, { domain: C("UHJveHlJUC5NdWx0YWNvbS5DTUxpdXNzc3MubmV0"), region: "Multacom", regionCode: "Multacom", port: 443 }];
  const X = atob("aW52YWxpZCBkYXRh"), It = atob("aW52YWxpZCB1c2Vy"), Pt = atob("Y29tbWFuZCBpcyBub3Qgc3VwcG9ydGVk"), Dt = atob("VURQIHByb3h5IG9ubHkgZW5hYmxlIGZvciBETlMgd2hpY2ggaXMgcG9ydCA1Mw=="), Mt = atob("aW52YWxpZCBhZGRyZXNzVHlwZQ=="), Ot = atob("YWRkcmVzc1ZhbHVlIGlzIGVtcHR5"), Vt = atob("d2ViU29ja2V0LmVhZHlTdGF0ZSBpcyBub3Qgb3Blbg=="), te = atob("SW52YWxpZCBTT0NLUyBhZGRyZXNzIGZvcm1hdA=="), Jt = atob("bm8gYWNjZXB0YWJsZSBtZXRob2Rz"), jt = atob("c29ja3Mgc2VydmVyIG5lZWRzIGF1dGg="), Bt = atob("ZmFpbCB0byBhdXRoIHNvY2tzIHNlcnZlcg=="), Je = atob("ZmFpbCB0byBvcGVuIHNvY2tzIGNvbm5lY3Rpb24="), je = atob("ZmFpbCB0byBvcGVuIHByb3h5IHR1bm5lbA=="), me = atob("aW52YWxpZCBwcm94eSByZXNwb25zZQ=="), Be = atob("c29ja3M1Oi8v"), $e = atob("c29ja3M6Ly8="), Ge = atob("aHR0cDovLw=="), We = atob("aHR0cHM6Ly8="), $t = atob("Q09OTkVDVA=="), Gt = atob("IEhUVFAvMS4x"), Wt = atob("SG9zdDog"), _t = atob("UHJveHktQXV0aG9yaXphdGlvbjogQmFzaWMg"), Ft = atob("UHJveHktQ29ubmVjdGlvbjogS2VlcC1BbGl2ZQ=="), Xt = atob("VXNlci1BZ2VudDogTW96aWxsYS81LjA="), Z = atob("DQo="), Zt = atob("SFRUUC8="), _e = "p5", Fe = "pt", le = "pts";
  let ne = {}, j = false;
  const xe = 1, ue = 2, Ee = 3, z = 64 * 1024, zt = 32 * 1024, Yt = 512, Kt = 0, Qt = 16 * 1024, Xe = 256 * 1024, Ze = 2, qt = 3500, fe = new TextDecoder(), re = /* @__PURE__ */ new Map();
  function en(e) {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(e);
  }
  function ze(e) {
    return !!(/^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(e) || /^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/.test(e) || /^::1$|^::$|^(?:[0-9a-fA-F]{1,4}:)*::(?:[0-9a-fA-F]{1,4}:)*[0-9a-fA-F]{1,4}$/.test(e));
  }
  function tn(e) {
    const n = ["", "h3", "h2", "http/1.1", "h3,h2", "h2,http/1.1", "h3,h2,http/1.1"], t = String(e || "").trim();
    return n.includes(t) ? t : "";
  }
  async function Ye() {
    if (D) try {
      const e = JSON.stringify(M);
      await D.put("c", e);
      const n = String(Date.now());
      kt = n;
      try {
        await D.put("c_ver", n);
      } catch {
      }
      vt = Date.now();
    } catch (e) {
      throw e;
    }
  }
  function Y(e, n = "") {
    return M[e] !== void 0 ? M[e] : n;
  }
  async function Ue(e, n) {
    M[e] = n, await Ye();
  }
  async function Ce(e = "", n = ee) {
    if (!e || e === "CF" || Ve.length === 0) return Oe();
    const t = Ve.map((o) => ({ ...o, available: true }));
    if (n && e) {
      const o = on(e, t, n);
      if (o.length > 0) return o[0];
    }
    return t[0];
  }
  function nn(e) {
    return { US: ["SG", "JP", "KR"], SG: ["JP", "KR", "US"], JP: ["SG", "KR", "US"], KR: ["JP", "SG", "US"], DE: ["NL", "GB", "SE", "FI"], SE: ["DE", "NL", "FI", "GB"], NL: ["DE", "GB", "SE", "FI"], FI: ["SE", "DE", "NL", "GB"], GB: ["DE", "NL", "SE", "FI"] }[e] || [];
  }
  function rn(e) {
    const n = nn(e), t = ["US", "SG", "JP", "KR", "DE", "SE", "NL", "FI", "GB"];
    return [e, ...n, ...t.filter((r) => r !== e && !n.includes(r))];
  }
  function on(e, n, t = ee) {
    if (!t || !e) return n;
    const r = rn(e), o = [];
    for (const a of r) {
      const s = n.filter((u) => u.regionCode === a);
      o.push(...s);
    }
    return o;
  }
  function oe(e) {
    if (e.includes("[") && e.includes("]")) {
      const t = e.match(/^\[([^\]]+)\](?::(\d+))?$/);
      if (t) return { address: t[1], port: t[2] ? parseInt(t[2], 10) : null };
    }
    const n = e.lastIndexOf(":");
    if (n > 0) {
      const t = e.substring(0, n), r = e.substring(n + 1), o = parseInt(r, 10);
      if (!t.includes(":") && !isNaN(o) && o > 0 && o <= 65535) return { address: t, port: o };
    }
    return { address: e, port: null };
  }
  async function an(e) {
    const n = new URL(e.url), t = n.searchParams.get("p") || "", r = (n.searchParams.get("wk") || "").toUpperCase(), o = n.searchParams.get("rm") || "", a = o ? o.toLowerCase() !== "no" : null, s = n.searchParams.get("s") || "";
    let u = null;
    if (s) try {
      u = ot(s);
    } catch {
    }
    let f = J;
    !f || f === "" ? r ? f = r : B && B.trim() ? f = B.trim().toUpperCase() : f = "CF" : r && (f = r);
    const i = new WebSocketPair(), [h, l] = Object.values(i);
    l.accept(), l.binaryType = "arraybuffer";
    let c = { socket: null, writer: null, drainUpload: null }, d = false, p = null, g = false, w = false;
    const U = sn(Qt, v.enabled ? 1024 * 1024 : Xe, v.enabled ? 128 : Xe >> 8), x = e.fetcher;
    function S() {
      try {
        c.writer?.releaseLock();
      } catch {
      }
      c.writer = null;
    }
    function L() {
      if (!w) {
        w = true, U.clear(), S();
        try {
          c.socket?.close();
        } catch {
        }
        try {
          l.close(v.exhausted ? 1e3 : 1011, v.exhausted ? "Free \u4FDD\u62A4\uFF1A\u8BF7\u91CD\u65B0\u8FDE\u63A5" : "\u8FDE\u63A5\u5DF2\u7ED3\u675F");
        } catch {
        }
      }
    }
    v.onExhausted(L), l.addEventListener("close", L);
    function H(E) {
      const T = O(E);
      return T.byteLength ? U.sow(T) ? (c.drainUpload(), true) : (L(), false) : true;
    }
    async function y() {
      if (!(g || w || !c.writer)) {
        g = true;
        try {
          for (; !(w || !c.writer); ) {
            const [E] = U.bundle();
            if (!E) break;
            await c.writer.write(E);
          }
        } catch {
          L();
        } finally {
          g = false, !U.empty && !w && c.writer && queueMicrotask(y);
        }
      }
    }
    c.drainUpload = () => {
      !g && !U.empty && c.writer && queueMicrotask(y);
    };
    const b = e.headers.get(atob("c2VjLXdlYnNvY2tldC1wcm90b2NvbA==")) || "";
    return dn(l, b).pipeTo(new WritableStream({ async write(E) {
      if (w) return;
      const T = O(E);
      if (d) return await tt(T, l, null, x);
      if (c.socket && c.writer) {
        if (!H(T)) throw new Error("upload queue overflow");
        return;
      }
      if (p) {
        if (!H(T)) throw new Error("upload queue overflow");
        return;
      }
      if (!p) {
        if (Re && T.byteLength >= 24) {
          const W = fn(T, k);
          if (!W.hasError) {
            p = C("dmxlc3M=");
            const { addressType: ae, port: ge, hostname: ve, rawIndex: ke, version: Vn, isUDP: Jn } = W;
            if (Jn) if (ge === 53) d = true;
            else throw new Error(Dt);
            const ft = new Uint8Array([Vn[0], 0]), dt = T.subarray(ke);
            if (d) return tt(dt, l, ft, x);
            await Ke(ae, ve, ge, dt, l, ft, c, t, f, a, u, x);
            return;
          }
        }
        if (Ne && T.byteLength >= 56) {
          const W = await yn(T, k);
          if (!W.hasError) {
            p = atob("dHJvamFu");
            const { addressType: ae, port: ge, hostname: ve, rawClientData: ke } = W;
            await Ke(ae, ve, ge, ke, l, null, c, t, f, a, u, x);
            return;
          }
        }
        throw new Error("Invalid protocol or authentication failed");
      }
    } })).catch((E) => {
      L();
    }), new Response(null, { status: 101, webSocket: h });
  }
  async function Ke(e, n, t, r, o, a, s, u = "", f = "", i = null, h = null, l = null) {
    const c = u || N, d = f || J, p = i !== null ? i : ee, g = h || ne, w = h ? true : j, U = O(r);
    async function x(y, b, m = false) {
      if (v.exhausted) throw new Error("Free \u8FDE\u63A5\u9884\u7B97\u5DF2\u7528\u5B8C");
      const E = m ? await nt(e, y, b, g, l, U) : await Le(y, b, l, Ze), T = E.writable.getWriter();
      return !m && U.byteLength && await T.write(U), { remoteSock: E, writer: T };
    }
    function S(y, b) {
      if (s.socket === y) {
        try {
          b?.releaseLock();
        } catch {
        }
        s.socket = null, s.writer = null;
      }
    }
    function L(y, b, m) {
      if (v.exhausted) {
        b.abort().catch(() => {
        });
        try {
          y.close();
        } catch {
        }
        return;
      }
      try {
        s.writer && s.writer !== b && s.writer.releaseLock();
      } catch {
      }
      s.socket = y, s.writer = b, s.drainUpload?.(), y.closed.catch(() => {
      }).finally(() => {
        s.socket === y && G(o);
      }), et(y, o, a, m).finally(() => {
        if (s.socket === y) {
          try {
            b.releaseLock();
          } catch {
          }
          s.writer = null;
        }
      });
    }
    async function H() {
      if (!v.exhausted) {
        if (q && w) {
          G(o);
          return;
        }
        if (Q && w) try {
          const { remoteSock: y, writer: b } = await x(n, t, true);
          L(y, b, null);
          return;
        } catch {
          let b, m;
          if (c && c.trim()) {
            const E = oe(c);
            b = E.address, m = E.port || t;
          } else {
            const E = await Ce(d, p);
            b = E ? E.domain : n, m = E ? E.port : t;
          }
          try {
            const { remoteSock: E, writer: T } = await x(b, m, false);
            L(E, T, null);
          } catch {
            G(o);
          }
        }
        else {
          let y, b;
          if (c && c.trim()) {
            const m = oe(c);
            y = m.address, b = m.port || t;
          } else {
            const m = await Ce(d, p);
            y = m ? m.domain : n, b = m ? m.port : t;
          }
          try {
            const { remoteSock: m, writer: E } = await x(y, b, w);
            L(m, E, null);
          } catch {
            G(o);
          }
        }
      }
    }
    try {
      const y = q && w ? true : Q ? false : w, { remoteSock: b, writer: m } = await x(n, t, y);
      L(b, m, () => {
        S(b, m), H();
      });
    } catch {
      await H();
    }
  }
  function O(e) {
    return e instanceof Uint8Array ? e : e instanceof ArrayBuffer ? new Uint8Array(e) : ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : new Uint8Array(e);
  }
  function Se(e, n) {
    const t = O(e), r = O(n), o = new Uint8Array(t.byteLength + r.byteLength);
    return o.set(t), o.set(r, t.byteLength), o;
  }
  function sn(e, n = e, t = Math.max(1, n >> 8)) {
    let r = [], o = 0, a = 0, s = null;
    function u() {
      o > 32 && o * 2 >= r.length && (r = r.slice(o), o = 0);
    }
    function f() {
      if (o >= r.length) return null;
      const i = r[o];
      return r[o++] = void 0, a -= i.byteLength, u(), i;
    }
    return { get empty() {
      return o >= r.length;
    }, clear() {
      r = [], o = 0, a = 0;
    }, sow(i) {
      const h = i?.byteLength || 0;
      return h ? a + h > n || r.length - o >= t ? false : (r.push(i), a += h, true) : true;
    }, bundle(i = null) {
      if (i ||= f(), !i || o >= r.length || i.byteLength >= e) return [i, false];
      let h = i.byteLength, l = o;
      for (; l < r.length; ) {
        const p = r[l], g = h + p.byteLength;
        if (g > e) break;
        h = g, l++;
      }
      if (l === o) return [i, false];
      const c = s ||= new Uint8Array(e);
      c.set(i);
      let d = i.byteLength;
      for (; o < l; ) {
        const p = r[o];
        r[o++] = void 0, a -= p.byteLength, c.set(p, d), d += p.byteLength;
      }
      return u(), [c.subarray(0, h), true];
    } };
  }
  function cn(e) {
    const n = zt, t = Yt, r = Math.max(4096, t << 3);
    let o = new Uint8Array(n), a = 0, s = 0, u = false, f = 0, i = 0, h = 0;
    function l() {
      s && clearTimeout(s), s = 0, u = false, a && (e.readyState === 1 && e.send(o.subarray(0, a).slice()), o = new Uint8Array(n), a = 0, h = 0);
    }
    function c() {
      s || u || (u = true, i = f, queueMicrotask(() => {
        if (u = false, !(!a || s)) {
          if (n - a < t) return l();
          s = setTimeout(() => {
            if (s = 0, !!a) {
              if (n - a < t) return l();
              if (h < 2 && (f !== i || a < r)) return h++, i = f, c();
              l();
            }
          }, Math.max(Kt, 1));
        }
      }));
    }
    return { send(d) {
      const p = O(d);
      let g = 0;
      const w = p.byteLength;
      if (w) for (; g < w; ) {
        if (!a && w - g >= n) {
          const x = Math.min(n, w - g);
          e.readyState === 1 && e.send(g || x !== w ? p.subarray(g, g + x) : p), g += x;
          continue;
        }
        const U = Math.min(n - a, w - g);
        o.set(p.subarray(g, g + U), a), a += U, g += U, f++, a === n || n - a < t ? l() : c();
      }
    }, flush: l };
  }
  function Qe(e, n, t = null) {
    const r = { hostname: e, port: n };
    return t && typeof t.connect == "function" ? t.connect(r) : Ae(r);
  }
  async function qe(e, n, t = null) {
    try {
      const r = Qe(e, n, t);
      return r?.opened && await r.opened, r;
    } catch (r) {
      if (!t) throw r;
      const o = Ae({ hostname: e, port: n });
      return o?.opened && await o.opened, o;
    }
  }
  async function Le(e, n, t = null, r = 1) {
    const o = Math.max(1, r | 0);
    if (o <= 1) return qe(e, n, t);
    const a = Array.from({ length: o }, () => qe(e, n, t)), s = await Promise.any(a);
    return a.forEach((u) => {
      u.then((f) => {
        if (f !== s) try {
          f.close();
        } catch {
        }
      }, () => {
      });
    }), s;
  }
  function ln(e) {
    if (re.has(e)) return re.get(e);
    const n = String(e || "").replace(/-/g, "");
    if (n.length !== 32) return null;
    const t = new Uint8Array(16);
    for (let r = 0; r < 16; r++) {
      const o = Number.parseInt(n.slice(r * 2, r * 2 + 2), 16);
      if (Number.isNaN(o)) return null;
      t[r] = o;
    }
    return re.size > 16 && re.clear(), re.set(e, t), t;
  }
  function un(e, n, t) {
    const r = ln(t);
    return !!r && e[n] === r[0] && e[n + 1] === r[1] && e[n + 2] === r[2] && e[n + 3] === r[3] && e[n + 4] === r[4] && e[n + 5] === r[5] && e[n + 6] === r[6] && e[n + 7] === r[7] && e[n + 8] === r[8] && e[n + 9] === r[9] && e[n + 10] === r[10] && e[n + 11] === r[11] && e[n + 12] === r[12] && e[n + 13] === r[13] && e[n + 14] === r[14] && e[n + 15] === r[15];
  }
  function fn(e, n) {
    const t = O(e);
    if (t.byteLength < 24) return { hasError: true, message: X };
    const r = t.subarray(0, 1);
    if (!un(t, 1, n)) return { hasError: true, message: It };
    const o = t[17], a = 18 + o;
    if (t.byteLength < a + 5) return { hasError: true, message: X };
    const s = t[a];
    let u = false;
    if (s !== 1) if (s === 2) u = true;
    else return { hasError: true, message: Pt };
    const f = 19 + o, i = t[f] << 8 | t[f + 1];
    let h = f + 2, l = 0, c = h + 1, d = "";
    const p = t[h];
    switch (p) {
      case xe:
        if (l = 4, t.byteLength < c + l) return { hasError: true, message: X };
        d = `${t[c]}.${t[c + 1]}.${t[c + 2]}.${t[c + 3]}`;
        break;
      case ue:
        if (t.byteLength < c + 1) return { hasError: true, message: X };
        if (l = t[c++], t.byteLength < c + l) return { hasError: true, message: X };
        d = fe.decode(t.subarray(c, c + l));
        break;
      case Ee:
        if (l = 16, t.byteLength < c + l) return { hasError: true, message: X };
        const g = [], w = new DataView(t.buffer, t.byteOffset + c, l);
        for (let U = 0; U < 8; U++) g.push(w.getUint16(U * 2).toString(16));
        d = g.join(":");
        break;
      default:
        return { hasError: true, message: `${Mt}: ${p}` };
    }
    return d ? { hasError: false, addressType: p, port: i, hostname: d, isUDP: u, rawIndex: c + l, version: r } : { hasError: true, message: `${Ot}: ${p}` };
  }
  function dn(e, n) {
    let t = false;
    return new ReadableStream({ start(r) {
      function o(f) {
        if (!t) try {
          v.consume(f.byteLength), r.enqueue(O(f));
        } catch (i) {
          t = true;
          try {
            r.error(i);
          } catch {
          }
        }
      }
      const a = (f) => o(f.data);
      e.addEventListener("message", a), v.onExhausted(() => e.removeEventListener("message", a)), e.addEventListener("close", () => {
        t || (G(e), r.close());
      }), e.addEventListener("error", (f) => r.error(f));
      const { earlyData: s, error: u } = In(n);
      u ? r.error(u) : s && o(s);
    }, cancel() {
      t = true, G(e);
    } });
  }
  async function et(e, n, t, r) {
    let o = t, a = false, s = false, u = null;
    r && (u = setTimeout(() => {
      if (!a && !s) {
        s = true;
        try {
          e.close && e.close();
        } catch {
        }
        r();
      }
    }, qt));
    const f = cn(n);
    let i = null, h = true, l = new ArrayBuffer(z);
    try {
      try {
        i = e.readable.getReader({ mode: "byob" });
      } catch {
        h = false, i = e.readable.getReader();
      }
      for (; ; ) {
        const c = h ? await i.read(new Uint8Array(l, 0, z)) : await i.read();
        if (c.done) break;
        const d = c.value;
        v.consume(d.byteLength);
        let p = O(d);
        const g = h && d?.buffer instanceof ArrayBuffer && d.buffer.byteLength >= z ? d.buffer : new ArrayBuffer(z);
        if (p.byteLength) {
          if (a || (a = true, u && (clearTimeout(u), u = null)), n.readyState !== 1) throw new Error(Vt);
          o && (p = Se(o, p), o = null), p.byteLength >= z >> 1 ? (f.flush(), n.send(p), h && (l = new ArrayBuffer(z))) : (f.send(p), h && (l = g));
        }
      }
      f.flush();
    } catch {
      s || G(n);
    } finally {
      try {
        f.flush();
      } catch {
      }
      try {
        i?.releaseLock();
      } catch {
      }
    }
    u && (clearTimeout(u), u = null), !a && !s && r && !v.exhausted && r();
  }
  async function tt(e, n, t, r = null) {
    try {
      const o = await Le("8.8.4.4", 53, r, 1);
      v.onExhausted(() => {
        try {
          o.close();
        } catch {
        }
      });
      let a = t;
      const s = o.writable.getWriter();
      await s.write(e), s.releaseLock(), await et(o, n, a, null);
    } catch {
    }
  }
  async function nt(e, n, t, r = ne, o = null, a = null) {
    if (r && (r.kind === Fe || r.kind === le)) return pn(n, t, r, o, a);
    const { username: s, password: u, hostname: f, socksPort: i } = r, h = Qe(f, i, o), l = h.writable.getWriter();
    await l.write(new Uint8Array(s ? [5, 2, 0, 2] : [5, 1, 0]));
    const c = h.readable.getReader();
    let d = new Uint8Array(0);
    async function p(b) {
      for (; d.length < b; ) {
        const { value: m, done: E } = await c.read();
        if (E || !m) throw new Error(Je);
        d = Se(d, m);
      }
      return d;
    }
    function g(b) {
      const m = d.subarray(0, b);
      return d = d.subarray(b), m;
    }
    let w = await p(2);
    if (w[0] !== 5 || w[1] === 255) throw new Error(Jt);
    const U = w[1];
    if (g(2), U === 2) {
      if (!s || !u) throw new Error(jt);
      const b = new TextEncoder(), m = new Uint8Array([1, s.length, ...b.encode(s), u.length, ...b.encode(u)]);
      if (await l.write(m), w = await p(2), w[0] !== 1 || w[1] !== 0) throw new Error(Bt);
      g(2);
    }
    const S = new TextEncoder().encode(hn(n)), L = new Uint8Array([3, S.length, ...S]);
    if (await l.write(new Uint8Array([5, 1, 0, ...L, t >> 8, t & 255])), w = await p(4), w[1] !== 0) throw new Error(Je);
    const H = w[3];
    let y;
    if (H === 1) y = 10;
    else if (H === 4) y = 22;
    else if (H === 3) y = 7 + (await p(5))[4];
    else throw new Error(me);
    return await p(y), g(y), a && a.byteLength && await l.write(a), l.releaseLock(), c.releaseLock(), d.length ? rt(h, d) : h;
  }
  function hn(e) {
    const n = String(e || "");
    return /^\[.*\]$/.test(n) ? n.slice(1, -1) : n;
  }
  async function pn(e, n, t, r = null, o = null) {
    const { username: a, password: s, hostname: u, socksPort: f, kind: i } = t, h = i === le ? { secureTransport: "on", allowHalfOpen: false } : void 0, l = { hostname: u, port: f }, c = r && typeof r.connect == "function" ? h === void 0 ? r.connect(l) : r.connect(l, h) : Ae(l, h);
    c?.opened && await c.opened;
    const p = `${e.includes(":") && !/^\[.*\]$/.test(e) ? `[${e}]` : e}:${n}`;
    let g = `${$t} ${p}${Gt}${Z}${Wt}${p}${Z}${Xt}${Z}${Ft}${Z}`;
    a && (g += `${_t}${btoa(`${a}:${s || ""}`)}${Z}`), g += Z;
    const w = c.writable.getWriter(), U = c.readable.getReader();
    try {
      await w.write(new TextEncoder().encode(g));
      const x = [13, 10, 13, 10];
      let S = new Uint8Array(0), L = -1;
      for (; L < 0; ) {
        const { value: m, done: E } = await U.read();
        if (E || !m) throw new Error(je);
        S = Se(S, m);
        for (let T = 0; T + 3 < S.length; T++) if (S[T] === x[0] && S[T + 1] === x[1] && S[T + 2] === x[2] && S[T + 3] === x[3]) {
          L = T + 4;
          break;
        }
        if (L < 0 && S.length > 8192) throw new Error(me);
      }
      const H = fe.decode(S.subarray(0, Math.min(L, 128)));
      if (!H.startsWith(Zt)) throw new Error(me);
      const y = Number(H.split(" ")[1]);
      if (!(y >= 200 && y < 300)) throw new Error(je);
      const b = S.subarray(L);
      return o && o.byteLength && await w.write(o), w.releaseLock(), U.releaseLock(), b.byteLength ? rt(c, b) : c;
    } catch (x) {
      try {
        w.releaseLock();
      } catch {
      }
      try {
        U.releaseLock();
      } catch {
      }
      try {
        c.close();
      } catch {
      }
      throw x;
    }
  }
  function rt(e, n) {
    let t = null;
    return { readable: new ReadableStream({ start(o) {
      o.enqueue(n), t = e.readable.getReader();
    }, async pull(o) {
      const { value: a, done: s } = await t.read();
      if (s) {
        o.close();
        return;
      }
      o.enqueue(a);
    }, cancel(o) {
      try {
        t?.cancel(o);
      } catch {
      }
    } }), writable: e.writable, closed: e.closed, opened: e.opened, close: () => e.close() };
  }
  function ot(e) {
    let n = String(e || "").trim(), t = _e;
    const r = n.toLowerCase();
    r.startsWith(We) ? (t = le, n = n.slice(We.length)) : r.startsWith(Ge) ? (t = Fe, n = n.slice(Ge.length)) : r.startsWith(Be) ? n = n.slice(Be.length) : r.startsWith($e) && (n = n.slice($e.length));
    const o = n.indexOf("/");
    if (o >= 0 && (n = n.slice(0, o)), !n) throw new Error(te);
    let [a, s] = n.split("@").reverse(), u, f, i, h;
    if (s) {
      const d = s.split(":");
      if (d.length !== 2) throw new Error(te);
      [u, f] = d;
    }
    const l = a.split(":"), c = l.pop();
    if (h = Number(c), isNaN(h)) {
      if (t === _e) throw new Error(te);
      l.push(c), h = t === le ? 443 : 80;
    }
    if (i = l.join(":"), !i) throw new Error(te);
    if (i.includes(":") && !/^\[.*\]$/.test(i)) throw new Error(te);
    return { username: u, password: f, hostname: i, socksPort: h, kind: t };
  }
  async function yn(e, n) {
    const t = O(e), o = await wn(ce || n);
    if (t.byteLength < 56) return { hasError: true, message: "invalid " + atob("dHJvamFu") + " data - too short" };
    let a = 56;
    if (t[56] !== 13 || t[57] !== 10) return { hasError: true, message: "invalid " + atob("dHJvamFu") + " header format (missing CR LF)" };
    if (fe.decode(t.subarray(0, a)) !== o) return { hasError: true, message: "invalid " + atob("dHJvamFu") + " password" };
    const u = t.subarray(a + 2);
    if (u.byteLength < 6) return { hasError: true, message: atob("aW52YWxpZCBTT0NLUzUgcmVxdWVzdCBkYXRh") };
    const f = new DataView(u.buffer, u.byteOffset, u.byteLength);
    if (f.getUint8(0) !== 1) return { hasError: true, message: "unsupported command, only TCP (CONNECT) is allowed" };
    const h = f.getUint8(1);
    let l = 0, c = 2, d = "";
    switch (h) {
      case 1:
        l = 4, d = u.subarray(c, c + l).join(".");
        break;
      case 3:
        l = u[c], c += 1, d = fe.decode(u.subarray(c, c + l));
        break;
      case 4:
        l = 16;
        const w = new DataView(u.buffer, u.byteOffset + c, l), U = [];
        for (let x = 0; x < 8; x++) U.push(w.getUint16(x * 2).toString(16));
        d = U.join(":");
        break;
      default:
        return { hasError: true, message: `invalid addressType is ${h}` };
    }
    if (!d) return { hasError: true, message: `address is empty, addressType is ${h}` };
    const p = c + l, g = new DataView(u.buffer, u.byteOffset + p, 2).getUint16(0);
    return { hasError: false, addressRemote: d, addressType: h, port: g, hostname: d, rawClientData: u.subarray(p + 4) };
  }
  async function wn(e) {
    if (K.has(e)) return K.get(e);
    const t = new TextEncoder().encode(e), r = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298];
    let o = [3238371032, 914150663, 812702999, 4144912697, 4290775857, 1750603025, 1694076839, 3204075428];
    const a = t.length, s = a * 8, u = Math.ceil((a + 9) / 64) * 64, f = new Uint8Array(u);
    f.set(t), f[a] = 128;
    const i = new DataView(f.buffer);
    i.setUint32(u - 4, s, false);
    for (let c = 0; c < u; c += 64) {
      const d = new Uint32Array(64);
      for (let y = 0; y < 16; y++) d[y] = i.getUint32(c + y * 4, false);
      for (let y = 16; y < 64; y++) {
        const b = V(d[y - 15], 7) ^ V(d[y - 15], 18) ^ d[y - 15] >>> 3, m = V(d[y - 2], 17) ^ V(d[y - 2], 19) ^ d[y - 2] >>> 10;
        d[y] = d[y - 16] + b + d[y - 7] + m >>> 0;
      }
      let [p, g, w, U, x, S, L, H] = o;
      for (let y = 0; y < 64; y++) {
        const b = V(x, 6) ^ V(x, 11) ^ V(x, 25), m = x & S ^ ~x & L, E = H + b + m + r[y] + d[y] >>> 0, T = V(p, 2) ^ V(p, 13) ^ V(p, 22), W = p & g ^ p & w ^ g & w, ae = T + W >>> 0;
        H = L, L = S, S = x, x = U + E >>> 0, U = w, w = g, g = p, p = E + ae >>> 0;
      }
      o[0] = o[0] + p >>> 0, o[1] = o[1] + g >>> 0, o[2] = o[2] + w >>> 0, o[3] = o[3] + U >>> 0, o[4] = o[4] + x >>> 0, o[5] = o[5] + S >>> 0, o[6] = o[6] + L >>> 0, o[7] = o[7] + H >>> 0;
    }
    const h = [];
    for (let c = 0; c < 7; c++) h.push((o[c] >>> 24 & 255).toString(16).padStart(2, "0"), (o[c] >>> 16 & 255).toString(16).padStart(2, "0"), (o[c] >>> 8 & 255).toString(16).padStart(2, "0"), (o[c] & 255).toString(16).padStart(2, "0"));
    const l = h.join("");
    return K.size >= 32 && K.delete(K.keys().next().value), K.set(e, l), l;
  }
  function V(e, n) {
    return e >>> n | e << 32 - n;
  }
  let de = 0;
  const at = 128 * 1024, st = 45e3, gn = 32, bn = [13, 23, 28, 28, 28, 28, 28, 28, 28, 24, 30, 28, 28, 30, 28, 28, 28, 28, 28, 28, 28, 28, 30, 28, 28, 28, 28, 28, 28, 28, 28, 28, 6, 10, 10, 12, 13, 6, 8, 11, 10, 10, 8, 11, 8, 6, 6, 6, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 7, 8, 15, 6, 12, 10, 13, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 7, 8, 13, 19, 13, 14, 6, 15, 5, 6, 5, 6, 5, 6, 6, 6, 5, 7, 7, 6, 6, 6, 5, 6, 7, 6, 5, 5, 6, 7, 7, 7, 7, 7, 15, 11, 14, 13, 28, 20, 22, 20, 20, 22, 22, 22, 23, 22, 23, 23, 23, 23, 23, 24, 23, 24, 24, 22, 23, 24, 23, 23, 23, 23, 21, 22, 23, 22, 23, 23, 24, 22, 21, 20, 22, 22, 23, 23, 21, 23, 22, 22, 24, 21, 22, 23, 23, 21, 21, 22, 21, 23, 22, 23, 23, 20, 22, 22, 22, 23, 22, 22, 23, 26, 26, 20, 19, 22, 23, 22, 25, 26, 26, 26, 27, 27, 26, 24, 25, 19, 21, 26, 27, 27, 26, 27, 24, 21, 21, 26, 26, 28, 27, 27, 27, 20, 24, 20, 21, 22, 21, 21, 23, 22, 22, 25, 25, 24, 24, 26, 23, 26, 27, 26, 26, 27, 27, 27, 27, 27, 28, 27, 27, 27, 27, 27, 26, 30];
  function mn(e) {
    return { \u5934: e.slice(1, 7), \u952E: "_" + e.slice(25, 31) };
  }
  function xn(e) {
    const n = new TextEncoder().encode(e);
    let t = 0;
    for (let r = 0; r < n.length; r++) t += bn[n[r]];
    return Math.ceil(t / 8);
  }
  function En(e, n, t) {
    const r = e.headers.get(n);
    if (r) {
      try {
        const a = new URL(r, "https://x.invalid").searchParams.get(t);
        if (a) return a;
      } catch {
      }
      return r;
    }
    try {
      return new URL(e.url).searchParams.get(t) || "";
    } catch {
      return "";
    }
  }
  function Un(e, n, t) {
    const r = En(e, n, t);
    if (!r) return true;
    const o = xn(r);
    return o >= 98 && o <= 1002;
  }
  const ct = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  function Cn(e) {
    const n = ct.length;
    let t = "";
    for (let r = 0; r < e; r++) t += ct[Math.floor(Math.random() * n)];
    return t;
  }
  function he(e) {
    return new Promise((n) => setTimeout(n, e));
  }
  function Sn(e, n) {
    for (let t = 0; t < 16; t++) if (e[t] !== n[t]) return false;
    return true;
  }
  class it {
    #e;
    constructor() {
      this.#e = 0;
    }
    get() {
      return this.#e;
    }
    add(n) {
      this.#e += n;
    }
  }
  function lt(e, ...n) {
    let t = e.length;
    for (let o of n) t += o.length;
    const r = new e.constructor(t);
    r.set(e, 0), t = e.length;
    for (let o of n) r.set(o, t), t += o.length;
    return r;
  }
  function Ln(e) {
    e = e.replaceAll("-", "");
    const n = [];
    for (let t = 0; t < 16; t++) {
      const r = parseInt(e.substr(t * 2, 2), 16);
      n.push(r);
    }
    return n;
  }
  function pe(e) {
    return new Uint8Array(new ArrayBuffer(e || at));
  }
  async function Tn(e, n) {
    const t = e.getReader({ mode: "byob" });
    try {
      let r = await t.readAtLeast(18, pe());
      v.consume(r.value?.byteLength || 0);
      let o = 0, a = 0, s = r.value;
      o += r.value.length;
      const u = s[0], f = s.slice(1, 17), i = Ln(n);
      if (!Sn(f, i)) return "invalid UUID";
      const h = s[17], l = 18 + h + 1 + 2 + 1;
      if (l + 1 > o) {
        if (r.done) return "header too short";
        a = l + 1 - o, r = await t.readAtLeast(a, pe()), v.consume(r.value?.byteLength || 0), o += r.value.length, s = lt(s, r.value);
      }
      const c = s[18 + h];
      if (c !== 1) return `unsupported command: ${c}`;
      const d = (s[l - 1 - 2] << 8) + s[l - 1 - 1], p = s[l - 1];
      let g = -1;
      if (p === xe ? g = l + 4 : p === Ee ? g = l + 16 : p === ue && (g = l + 1 + s[l]), g < 0) return "read address type failed";
      if (a = g - o, a > 0) {
        if (r.done) return "read address failed";
        r = await t.readAtLeast(a, pe()), v.consume(r.value?.byteLength || 0), o += r.value.length, s = lt(s, r.value);
      }
      let w = "";
      switch (a = l, p) {
        case xe:
          w = s.slice(a, a + 4).join(".");
          break;
        case ue:
          w = new TextDecoder().decode(s.slice(a + 1, a + 1 + s[a]));
          break;
        case Ee:
          w = s.slice(a, a + 16).reduce((x, S, L, H) => L % 2 ? x.concat(((H[L - 1] << 8) + S).toString(16)) : x, []).join(":");
          break;
      }
      if (w.length < 1) return "failed to parse hostname";
      const U = s.slice(g);
      return { hostname: w, port: d, data: U, resp: new Uint8Array([u, 0]), reader: t, done: r.done };
    } catch (r) {
      try {
        t.releaseLock();
      } catch {
      }
      throw r;
    }
  }
  async function vn(e, n, t) {
    async function r(o) {
      if (!(!o || o.length === 0)) {
        e.add(o.length);
        try {
          await n.write(o);
        } catch (a) {
          throw a;
        }
      }
    }
    try {
      await r(t.data);
      let o = 0;
      for (; !t.done; ) {
        const a = await t.reader.read(pe());
        if (a.done) break;
        v.consume(a.value?.byteLength || 0), await r(a.value), t.done = a.done, o++, !v.enabled && o % 10 === 0 && await he(0), (!a.value || a.value.length === 0) && await he(2);
      }
    } catch (o) {
      throw o;
    }
  }
  function kn(e, n) {
    const t = new it(), r = n.getWriter(), o = (async () => {
      try {
        await vn(t, r, e);
      } catch (a) {
        if (!v.exhausted) throw a;
      } finally {
        try {
          await r.close();
        } catch {
        }
      }
    })();
    return { counter: t, done: o, abort: () => {
      try {
        r.abort().catch(() => {
        });
      } catch {
      }
    } };
  }
  function An(e, n) {
    const t = new it();
    let r, o, a;
    const s = new Promise((u, f) => {
      r = new TransformStream({ start(d) {
        t.add(e.length), d.enqueue(e);
      }, transform(d, p) {
        t.add(d.length), p.enqueue(d);
      }, cancel(d) {
        f(`download cancelled: ${d}`);
      } }, null, new ByteLengthQueuingStrategy({ highWaterMark: at }));
      let i = Date.now();
      const h = setInterval(() => {
        if (Date.now() - i > st) {
          try {
            r.writable.abort?.("idle timeout");
          } catch {
          }
          clearInterval(h), f("idle timeout");
        }
      }, 5e3), l = o = n.getReader(), c = a = r.writable.getWriter();
      (async () => {
        try {
          let d = 0;
          for (; ; ) {
            const p = await l.read();
            if (p.done) break;
            v.consume(p.value?.byteLength || 0), i = Date.now(), await c.write(p.value), d++, !v.enabled && d % 5 === 0 && await he(0);
          }
          await c.close(), u();
        } catch (d) {
          if (v.exhausted) {
            try {
              await c.close();
            } catch {
            }
            u();
          } else f(d);
        } finally {
          try {
            l.releaseLock();
          } catch {
          }
          try {
            c.releaseLock();
          } catch {
          }
          clearInterval(h);
        }
      })();
    });
    return { readable: r.readable, counter: t, done: s, finish: () => {
      try {
        o?.cancel().catch(() => {
        });
      } catch {
      }
      try {
        a?.close().catch(() => {
        });
      } catch {
      }
    }, abort: () => {
      try {
        o?.cancel().catch(() => {
        });
      } catch {
      }
      try {
        a?.abort().catch(() => {
        });
      } catch {
      }
    } };
  }
  function ye(e, n) {
    let t, r;
    return v.onExhausted(() => {
      try {
        n.close();
      } catch {
      }
      t?.abort(), r?.finish();
    }), t = kn(e, n.writable), r = An(e.resp, n.readable), { downloader: r, uploader: t, close: () => {
      try {
        n.close();
      } catch {
      }
    } };
  }
  async function Hn(e, n = null) {
    const t = e.hostname, r = e.port, o = async (f, i) => Le(f, i, n, Ze), a = async (f, i) => nt(ue, f, i, ne, n, null), s = async () => {
      if (N && N.trim()) {
        const i = oe(N);
        return { address: i.address, port: i.port || r };
      }
      const f = await Ce(J, ee);
      return f ? { address: f.domain, port: f.port } : { address: t, port: r };
    }, u = q && j ? true : Q ? false : j;
    try {
      const f = u ? await a(t, r) : await o(t, r);
      return ye(e, f);
    } catch {
      if (q && j) return null;
      try {
        if (Q && j) try {
          const l = await a(t, r);
          return ye(e, l);
        } catch {
          const c = await s(), d = await o(c.address, c.port);
          return ye(e, d);
        }
        const i = await s(), h = j ? await a(i.address, i.port) : await o(i.address, i.port);
        return ye(e, h);
      } catch {
        return null;
      }
    }
  }
  async function Rn(e, n, t = null) {
    if (de >= gn) return new Response("Too many connections", { status: 429 });
    de++;
    let r = false;
    const o = () => {
      r || (de = Math.max(0, de - 1), r = true);
    };
    try {
      const a = await Tn(e, n);
      if (typeof a != "object" || !a) return null;
      const s = await Hn(a, t);
      if (s === null) return null;
      const u = Promise.race([(async () => {
        try {
          await s.downloader.done;
        } catch {
        }
      })(), (async () => {
        try {
          await s.uploader.done;
        } catch {
        }
      })(), he(st).then(() => {
      })]).finally(() => {
        try {
          s.close();
        } catch {
        }
        try {
          v.exhausted ? s.downloader.finish() : s.downloader.abort();
        } catch {
        }
        try {
          s.uploader.abort();
        } catch {
        }
        o();
      });
      return { readable: s.downloader.readable, closed: u };
    } catch {
      return o(), null;
    }
  }
  async function Nn(e) {
    try {
      return await Rn(e.body, k, e.fetcher);
    } catch {
      return null;
    }
  }
  function In(e) {
    if (!e) return { error: null };
    try {
      return e = e.replace(/-/g, "+").replace(/_/g, "/"), { earlyData: Uint8Array.from(atob(e), (n) => n.charCodeAt(0)).buffer, error: null };
    } catch (n) {
      return { error: n };
    }
  }
  function G(e) {
    try {
      (e.readyState === 1 || e.readyState === 2) && e.close();
    } catch {
    }
  }
  async function Pn(e) {
    if (!D) return new Response(JSON.stringify({ success: false, error: "KV\u5B58\u50A8\u672A\u914D\u7F6E", message: "\u9700\u8981\u914D\u7F6EKV\u5B58\u50A8\u624D\u80FD\u4F7F\u7528\u6B64\u529F\u80FD" }), { status: 503, headers: { "Content-Type": "application/json" } });
    if (!(Y("ae", "") === "yes")) return new Response(JSON.stringify({ success: false, error: "API\u529F\u80FD\u672A\u542F\u7528", message: '\u51FA\u4E8E\u5B89\u5168\u8003\u8651\uFF0C\u4F18\u9009IP API\u529F\u80FD\u9ED8\u8BA4\u5173\u95ED\u3002\u8BF7\u5728\u914D\u7F6E\u7BA1\u7406\u9875\u9762\u5F00\u542F"\u5141\u8BB8API\u7BA1\u7406"\u9009\u9879\u540E\u4F7F\u7528\u3002' }), { status: 403, headers: { "Content-Type": "application/json" } });
    try {
      if (e.method === "GET") {
        const t = Y("yx", ""), r = we(t);
        return new Response(JSON.stringify({ success: true, count: r.length, data: r }), { headers: { "Content-Type": "application/json" } });
      } else if (e.method === "POST") {
        const t = await e.json(), r = Array.isArray(t) ? t : [t];
        if (r.length === 0) return new Response(JSON.stringify({ success: false, error: "\u8BF7\u6C42\u6570\u636E\u4E3A\u7A7A", message: "\u8BF7\u63D0\u4F9BIP\u6570\u636E" }), { status: 400, headers: { "Content-Type": "application/json" } });
        const o = Y("yx", "");
        let a = we(o);
        const s = [], u = [], f = [];
        for (const i of r) {
          if (!i.ip) {
            f.push({ ip: "\u672A\u77E5", reason: "IP\u5730\u5740\u662F\u5FC5\u9700\u7684" });
            continue;
          }
          const h = i.port || 443, l = i.name || `API\u4F18\u9009-${i.ip}:${h}`;
          if (!ze(i.ip) && !Mn(i.ip)) {
            f.push({ ip: i.ip, reason: "\u65E0\u6548\u7684IP\u6216\u57DF\u540D\u683C\u5F0F" });
            continue;
          }
          if (a.some((p) => p.ip === i.ip && p.port === h)) {
            u.push({ ip: i.ip, port: h, reason: "\u5DF2\u5B58\u5728" });
            continue;
          }
          const d = { ip: i.ip, port: h, name: l, addedAt: (/* @__PURE__ */ new Date()).toISOString() };
          a.push(d), s.push(d);
        }
        if (s.length > 0) {
          const i = ut(a);
          await Ue("yx", i), Te();
        }
        return new Response(JSON.stringify({ success: s.length > 0, message: `\u6210\u529F\u6DFB\u52A0 ${s.length} \u4E2AIP`, added: s.length, skipped: u.length, errors: f.length, data: { addedIPs: s, skippedIPs: u.length > 0 ? u : void 0, errors: f.length > 0 ? f : void 0 } }), { headers: { "Content-Type": "application/json" } });
      } else if (e.method === "DELETE") {
        const t = await e.json();
        if (t.all === true) {
          const i = Y("yx", ""), l = we(i).length;
          return await Ue("yx", ""), Te(), new Response(JSON.stringify({ success: true, message: `\u5DF2\u6E05\u7A7A\u6240\u6709\u4F18\u9009IP\uFF0C\u5171\u5220\u9664 ${l} \u4E2A`, deletedCount: l }), { headers: { "Content-Type": "application/json" } });
        }
        if (!t.ip) return new Response(JSON.stringify({ success: false, error: "IP\u5730\u5740\u662F\u5FC5\u9700\u7684", message: '\u8BF7\u63D0\u4F9B\u8981\u5220\u9664\u7684ip\u5B57\u6BB5\uFF0C\u6216\u4F7F\u7528 {"all": true} \u6E05\u7A7A\u6240\u6709' }), { status: 400, headers: { "Content-Type": "application/json" } });
        const r = t.port || 443, o = Y("yx", "");
        let a = we(o);
        const s = a.length, u = a.filter((i) => !(i.ip === t.ip && i.port === r));
        if (u.length === s) return new Response(JSON.stringify({ success: false, error: "\u4F18\u9009IP\u4E0D\u5B58\u5728", message: `${t.ip}:${r} \u672A\u627E\u5230` }), { status: 404, headers: { "Content-Type": "application/json" } });
        const f = ut(u);
        return await Ue("yx", f), Te(), new Response(JSON.stringify({ success: true, message: "\u4F18\u9009IP\u5DF2\u5220\u9664", deleted: { ip: t.ip, port: r } }), { headers: { "Content-Type": "application/json" } });
      } else return new Response(JSON.stringify({ success: false, error: "\u4E0D\u652F\u6301\u7684\u8BF7\u6C42\u65B9\u6CD5", message: "\u652F\u6301\u7684\u65B9\u6CD5: GET, POST, DELETE" }), { status: 405, headers: { "Content-Type": "application/json" } });
    } catch (t) {
      return new Response(JSON.stringify({ success: false, error: "\u5904\u7406\u8BF7\u6C42\u5931\u8D25", message: t.message }), { status: 500, headers: { "Content-Type": "application/json" } });
    }
  }
  function Dn() {
    const e = ie();
    v = pt(e.freeCpu === "yes");
    const n = e.wk;
    if (n && n.trim()) B = n.trim().toUpperCase(), J = B;
    else {
      const r = e.p;
      r && r.trim() ? J = "CUSTOM" : (B = "", J = "");
    }
    ee = !(e.rm && e.rm.toLowerCase() === "no"), Re = e.ev === "yes", Ne = e.et === "yes", Ie = e.ex === "yes", ce = e.tp || "", Et = e.scu || F.scu, Ut = e.epd === "yes", Ct = e.epi === "yes", St = e.egi === "yes", Lt = e.ena === "yes", Tt = e.jk === "yes", Pe = e.ech === "yes", bt = e.customDNS || F.customDNS, mt = e.customECHDomain || F.customECHDomain, xt = tn(e.alpn || ""), yt = e.dkby === "yes" || Pe;
    const t = (e.qj || "").toLowerCase();
    if (Q = t === "no", q = t === "only", be = e.d || "", gt = e.yxURL || "", N = e.p ? e.p.trim() : "", $ = e.s || "", $) try {
      ne = ot($), j = true;
    } catch {
      j = false;
    }
    else ne = {}, j = false;
    wt = !!(e.yxby && e.yxby.toLowerCase() === "yes");
  }
  function Te() {
    const e = Y("yx", "");
    if (e) try {
      const n = e.split(/[,\r\n]+/).map((t) => t.trim()).filter((t) => t);
      I = [], _ = [], n.forEach((t) => {
        let r = "", o = t;
        if (t.includes("#")) {
          const u = t.split("#");
          o = u[0].trim(), r = u[1].trim();
        }
        const { address: a, port: s } = oe(o);
        r || (r = "\u81EA\u5B9A\u4E49\u4F18\u9009-" + a + (s ? ":" + s : "")), ze(a) ? I.push({ ip: a, port: s, isp: r }) : _.push({ domain: a, port: s, name: r });
      });
    } catch {
      I = [], _ = [];
    }
    else I = [], _ = [];
  }
  function we(e) {
    if (!e || !e.trim()) return [];
    const n = e.split(/[,\r\n]+/).map((r) => r.trim()).filter((r) => r), t = [];
    for (const r of n) {
      let o = "", a = r;
      if (r.includes("#")) {
        const f = r.split("#");
        a = f[0].trim(), o = f[1].trim();
      }
      const { address: s, port: u } = oe(a);
      o || (o = s + (u ? ":" + u : "")), t.push({ ip: s, port: u || 443, name: o, addedAt: (/* @__PURE__ */ new Date()).toISOString() });
    }
    return t;
  }
  function ut(e) {
    return !e || e.length === 0 ? "" : e.map((n) => {
      const t = n.port || 443;
      return `${n.ip}:${t}#${n.name}`;
    }).join(",");
  }
  function Mn(e) {
    return /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/.test(e);
  }
  async function On(e, n, t = { waitUntil() {
  } }) {
    if (e.method === "OPTIONS") return new Response(null, { status: 204, headers: He });
    const r = new URL(e.url);
    if (r.pathname === "/" && e.method === "GET" && !e.headers.get("Upgrade")) return new Response("hello", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
    if (k = String(n.u || n.U || k).trim().toLowerCase(), !en(k)) return P({ error: "UUID \u683C\u5F0F\u65E0\u6548" }, 503);
    D = n.C || n.c || null, M = await Bn(D, r.pathname.endsWith("/api/config"));
    const o = M;
    M = ie(n), Dn(), J ||= "CF", M = o;
    const a = "/" + k, s = be ? new URL("/" + be.replace(/^\/+|\/+$/g, ""), "https://path.invalid").pathname : "", u = (i) => r.pathname === a + i || s && r.pathname === s + i;
    if (u("/api/config")) {
      if (e.method === "GET") return P({ ...ie(n), uuid: k, coreVersion: ht, kvEnabled: !!D });
      if (e.method !== "POST") return P({ error: "\u53EA\u652F\u6301 GET \u548C POST" }, 405);
      if (!D) return P({ success: false, message: "KV \u672A\u7ED1\u5B9A\uFF0C\u65E0\u6CD5\u4FDD\u5B58\u914D\u7F6E" }, 503);
      let i;
      try {
        const h = await e.text();
        if (new TextEncoder().encode(h).length > 1048576) return P({ success: false, message: "\u914D\u7F6E\u8FC7\u5927\uFF0C\u8BF7\u51CF\u5C11\u4F18\u9009\u6761\u76EE\u6216\u6539\u7528\u5217\u8868 URL\uFF08\u8BF7\u6C42\u4E0A\u9650 1 MiB\uFF09" }, 413);
        if (i = JSON.parse(h), !i || Array.isArray(i) || typeof i != "object") throw new Error();
        Object.hasOwn(i, "customIP") && (Object.hasOwn(i, "p") || (i.p = i.customIP), delete i.customIP);
        for (const [l, c] of Object.entries(i)) {
          if (!Object.hasOwn(F, l) || c !== null && !["string", "boolean", "number"].includes(typeof c)) throw new Error();
          if (typeof c == "string" && c.length > (l === "yx" ? 262144 : 16384)) return P({ success: false, message: l === "yx" ? "\u4F18\u9009\u5217\u8868\u8FC7\u957F\uFF0C\u8BF7\u51CF\u5C11\u6761\u76EE\u6216\u6539\u7528\u5217\u8868 URL\uFF08\u4E0A\u9650 262144 \u5B57\u7B26\uFF09" : "\u914D\u7F6E\u5B57\u6BB5\u8FC7\u957F\uFF1A" + l }, 413);
          c === "" || c === null ? delete M[l] : M[l] = c;
        }
      } catch {
        return P({ success: false, message: "\u914D\u7F6E\u683C\u5F0F\u65E0\u6548" }, 400);
      }
      return await Ye(), se.delete(D), P({ success: true, message: "\u914D\u7F6E\u5DF2\u4FDD\u5B58", config: { ...ie(n), coreVersion: ht } });
    }
    if (u("/api/preferred-ips")) {
      const i = await Pn(e);
      return e.method !== "GET" && i.ok && D && se.delete(D), jn(i);
    }
    if (u("/region") && e.method === "GET") return P({ region: J, detectionMethod: B ? "\u624B\u52A8\u6307\u5B9A\u5730\u533A" : N ? "\u81EA\u5B9A\u4E49 ProxyIP \u6A21\u5F0F" : "\u5B98\u65B9\u76F4\u8FDE", manualRegion: B, ci: N, timestamp: (/* @__PURE__ */ new Date()).toISOString() });
    if (u("/test-api") && e.method === "GET") return P({ detectedRegion: J, message: "API \u6B63\u5E38\u8FD0\u884C" });
    if (e.headers.get("Upgrade")?.toLowerCase() === atob("d2Vic29ja2V0")) return an(e);
    const f = r.pathname.replace(/\/+$/, "");
    if (e.method === "POST" && Ie && (u("") || f === a || f === "/" + k.substring(0, 8) || ce && f === "/" + ce.replace(/^\/+|\/+$/g, ""))) {
      const { \u5934: i, \u952E: h } = mn(k);
      if (!Un(e, i, h)) return new Response("Bad Request", { status: 400 });
      const l = await Nn(e);
      if (!l) return new Response("Internal Server Error", { status: 502 });
      t.waitUntil(l.closed.catch(() => {
      }));
      const c = new URL("https://x.invalid/");
      return c.searchParams.set(h, Cn(100 + Math.floor(Math.random() * 901))), new Response(l.readable, { headers: { "X-Accel-Buffering": "no", "Cache-Control": "no-store", "Content-Type": "application/grpc", [i]: c.toString() } });
    }
    return P({ error: "Not Found" }, 404);
  }
  return On;
}

// src/engine.mjs
import { isIP as isIP3 } from "node:net";

// src/singbox.mjs
import { isIP } from "node:net";
var autoTag = "\u267B\uFE0F \u81EA\u52A8\u9009\u62E9";
var serviceGroups = ["\u{1F30D} \u56FD\u5916\u5A92\u4F53", "\u{1F4F2} \u7535\u62A5\u4FE1\u606F", "\u{1F310} \u8C37\u6B4C\u670D\u52A1", "\u{1F916} OpenAI", "\u24C2\uFE0F \u5FAE\u8F6F\u670D\u52A1", "\u{1F34E} \u82F9\u679C\u670D\u52A1", "\u{1F4FA} \u54D4\u54E9\u54D4\u54E9", "\u{1F4F9} \u6CB9\u7BA1\u89C6\u9891", "\u{1F3AC} \u5948\u98DE\u89C6\u9891", "\u{1F3AF} \u5168\u7403\u76F4\u8FDE", "\u{1F41F} \u6F0F\u7F51\u4E4B\u9C7C"];
var reservedTags = ["select", "direct", autoTag, "\u{1F680} \u8282\u70B9\u9009\u62E9", "\u{1F6D1} \u5168\u7403\u62E6\u622A", "\u{1F343} \u5E94\u7528\u51C0\u5316", ...serviceGroups];
var snapshot;
function inlineRuleSets() {
  if (!snapshot) {
    snapshot = globalThis.__cfnewSingboxRules;
    if (!snapshot) throw new Error("sing-box \u89C4\u5219\u5FEB\u7167\u672A\u52A0\u8F7D\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
    const freeze = (value) => {
      for (const child of Object.values(value)) if (child && typeof child === "object") freeze(child);
      Object.freeze(value);
    };
    freeze(snapshot.rules);
  }
  return Object.entries(snapshot.rules).map(([tag, rules]) => ({ type: "inline", tag, rules }));
}
function normalizeNodeNames(nodes) {
  const used = new Set(reservedTags);
  return nodes.map((node) => {
    const base = String(node.name || node.server + ":" + node.port);
    let name = base;
    for (let suffix = 2; used.has(name); suffix++) name = base + " " + suffix;
    used.add(name);
    return { ...node, name };
  });
}
function hostname(value) {
  return String(value || "").replace(/^\[|\]$/g, "");
}
function nodeOutbound(node) {
  const outbound = { type: node.proto, tag: node.name, server: hostname(node.server), server_port: node.port };
  if (node.proto === "vless") {
    outbound.uuid = node.uuid;
    if (node.flow) outbound.flow = node.flow;
  } else outbound.password = node.password;
  if (node.tls && !(node.proto === "trojan" && node.security === "none")) {
    outbound.tls = {
      enabled: true,
      server_name: hostname(node.sni || node.host || node.server),
      insecure: false,
      utls: { enabled: true, fingerprint: node.fp || "chrome" }
    };
    if (node.alpn?.length) outbound.tls.alpn = [...node.alpn];
    if (node.ech) outbound.tls.ech = { enabled: true };
  }
  if (node.network === "ws" || node.network === "xhttp") {
    outbound.transport = {
      type: "ws",
      path: node.path || "/",
      headers: { Host: hostname(node.host || node.server) },
      max_early_data: 2048,
      early_data_header_name: "Sec-WebSocket-Protocol"
    };
  } else if (node.network === "grpc") {
    outbound.transport = { type: "grpc", service_name: node.path || "" };
  }
  return outbound;
}
function remoteDns(address) {
  const value = String(address || "https://223.5.5.5/dns-query").trim();
  const url = new URL(value.includes("://") ? value : "udp://" + (isIP(value) === 6 ? "[" + value + "]" : value));
  if (url.protocol === "quic:") throw new Error("\u8FD9\u6761Worker\u94FE\u8DEF\u4E0D\u80FD\u8F6C\u53D1QUIC DNS\uFF0C\u8BF7\u6539\u7528HTTPS\u3001TLS\u6216TCP\u5730\u5740\u3002");
  const types = { "https:": "https", "tls:": "tls", "tcp:": "tcp", "udp:": "tcp", "http3:": "https", "h3:": "https" };
  const type = types[url.protocol];
  if (!type || !url.hostname || url.username || url.password) throw new Error("DNS\u5730\u5740\u683C\u5F0F\u65E0\u6548");
  const server = { type, tag: "remote", server: hostname(url.hostname), detour: "select" };
  if (url.port) server.server_port = Number(url.port);
  if (type === "https") server.path = (url.pathname === "/" ? "/dns-query" : url.pathname) + url.search;
  return server;
}
function buildSingboxConfig(parsedNodes, options = {}) {
  const nodes = normalizeNodeNames(parsedNodes.filter((node) => node && ["vless", "trojan"].includes(node.proto)));
  const names = nodes.map((node) => node.name);
  const dns = remoteDns(options.dns);
  const bootstrapDomains = [...new Set([...nodes.flatMap((node) => [node.server, node.sni, node.host]), dns.server].map(hostname).filter((value) => value && !isIP(value)))];
  const preferred = names.length ? autoTag : "direct";
  const choices = names.length ? [autoTag, ...names, "direct"] : ["direct"];
  const groups = serviceGroups.map((tag) => ({
    type: "selector",
    tag,
    outbounds: tag === "\u{1F3AF} \u5168\u7403\u76F4\u8FDE" ? ["direct"] : ["select", ...names, "direct"],
    default: ["\u24C2\uFE0F \u5FAE\u8F6F\u670D\u52A1", "\u{1F34E} \u82F9\u679C\u670D\u52A1", "\u{1F4FA} \u54D4\u54E9\u54D4\u54E9", "\u{1F3AF} \u5168\u7403\u76F4\u8FDE"].includes(tag) ? "direct" : "select"
  }));
  const routeRule = (rule_set, outbound) => ({ rule_set, outbound });
  return {
    log: { level: "info", timestamp: true },
    dns: {
      servers: [
        { type: "local", tag: "local" },
        dns,
        { type: "fakeip", tag: "fakeip", inet4_range: "198.18.0.0/15", inet6_range: "fc00::/18" }
      ],
      rules: [
        ...bootstrapDomains.length ? [{ domain: bootstrapDomains, server: "local" }] : [],
        { rule_set: "geosite-category-ads-all", action: "reject" },
        { rule_set: ["geosite-cn", "geosite-private"], server: "local" },
        { query_type: ["A", "AAAA"], server: "fakeip" }
      ],
      final: "remote"
    },
    inbounds: [
      { type: "mixed", tag: "mixed-in", listen: "127.0.0.1", listen_port: 2080 },
      { type: "tun", tag: "tun-in", interface_name: "sing-box", address: ["172.19.0.1/30", "fdfe:dcba:9876::1/126"], mtu: 1500, auto_route: true, strict_route: true, stack: "mixed" }
    ],
    outbounds: [
      { type: "selector", tag: "select", outbounds: choices, default: preferred },
      ...names.length ? [{ type: "urltest", tag: autoTag, outbounds: names, url: "https://www.gstatic.com/generate_204", interval: "5m", tolerance: 50, idle_timeout: "30m", interrupt_exist_connections: false }] : [],
      ...groups,
      ...nodes.map(nodeOutbound),
      { type: "direct", tag: "direct" }
    ],
    route: {
      rule_set: inlineRuleSets(),
      rules: [
        { action: "sniff" },
        { protocol: "dns", action: "hijack-dns" },
        { ip_is_private: true, outbound: "direct" },
        { rule_set: "geosite-category-ads-all", action: "reject" },
        // 此Worker只承载TCP及DNS，拒绝QUIC让应用回落到HTTPS。
        { network: "udp", port: 443, action: "reject" },
        routeRule("geosite-private", "direct"),
        routeRule("geosite-apple-cn", "direct"),
        routeRule("geosite-microsoft@cn", "direct"),
        routeRule("geosite-apple", "\u{1F34E} \u82F9\u679C\u670D\u52A1"),
        routeRule("geosite-microsoft", "\u24C2\uFE0F \u5FAE\u8F6F\u670D\u52A1"),
        routeRule(["geosite-openai", "geosite-anthropic"], "\u{1F916} OpenAI"),
        routeRule(["geosite-telegram", "geoip-telegram"], "\u{1F4F2} \u7535\u62A5\u4FE1\u606F"),
        routeRule("geosite-google", "\u{1F310} \u8C37\u6B4C\u670D\u52A1"),
        routeRule("geosite-youtube", "\u{1F4F9} \u6CB9\u7BA1\u89C6\u9891"),
        routeRule("geosite-netflix", "\u{1F3AC} \u5948\u98DE\u89C6\u9891"),
        routeRule(["geosite-disney", "geosite-spotify", "geosite-tiktok", "geosite-twitter", "geosite-facebook"], "\u{1F30D} \u56FD\u5916\u5A92\u4F53"),
        routeRule(["geosite-github", "geosite-geolocation-!cn"], "select"),
        routeRule(["geosite-cn", "geoip-cn"], "direct")
      ],
      final: "\u{1F41F} \u6F0F\u7F51\u4E4B\u9C7C",
      default_domain_resolver: { server: "local", strategy: "prefer_ipv4" },
      auto_detect_interface: true
    },
    experimental: {
      cache_file: { enabled: true, store_fakeip: true },
      clash_api: { external_controller: "127.0.0.1:9090" }
    }
  };
}

// src/preferred-sources.mjs
import { isIP as isIP2 } from "node:net";

// src/preferred-catalog.json
var preferred_catalog_default = {
  version: 1,
  domains: [
    "ip.skk.moe",
    "www.galgamex.net",
    "ikankeji.com",
    "101yaoye.com",
    "cf.xreak.top",
    "cloudflare.19931110.xyz",
    "img.css.sd",
    "cf.cloudflare.182682.xyz",
    "cf.777791.xyz",
    "w3.org",
    "www.5h.com",
    "cnllm.com",
    "china-telecom.cname.cloudflare.468123.xyz",
    "cf.qq.ms",
    "cf-cname.xingpingcn.top",
    "cfyx.qdqqd.com",
    "www.mlkj888.com",
    "cfplus.255520.xyz",
    "cf.legspcpd.top",
    "kniu.cc",
    "china-mobile.cname.cloudflare.468123.xyz",
    "cf.468123.xyz",
    "youxuan.cf.123456.xyz",
    "cf.877771.xyz",
    "cdn.7zz.cn",
    "cdn.jwcmdr.top",
    "comet57.cf.090227.xyz",
    "cd.cloudflare.19931110.xyz",
    "cloudflare.182682.xyz",
    "ip.sb",
    "cdn.ddeed.de",
    "yx.ars.cc.cd",
    "www.hugedomains.com",
    "codeforces.com",
    "iphey.com",
    "npmjs.com",
    "sellerlogic.com",
    "china-unicom.cname.cloudflare.468123.xyz",
    "harbor58.cf.123456.xyz",
    "codexradar.com",
    "9mod.com",
    "www.timbuktutravel.com",
    "yg1.ygkkk.dpdns.org",
    "cloudflare.468123.xyz",
    "cf.553314.xyz",
    "v.recipes",
    "api.uniapi.io",
    "singapore.com",
    "dx.doi.org",
    "yg8.ygkkk.dpdns.org",
    "warframe.market",
    "i.loli.net",
    "visa.com",
    "www.whoer.net",
    "www.speedtest.net",
    "www.npmjs.com",
    "www.ventusky.com",
    "www.bangbenjiaju.com",
    "cf.vvhan.com",
    "worldvectorlogo.com",
    "www.spaceship.com",
    "gamebanana.com",
    "tailwindcss.com",
    "time.is",
    "cfsaas.080112.xyz",
    "www.postman.com",
    "redis.io",
    "debot.ai",
    "mvnrepository.com",
    "yg3.ygkkk.dpdns.org",
    "cloudflare-ip.mofashi.ltd",
    "cf.v8.longsays.com",
    "constitution.congress.gov",
    "cloudflare.tv",
    "packtpub.com",
    "m.iyf.tv",
    "www.mfyx.cn",
    "www.itedev.com",
    "s.ee",
    "smapi.xystem138.com",
    "obsidian.md",
    "use.fontawesome.com",
    "delta68.cf.090227.xyz",
    "icook.tw",
    "help.kolet.com",
    "www.acces-maroc.ma",
    "store.ubi.com",
    "staticdelivery.nexusmods.com",
    "nexusmods.com",
    "www.leics.police.uk",
    "resources.biginterview.com",
    "www.xiaoshuofen.com",
    "www.blibli.com",
    "www.dg22.top",
    "1.cloudflare.19931110.xyz",
    "db-ip.com",
    "www.wto.org",
    "coreweave.com",
    "www.sofi.com",
    "www.deepl.com"
  ],
  ips: [
    "172.64.159.79",
    "172.64.150.64",
    "172.64.144.224",
    "172.64.42.1",
    "104.18.40.77",
    "172.64.155.159",
    "172.64.152.94",
    "162.159.60.59",
    "172.64.156.99",
    "172.64.147.110",
    "104.18.40.189",
    "162.159.35.20",
    "172.64.156.156",
    "104.18.46.111",
    "104.18.40.152",
    "172.64.147.67",
    "104.18.33.225",
    "172.64.158.29",
    "104.18.39.78",
    "104.18.46.37",
    "108.162.198.89",
    "162.159.60.239",
    "104.18.42.221",
    "162.159.60.46",
    "162.159.160.235",
    "172.64.159.151",
    "172.64.156.112",
    "104.18.45.223",
    "172.64.145.42",
    "172.64.156.130",
    "104.18.43.202",
    "172.64.147.104",
    "104.18.46.234",
    "104.18.32.213",
    "172.64.159.26",
    "172.64.154.204",
    "172.64.153.226",
    "162.159.21.120",
    "172.64.153.173",
    "172.64.154.211",
    "172.64.145.144",
    "172.65.230.154",
    "172.64.146.28",
    "172.64.153.45",
    "104.18.37.51",
    "104.21.37.173",
    "104.21.86.222",
    "172.67.164.42",
    "172.67.180.98",
    "104.22.19.135",
    "104.16.208.186",
    "104.16.205.170",
    "104.18.251.183",
    "104.16.149.120",
    "172.67.150.236",
    "104.17.194.3",
    "104.17.102.82",
    "104.17.242.219",
    "172.66.40.44",
    "104.16.5.2",
    "104.21.27.129",
    "104.16.82.148",
    "172.67.209.211",
    "104.16.191.225",
    "172.65.229.90",
    "104.17.135.91",
    "172.67.159.207",
    "104.18.79.115",
    "172.67.169.35",
    "172.65.35.219",
    "104.16.78.13",
    "104.18.23.245",
    "172.65.230.19",
    "104.20.109.0",
    "172.64.146.21",
    "172.67.2.217",
    "104.18.120.50",
    "104.18.191.123",
    "104.19.33.71",
    "104.18.154.56",
    "172.65.37.118",
    "104.22.29.75",
    "172.67.144.64",
    "104.18.218.250",
    "104.22.14.8",
    "104.21.78.120",
    "104.18.141.244",
    "104.17.110.123",
    "104.17.156.93",
    "104.18.111.51",
    "104.16.218.201",
    "104.19.183.84"
  ],
  defaultIpv4: [
    {
      ip: "104.17.154.52",
      isp: "\u79FB\u52A8",
      colo: "HKG"
    },
    {
      ip: "104.17.185.115",
      isp: "\u79FB\u52A8",
      colo: "HKG"
    },
    {
      ip: "104.19.146.82",
      isp: "\u79FB\u52A8",
      colo: "HKG"
    },
    {
      ip: "104.16.151.87",
      isp: "\u79FB\u52A8",
      colo: "HKG"
    },
    {
      ip: "104.18.35.72",
      isp: "\u79FB\u52A8",
      colo: "HKG"
    },
    {
      ip: "104.17.139.199",
      isp: "\u8054\u901A",
      colo: "SJC"
    },
    {
      ip: "104.26.10.86",
      isp: "\u8054\u901A",
      colo: "HKG"
    },
    {
      ip: "162.159.160.169",
      isp: "\u8054\u901A",
      colo: "FRA"
    },
    {
      ip: "104.21.37.46",
      isp: "\u8054\u901A",
      colo: "HKG"
    },
    {
      ip: "104.17.143.68",
      isp: "\u8054\u901A",
      colo: "SJC"
    },
    {
      ip: "104.18.38.252",
      isp: "\u7535\u4FE1",
      colo: "SIN"
    },
    {
      ip: "172.64.152.128",
      isp: "\u7535\u4FE1",
      colo: "SIN"
    },
    {
      ip: "104.18.32.120",
      isp: "\u7535\u4FE1",
      colo: "SIN"
    },
    {
      ip: "172.64.147.237",
      isp: "\u7535\u4FE1",
      colo: "SIN"
    },
    {
      ip: "104.18.40.56",
      isp: "\u7535\u4FE1",
      colo: "SIN"
    }
  ],
  defaultIpv6: [
    {
      ip: "2606:4700:90cd::3f37:396e",
      isp: "\u79FB\u52A8",
      colo: "CDG"
    },
    {
      ip: "2606:4700:8dd4::bd96:f377",
      isp: "\u79FB\u52A8",
      colo: "CDG"
    },
    {
      ip: "2606:4700:83b1::9cf1:6a1a",
      isp: "\u79FB\u52A8",
      colo: "MAA"
    },
    {
      ip: "2606:4700:83b8::b0f:76eb",
      isp: "\u79FB\u52A8",
      colo: "MAA"
    },
    {
      ip: "2606:4700:8ca5::4afb:3975",
      isp: "\u79FB\u52A8",
      colo: "BOM"
    },
    {
      ip: "2606:4700:8ca4::4c4a:d2e8",
      isp: "\u8054\u901A",
      colo: "BOM"
    },
    {
      ip: "2606:4700:9c67::276:6e0e",
      isp: "\u8054\u901A",
      colo: "AMS"
    },
    {
      ip: "2606:4700:9646::6934:e368",
      isp: "\u8054\u901A",
      colo: "AMS"
    },
    {
      ip: "2606:4700:8d74::fc9:a5a6",
      isp: "\u8054\u901A",
      colo: "AMS"
    },
    {
      ip: "2606:4700:9763::c5dc:5c62",
      isp: "\u8054\u901A",
      colo: "AMS"
    },
    {
      ip: "2606:4700:440a::1aa8:4251",
      isp: "\u7535\u4FE1",
      colo: "SIN"
    },
    {
      ip: "2606:4700:440b::3a8d:2617",
      isp: "\u7535\u4FE1",
      colo: "SIN"
    },
    {
      ip: "2a06:98c1:3100::c126:dfcd",
      isp: "\u7535\u4FE1",
      colo: "SIN"
    },
    {
      ip: "2606:4700:440c::fa2a:15f7",
      isp: "\u7535\u4FE1",
      colo: "SIN"
    },
    {
      ip: "2606:4700:8dd0::576b:127b",
      isp: "\u7535\u4FE1",
      colo: "FRA"
    }
  ]
};

// src/preferred-sources.mjs
var preferredLimits = ["10", "20", "100"];
function parsePreferredSelection(value, limits) {
  const entries = String(value || "").split(",").map((item) => item.trim()).filter(Boolean);
  const marker = entries.find((item) => item.startsWith("cfnew:")) || "";
  const params = new URLSearchParams(marker.slice(6));
  const ip = params.get("ip");
  const domain = params.get("domain");
  return {
    ip: limits.includes(ip) ? ip : "",
    domain: limits.includes(domain) ? domain : "",
    urls: entries.filter((item) => !item.startsWith("cfnew:")).join(",")
  };
}
function formatPreferredSelection(ip, domain, urls) {
  const marker = ip || domain ? `cfnew:ip=${ip}&domain=${domain}` : "";
  return [marker, urls].filter(Boolean).join(",");
}
var catalogUrl = "https://raw.githubusercontent.com/sghdgbbxhshjhsd-pixel/cfnew-panel/preferred-data/preferred-catalog.json";
var hostname2 = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
var catalog = preferred_catalog_default;
var nextRead = 0;
var refresh;
function isCatalog(value) {
  function validHosts(rows, min, validate) {
    return Array.isArray(rows) && rows.length >= min && rows.length <= 100 && new Set(rows).size === rows.length && rows.every((host) => typeof host === "string" && validate(host));
  }
  function validDefault(rows, version) {
    return Array.isArray(rows) && rows.length > 0 && rows.length <= 100 && rows.every((row) => typeof row?.ip === "string" && isIP2(row.ip) === version && typeof row.isp === "string" && row.isp.length <= 24 && typeof row.colo === "string" && row.colo.length <= 12);
  }
  return value?.version === 1 && validHosts(value.domains, 100, (host) => hostname2.test(host) && !isIP2(host)) && validHosts(value.ips, 20, (ip) => isIP2(ip) !== 0) && validDefault(value.defaultIpv4, 4) && validDefault(value.defaultIpv6, 6);
}
function loadPreferredCatalog() {
  if (refresh) return refresh;
  if (Date.now() < nextRead) return Promise.resolve(catalog);
  refresh = (async () => {
    try {
      const response = await fetch(catalogUrl, { signal: AbortSignal.timeout(2500) });
      if (response.ok) {
        const data = await response.json();
        if (isCatalog(data)) catalog = data;
      }
    } catch {
    } finally {
      nextRead = Date.now() + 5 * 60 * 1e3;
      refresh = void 0;
    }
    return catalog;
  })();
  return refresh;
}
function selectPreferredIps(snapshot2, limit, config) {
  if (limit) {
    return snapshot2.ips.filter((ip) => config[isIP2(ip) === 4 ? "ipv4" : "ipv6"] !== "no").slice(0, Number(limit)).map((ip) => ({ ip, port: 443, isp: "\u4F18\u9009IP" }));
  }
  const ipv4 = config.ipv4 === "no" ? [] : snapshot2.defaultIpv4;
  const ipv6 = config.ipv6 === "no" ? [] : snapshot2.defaultIpv6;
  return [...ipv4, ...ipv6].filter(({ isp }) => (!isp.includes("\u79FB\u52A8") || config.ispMobile !== "no") && (!isp.includes("\u8054\u901A") || config.ispUnicom !== "no") && (!isp.includes("\u7535\u4FE1") || config.ispTelecom !== "no"));
}
async function rankedPreferredResponse(path, method, load = loadPreferredCatalog) {
  const match = path.match(/^\/preferred\/(ip|domain)\/top(10|20|100)\.txt$/);
  if (!match) return null;
  const snapshot2 = await load();
  const ipList = match[1] === "ip";
  const items = ipList ? snapshot2.ips : snapshot2.domains;
  const remark = ipList ? "\u4F18\u9009IP" : "\u4F18\u9009\u57DF\u540D";
  const text = items.slice(0, Number(match[2])).map((host) => `${isIP2(host) === 6 ? `[${host}]` : host}:443#${remark}`).join("\n") + "\n";
  return new Response(method === "HEAD" ? null : text, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Access-Control-Allow-Origin": "*" }
  });
}
function uniquePreferredLinks(links) {
  const seen = /* @__PURE__ */ new Set();
  return links.filter((link) => {
    let key = link;
    try {
      const url = new URL(link);
      const host = url.hostname.toLowerCase().replace(/\.$/, "");
      key = `${url.protocol}|${host}|${url.port}|${url.searchParams.get("type")}`;
    } catch {
    }
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// src/engine.mjs
function createSubscriptionEngine(config, uuid, options = {}) {
  const catalog2 = options.catalog || (() => preferred_catalog_default);
  const \u57FA\u784064\u6587\u672C\u89E3\u7801\u5668 = new TextDecoder();
  function \u89E3\u780164(\u6587\u672C) {
    const \u4E8C\u8FDB\u5236 = atob(\u6587\u672C);
    const \u5B57\u8282 = new Uint8Array(\u4E8C\u8FDB\u5236.length);
    for (let \u7D22\u5F15 = 0; \u7D22\u5F15 < \u4E8C\u8FDB\u5236.length; \u7D22\u5F15++) \u5B57\u8282[\u7D22\u5F15] = \u4E8C\u8FDB\u5236.charCodeAt(\u7D22\u5F15);
    return \u57FA\u784064\u6587\u672C\u89E3\u7801\u5668.decode(\u5B57\u8282);
  }
  let \u8BA4\u8BC1\u4EE4\u724C = "351c9981-04b6-4103-aa4b-864aa9c91469";
  let \u56DE\u9000\u5730\u5740 = "";
  let \u4EE3\u74065\u914D\u7F6E = "";
  let \u81EA\u5B9A\u4E49\u4F18\u9009\u5730\u5740\u5217\u8868 = [];
  let \u81EA\u5B9A\u4E49\u4F18\u9009\u57DF\u540D\u5217\u8868 = [];
  let \u542F\u7528\u4EE3\u7406\u964D\u7EA7 = false;
  let \u4EC5\u8D70\u4EE3\u7406 = false;
  let \u7981\u7528\u975E\u4F20\u8F93\u5C42\u5B89\u5168 = false;
  let \u7981\u7528\u4F18\u9009 = false;
  let \u542F\u7528\u5730\u533A\u5339\u914D = true;
  let \u5F53\u524D\u5DE5\u4F5C\u5668\u5730\u533A = "";
  let \u624B\u52A8\u5DE5\u4F5C\u5668\u5730\u533A = "";
  let \u4F18\u9009\u5730\u5740\u6E90 = "";
  let \u81EA\u5B9A\u4E49\u8DEF\u5F84 = "";
  let \u542F\u7528\u660E\u6587 = true;
  let \u542F\u7528\u6728\u9A6C = false;
  let \u542F\u7528\u6269\u5C55\u4F20\u8F93 = false;
  let \u4F20\u8F93\u8DEF\u5F84 = "";
  let \u542F\u7528\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019 = false;
  let \u81EA\u5B9A\u4E49\u57DF\u540D\u7CFB\u7EDF = "https://223.5.5.5/dns-query";
  let \u81EA\u5B9A\u4E49\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D = "cloudflare-ech.com";
  let \u81EA\u5B9A\u4E49\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546 = "";
  let \u8BA2\u9605\u8F6C\u6362\u63A5\u53E3 = \u89E3\u780164("aHR0cHM6Ly91cmwudjEubWsvc3Vi");
  const \u8FDC\u7A0B\u914D\u7F6E\u7F51\u5740 = "https://raw.githubusercontent.com/byJoey/test/refs/heads/main/tist.ini";
  let \u542F\u7528\u4F18\u9009\u57DF\u540D = true;
  let \u542F\u7528\u4F18\u9009\u5730\u5740 = true;
  let \u542F\u7528\u4ED3\u5E93\u4F18\u9009 = true;
  let \u542F\u7528\u539F\u751F\u5730\u5740 = false;
  let \u542F\u7528\u5BB6\u5BBD\u94FE\u5F0F = false;
  let \u952E\u503C\u914D\u7F6E = {};
  const supportsFreeCpu = Object.hasOwn(config, "freeCpu");
  const \u914D\u7F6E\u9ED8\u8BA4\u503C = {
    freeCpu: "no",
    wk: "",
    ev: "yes",
    et: "no",
    ex: "no",
    ech: "no",
    tp: "",
    customDNS: "https://223.5.5.5/dns-query",
    customECHDomain: "cloudflare-ech.com",
    alpn: "",
    d: "",
    p: "",
    yx: "",
    yxURL: "",
    s: "",
    homepage: "",
    scu: \u89E3\u780164("aHR0cHM6Ly91cmwudjEubWsvc3Vi"),
    ena: "no",
    epd: "yes",
    epi: "yes",
    egi: "yes",
    ae: "",
    rm: "",
    qj: "",
    dkby: "no",
    yxby: "",
    ipv4: "yes",
    ipv6: "yes",
    ispMobile: "yes",
    ispUnicom: "yes",
    ispTelecom: "yes",
    jk: "no"
  };
  function \u662F\u5426\u5F00\u542F\u503C(\u503C, \u9ED8\u8BA4\u542F\u7528 = false) {
    if (\u503C === void 0 || \u503C === null || \u503C === "") return \u9ED8\u8BA4\u542F\u7528;
    if (\u503C === true || \u503C === false) return \u503C;
    const \u6587\u672C = String(\u503C).trim().toLowerCase();
    if (\u6587\u672C === "yes" || \u6587\u672C === "true" || \u6587\u672C === "1" || \u6587\u672C === "on") return true;
    if (\u6587\u672C === "no" || \u6587\u672C === "false" || \u6587\u672C === "0" || \u6587\u672C === "off") return false;
    return \u9ED8\u8BA4\u542F\u7528;
  }
  function \u5F52\u4E00\u914D\u7F6E\u5F00\u5173(\u503C, \u9ED8\u8BA4\u542F\u7528 = false) {
    return \u662F\u5426\u5F00\u542F\u503C(\u503C, \u9ED8\u8BA4\u542F\u7528) ? "yes" : "no";
  }
  function \u6574\u7406\u6709\u6548\u914D\u7F6E(\u914D\u7F6E) {
    const \u5FEB\u7167 = {
      ...\u914D\u7F6E\u9ED8\u8BA4\u503C,
      ...\u914D\u7F6E
    };
    ["freeCpu", "ev", "et", "ex", "ech", "ena", "epd", "epi", "egi", "ipv4", "ipv6", "ispMobile", "ispUnicom", "ispTelecom", "jk"].forEach((\u952E) => {
      \u5FEB\u7167[\u952E] = \u5F52\u4E00\u914D\u7F6E\u5F00\u5173(\u5FEB\u7167[\u952E], \u662F\u5426\u5F00\u542F\u503C(\u914D\u7F6E\u9ED8\u8BA4\u503C[\u952E]));
    });
    if (\u5FEB\u7167.ev === "no" && \u5FEB\u7167.et === "no" && \u5FEB\u7167.ex === "no") {
      \u5FEB\u7167.ev = "yes";
    }
    if (\u5FEB\u7167.ech === "yes") {
      \u5FEB\u7167.dkby = "yes";
    }
    return \u5FEB\u7167;
  }
  function \u8BFB\u53D6\u73AF\u5883\u914D\u7F6E\u503C(\u73AF\u5883\u503C, ...\u540D\u79F0\u5217\u8868) {
    if (!\u73AF\u5883\u503C) return void 0;
    for (const \u540D\u79F0 of \u540D\u79F0\u5217\u8868) {
      if (\u73AF\u5883\u503C[\u540D\u79F0] !== void 0 && \u73AF\u5883\u503C[\u540D\u79F0] !== null && \u73AF\u5883\u503C[\u540D\u79F0] !== "") {
        return \u73AF\u5883\u503C[\u540D\u79F0];
      }
    }
    return void 0;
  }
  function \u83B7\u53D6\u73AF\u5883\u914D\u7F6E\u5FEB\u7167(\u73AF\u5883\u503C = {}) {
    const \u6620\u5C04 = {
      freeCpu: ["freeCpu", "FREE_CPU"],
      wk: ["wk", "WK"],
      ev: ["ev", "EV"],
      et: ["et", "ET"],
      ex: ["ex", "EX"],
      ech: ["ech", "ECH"],
      tp: ["tp", "TP"],
      customDNS: ["customDNS", "CUSTOMDNS", "CUSTOM_DNS"],
      customECHDomain: ["customECHDomain", "CUSTOMECHDOMAIN", "CUSTOM_ECH_DOMAIN"],
      alpn: ["alpn", "ALPN"],
      d: ["d", "D"],
      p: ["p", "P"],
      yx: ["yx", "YX"],
      yxURL: ["yxURL", "YXURL", "YX_URL"],
      s: ["s", "S"],
      homepage: ["homepage", "HOMEPAGE"],
      scu: ["scu", "SCU"],
      ena: ["ena", "ENA"],
      epd: ["epd", "EPD"],
      epi: ["epi", "EPI"],
      egi: ["egi", "EGI"],
      ae: ["ae", "AE"],
      rm: ["rm", "RM"],
      qj: ["qj", "QJ"],
      dkby: ["dkby", "DKBY"],
      yxby: ["yxby", "YXBY"],
      ipv4: ["ipv4", "IPV4"],
      ipv6: ["ipv6", "IPV6"],
      ispMobile: ["ispMobile", "ISPMOBILE", "ISP_MOBILE"],
      ispUnicom: ["ispUnicom", "ISPUNICOM", "ISP_UNICOM"],
      ispTelecom: ["ispTelecom", "ISPTELECOM", "ISP_TELECOM"],
      jk: ["jk", "JK"]
    };
    const \u5FEB\u7167 = {};
    for (const [\u952E, \u540D\u79F0\u5217\u8868] of Object.entries(\u6620\u5C04)) {
      const \u503C = \u8BFB\u53D6\u73AF\u5883\u914D\u7F6E\u503C(\u73AF\u5883\u503C, ...\u540D\u79F0\u5217\u8868);
      if (\u503C !== void 0) \u5FEB\u7167[\u952E] = \u503C;
    }
    return \u5FEB\u7167;
  }
  function \u83B7\u53D6\u6709\u6548\u914D\u7F6E\u5FEB\u7167(\u73AF\u5883\u503C = {}) {
    return \u6574\u7406\u6709\u6548\u914D\u7F6E({
      ...\u83B7\u53D6\u73AF\u5883\u914D\u7F6E\u5FEB\u7167(\u73AF\u5883\u503C),
      ...\u952E\u503C\u914D\u7F6E
    });
  }
  const \u5B98\u65B9\u76F4\u8FDE\u5730\u5740 = ["pp.xy.kg"];
  function \u53D6\u5B98\u65B9\u76F4\u8FDE\u5730\u5740() {
    const \u547D\u4E2D = \u5B98\u65B9\u76F4\u8FDE\u5730\u5740[Math.floor(Math.random() * \u5B98\u65B9\u76F4\u8FDE\u5730\u5740.length)];
    return {
      domain: \u547D\u4E2D,
      region: "CF",
      regionCode: "CF",
      port: 443
    };
  }
  let \u5907\u7528\u5730\u5740\u5217\u8868 = [{
    domain: \u89E3\u780164("UHJveHlJUC5ISy5DTUxpdXNzc3MubmV0"),
    region: "HK",
    regionCode: "HK",
    port: 443
  }, {
    domain: \u89E3\u780164("UHJveHlJUC5VUy5DTUxpdXNzc3MubmV0"),
    region: "US",
    regionCode: "US",
    port: 443
  }, {
    domain: \u89E3\u780164("UHJveHlJUC5TRy5DTUxpdXNzc3MubmV0"),
    region: "SG",
    regionCode: "SG",
    port: 443
  }, {
    domain: \u89E3\u780164("UHJveHlJUC5KUC5DTUxpdXNzc3MubmV0"),
    region: "JP",
    regionCode: "JP",
    port: 443
  }, {
    domain: \u89E3\u780164("UHJveHlJUC5LUi5DTUxpdXNzc3MubmV0"),
    region: "KR",
    regionCode: "KR",
    port: 443
  }, {
    domain: \u89E3\u780164("UHJveHlJUC5ERS5DTUxpdXNzc3MubmV0"),
    region: "DE",
    regionCode: "DE",
    port: 443
  }, {
    domain: \u89E3\u780164("UHJveHlJUC5TRS5DTUxpdXNzc3MubmV0"),
    region: "SE",
    regionCode: "SE",
    port: 443
  }, {
    domain: \u89E3\u780164("UHJveHlJUC5OTC5DTUxpdXNzc3MubmV0"),
    region: "NL",
    regionCode: "NL",
    port: 443
  }, {
    domain: \u89E3\u780164("UHJveHlJUC5GSS5DTUxpdXNzc3MubmV0"),
    region: "FI",
    regionCode: "FI",
    port: 443
  }, {
    domain: \u89E3\u780164("UHJveHlJUC5HQi5DTUxpdXNzc3MubmV0"),
    region: "GB",
    regionCode: "GB",
    port: 443
  }, {
    domain: \u89E3\u780164("UHJveHlJUC5PcmFjbGUuY21saXVzc3NzLm5ldA=="),
    region: "Oracle",
    regionCode: "Oracle",
    port: 443
  }, {
    domain: \u89E3\u780164("UHJveHlJUC5EaWdpdGFsT2NlYW4uQ01MaXVzc3NzLm5ldA=="),
    region: "DigitalOcean",
    regionCode: "DigitalOcean",
    port: 443
  }, {
    domain: \u89E3\u780164("UHJveHlJUC5WdWx0ci5DTUxpdXNzc3MubmV0"),
    region: "Vultr",
    regionCode: "Vultr",
    port: 443
  }, {
    domain: \u89E3\u780164("UHJveHlJUC5NdWx0YWNvbS5DTUxpdXNzc3MubmV0"),
    region: "Multacom",
    regionCode: "Multacom",
    port: 443
  }];
  const \u76F4\u8FDE\u57DF\u540D\u5217\u8868 = [
    "cloudflare.182682.xyz",
    "cf.0sm.com",
    "cf.090227.xyz",
    "cfip.1323123.xyz",
    "cnamefuckxxs.yuchen.icu",
    "cloudflare-ip.mofashi.ltd",
    "cdn.tzpro.xyz",
    "cf.877771.xyz"
  ];
  const \u9519\u8BEF_\u65E0\u6548\u4EE3\u7406\u5730\u5740 = atob("SW52YWxpZCBTT0NLUyBhZGRyZXNzIGZvcm1hdA==");
  const \u524D\u7F00_\u5957\u63A5\u5B575 = atob("c29ja3M1Oi8v");
  const \u524D\u7F00_\u5957\u63A5\u5B57 = atob("c29ja3M6Ly8=");
  const \u524D\u7F00_\u8D85\u6587\u672C = atob("aHR0cDovLw==");
  const \u524D\u7F00_\u5B89\u5168\u8D85\u6587\u672C = atob("aHR0cHM6Ly8=");
  const \u4EE3\u7406\u79CD\u7C7B_\u5957\u63A5\u5B575 = "p5";
  const \u4EE3\u7406\u79CD\u7C7B_\u96A7\u9053 = "pt";
  const \u4EE3\u7406\u79CD\u7C7B_\u5B89\u5168\u96A7\u9053 = "pts";
  let \u5DF2\u89E3\u6790\u4EE3\u74065\u914D\u7F6E = {};
  let \u662F\u5426\u4EE3\u7406\u5DF2\u542F\u7528 = false;
  function \u662F\u5426\u6709\u6548\u5730\u5740(\u5730\u5740792) {
    return isIP3(\u5730\u5740792) !== 0;
  }
  function \u89C4\u8303\u5316\u8282\u70B9\u4E3B\u673A(\u4E3B\u673A786) {
    return String(\u4E3B\u673A786 || "").trim().replace(/^\[([^\]]+)\]$/, "$1");
  }
  function \u5904\u7406\u503C\u8282\u70B9\u522B\u540D\u90E8\u5206(\u503C785, \u56DE\u9000 = "Node") {
    let \u6587\u672C784 = String(\u503C785 || "").trim();
    if (!\u6587\u672C784 || /^自定义优选-/i.test(\u6587\u672C784)) \u6587\u672C784 = \u56DE\u9000;
    \u6587\u672C784 = \u6587\u672C784.replace(/^\[([^\]]+)\]$/, "$1").replace(/^https?:\/\//i, "").replace(/[/?#].*$/, "").replace(/\s+/g, "_");
    return \u6587\u672C784 || \u56DE\u9000;
  }
  function \u83B7\u53D6\u503C\u8282\u70B9\u522B\u540D\u57FA\u7840(\u9879\u76EE783) {
    const \u4E3B\u673A782 = \u89C4\u8303\u5316\u8282\u70B9\u4E3B\u673A(\u9879\u76EE783?.ip || \u9879\u76EE783?.domain || "");
    if (\u4E3B\u673A782 && \u4E3B\u673A782.includes(":") && /^[0-9a-fA-F:.]+$/.test(\u4E3B\u673A782)) {
      return \u5904\u7406\u503C\u8282\u70B9\u522B\u540D\u90E8\u5206(\u9879\u76EE783?.isp || \u9879\u76EE783?.name || "", "IPv6\u4F18\u9009");
    }
    if (\u4E3B\u673A782 && !\u662F\u5426\u6709\u6548\u5730\u5740(\u4E3B\u673A782)) return "\u4F18\u9009\u57DF\u540D";
    const \u672C\u5730\u503C781 = \u5904\u7406\u503C\u8282\u70B9\u522B\u540D\u90E8\u5206(\u9879\u76EE783?.isp || \u9879\u76EE783?.name || "", "IPv4\u4F18\u9009");
    const \u673A\u623F780 = \u5904\u7406\u503C\u8282\u70B9\u522B\u540D\u90E8\u5206(\u9879\u76EE783?.colo || "", "");
    return \u673A\u623F780 ? `${\u672C\u5730\u503C781}-${\u673A\u623F780}` : \u672C\u5730\u503C781;
  }
  function \u521B\u5EFA\u503C\u8282\u70B9\u547D\u540D\u5668(\u8DF3\u8FC7\u7F16\u53F7779 = false) {
    const \u8BA1\u6570\u5668\u7EC4 = {};
    return (\u9879\u76EE778) => {
      const \u57FA\u7840 = \u83B7\u53D6\u503C\u8282\u70B9\u522B\u540D\u57FA\u7840(\u9879\u76EE778);
      if (\u8DF3\u8FC7\u7F16\u53F7779) return \u57FA\u7840;
      \u8BA1\u6570\u5668\u7EC4[\u57FA\u7840] = (\u8BA1\u6570\u5668\u7EC4[\u57FA\u7840] || 0) + 1;
      return `${\u57FA\u7840}-${String(\u8BA1\u6570\u5668\u7EC4[\u57FA\u7840]).padStart(2, "0")}`;
    };
  }
  function \u89C4\u8303\u5316\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546(\u503C777) {
    const \u672C\u5730\u503C776 = ["", "h3", "h2", "http/1.1", "h3,h2", "h2,http/1.1", "h3,h2,http/1.1"];
    const \u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546775 = String(\u503C777 || "").trim();
    return \u672C\u5730\u503C776.includes(\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546775) ? \u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546775 : "";
  }
  function \u5904\u7406\u503C\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546\u503C(\u53C2\u6570774) {
    const \u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546 = \u89C4\u8303\u5316\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546(\u81EA\u5B9A\u4E49\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546);
    if (\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546) \u53C2\u6570774.set("alpn", \u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546);
  }
  function \u83B7\u53D6\u914D\u7F6E\u503C(\u952E765, \u9ED8\u8BA4\u503C = "") {
    if (\u952E\u503C\u914D\u7F6E[\u952E765] !== void 0) {
      return \u952E\u503C\u914D\u7F6E[\u952E765];
    }
    return \u9ED8\u8BA4\u503C;
  }
  async function \u83B7\u53D6\u503C\u5907\u7528\u5730\u5740(\u5DE5\u4F5C\u5668\u5730\u533A753 = "", \u503C\u5730\u533A\u5339\u914D752 = \u542F\u7528\u5730\u533A\u5339\u914D) {
    if (!\u5DE5\u4F5C\u5668\u5730\u533A753 || \u5DE5\u4F5C\u5668\u5730\u533A753 === "CF") {
      return \u53D6\u5B98\u65B9\u76F4\u8FDE\u5730\u5740();
    }
    if (\u5907\u7528\u5730\u5740\u5217\u8868.length === 0) {
      return \u53D6\u5B98\u65B9\u76F4\u8FDE\u5730\u5740();
    }
    const \u53EF\u7528\u5730\u5740\u5217\u8868751 = \u5907\u7528\u5730\u5740\u5217\u8868.map((\u5730\u5740750) => ({
      ...\u5730\u5740750,
      available: true
    }));
    if (\u503C\u5730\u533A\u5339\u914D752 && \u5DE5\u4F5C\u5668\u5730\u533A753) {
      const \u503C\u5730\u5740\u5217\u8868749 = \u83B7\u53D6\u503C\u5730\u533A\u503C(\u5DE5\u4F5C\u5668\u5730\u533A753, \u53EF\u7528\u5730\u5740\u5217\u8868751, \u503C\u5730\u533A\u5339\u914D752);
      if (\u503C\u5730\u5740\u5217\u8868749.length > 0) {
        const \u5DF2\u9009\u5730\u5740748 = \u503C\u5730\u5740\u5217\u8868749[0];
        return \u5DF2\u9009\u5730\u5740748;
      }
    }
    const \u5DF2\u9009\u5730\u5740 = \u53EF\u7528\u5730\u5740\u5217\u8868751[0];
    return \u5DF2\u9009\u5730\u5740;
  }
  function \u83B7\u53D6\u503C\u503C(\u5730\u533A747) {
    const \u503C\u6620\u5C04 = {
      "US": ["SG", "JP", "KR"],
      "SG": ["JP", "KR", "US"],
      "JP": ["SG", "KR", "US"],
      "KR": ["JP", "SG", "US"],
      "DE": ["NL", "GB", "SE", "FI"],
      "SE": ["DE", "NL", "FI", "GB"],
      "NL": ["DE", "GB", "SE", "FI"],
      "FI": ["SE", "DE", "NL", "GB"],
      "GB": ["DE", "NL", "SE", "FI"]
    };
    return \u503C\u6620\u5C04[\u5730\u533A747] || [];
  }
  function \u83B7\u53D6\u503C\u503C\u503C\u503C(\u5730\u533A746) {
    const \u503C\u503C745 = \u83B7\u53D6\u503C\u503C(\u5730\u533A746);
    const \u503C\u503C744 = ["US", "SG", "JP", "KR", "DE", "SE", "NL", "FI", "GB"];
    return [\u5730\u533A746, ...\u503C\u503C745, ...\u503C\u503C744.filter((\u7ED3\u679C\u503C743) => \u7ED3\u679C\u503C743 !== \u5730\u533A746 && !\u503C\u503C745.includes(\u7ED3\u679C\u503C743))];
  }
  function \u83B7\u53D6\u503C\u5730\u533A\u503C(\u5DE5\u4F5C\u5668\u5730\u533A, \u53EF\u7528\u5730\u5740\u5217\u8868, \u503C\u5730\u533A\u5339\u914D = \u542F\u7528\u5730\u533A\u5339\u914D) {
    if (!\u503C\u5730\u533A\u5339\u914D || !\u5DE5\u4F5C\u5668\u5730\u533A) {
      return \u53EF\u7528\u5730\u5740\u5217\u8868;
    }
    const \u503C\u503C742 = \u83B7\u53D6\u503C\u503C\u503C\u503C(\u5DE5\u4F5C\u5668\u5730\u533A);
    const \u503C\u5730\u5740\u5217\u8868741 = [];
    for (const \u5730\u533A of \u503C\u503C742) {
      const \u5730\u533A\u5730\u5740\u5217\u8868 = \u53EF\u7528\u5730\u5740\u5217\u8868.filter((\u5730\u5740740) => \u5730\u5740740.regionCode === \u5730\u533A);
      \u503C\u5730\u5740\u5217\u8868741.push(...\u5730\u533A\u5730\u5740\u5217\u8868);
    }
    return \u503C\u5730\u5740\u5217\u8868741;
  }
  function \u89E3\u6790\u5730\u5740\u503C\u7AEF\u53E3(\u8F93\u5165) {
    if (\u8F93\u5165.includes("[") && \u8F93\u5165.includes("]")) {
      const \u672C\u5730\u503C739 = \u8F93\u5165.match(/^\[([^\]]+)\](?::(\d+))?$/);
      if (\u672C\u5730\u503C739) {
        return {
          address: \u672C\u5730\u503C739[1],
          port: \u672C\u5730\u503C739[2] ? parseInt(\u672C\u5730\u503C739[2], 10) : null
        };
      }
    }
    const \u503C\u503C\u7D22\u5F15738 = \u8F93\u5165.lastIndexOf(":");
    if (\u503C\u503C\u7D22\u5F15738 > 0) {
      const \u5730\u5740737 = \u8F93\u5165.substring(0, \u503C\u503C\u7D22\u5F15738);
      const \u7AEF\u53E3\u5B57\u7B26\u4E32 = \u8F93\u5165.substring(\u503C\u503C\u7D22\u5F15738 + 1);
      const \u7AEF\u53E3736 = parseInt(\u7AEF\u53E3\u5B57\u7B26\u4E32, 10);
      if (!\u5730\u5740737.includes(":") && !isNaN(\u7AEF\u53E3736) && \u7AEF\u53E3736 > 0 && \u7AEF\u53E3736 <= 65535) {
        return {
          address: \u5730\u5740737,
          port: \u7AEF\u53E3736
        };
      }
    }
    return {
      address: \u8F93\u5165,
      port: null
    };
  }
  function \u5904\u7406\u672C\u5730\u503C622(\u53D6\u503C621) {
    if (\u53D6\u503C621 == null) return '""';
    const \u5B57\u7B26\u4E32\u503C620 = String(\u53D6\u503C621);
    return '"' + \u5B57\u7B26\u4E32\u503C620.replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"';
  }
  function \u89C4\u8303\u5316\u503C\u4E3B\u673A(\u4E3B\u673A\u540D619) {
    if (!\u4E3B\u673A\u540D619) return \u4E3B\u673A\u540D619;
    const \u5934\u503C618 = String(\u4E3B\u673A\u540D619);
    if (\u5934\u503C618.startsWith("[") && \u5934\u503C618.endsWith("]")) return \u5934\u503C618.slice(1, -1);
    return \u5934\u503C618;
  }
  function \u5904\u7406\u503C\u9009\u62E9\u503C(\u540D\u79F0\u5217\u8868617, \u672C\u5730\u503C616 = {}) {
    const {
      directFirst: \u76F4\u8FDE\u9996\u6B21615 = false,
      extraGroups: \u503C\u503C614 = []
    } = \u672C\u5730\u503C616;
    const \u8282\u70B9\u884C\u5217\u8868 = \u540D\u79F0\u5217\u8868617.length ? \u540D\u79F0\u5217\u8868617.map((\u6570\u91CF\u503C613) => `      - ${\u5904\u7406\u672C\u5730\u503C622(\u6570\u91CF\u503C613)}`).join("\n") : "      - DIRECT";
    const \u884C\u5217\u8868612 = [];
    if (\u76F4\u8FDE\u9996\u6B21615) {
      \u884C\u5217\u8868612.push('      - "\u{1F3AF} \u5168\u7403\u76F4\u8FDE"', '      - "\u{1F680} \u8282\u70B9\u9009\u62E9"');
    } else {
      \u884C\u5217\u8868612.push('      - "\u{1F680} \u8282\u70B9\u9009\u62E9"', '      - "\u{1F3AF} \u5168\u7403\u76F4\u8FDE"');
    }
    for (const \u672C\u5730\u503C611 of \u503C\u503C614) \u884C\u5217\u8868612.push(`      - ${\u5904\u7406\u672C\u5730\u503C622(\u672C\u5730\u503C611)}`);
    \u884C\u5217\u8868612.push(\u8282\u70B9\u884C\u5217\u8868);
    return \u884C\u5217\u8868612.join("\n");
  }
  function \u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868610, \u672C\u5730\u503C609 = {}) {
    const {
      directFirst: \u76F4\u8FDE\u9996\u6B21 = false,
      extraGroups: \u503C\u503C608 = [],
      compact: \u672C\u5730\u503C607 = false
    } = \u672C\u5730\u503C609;
    const \u672C\u5730\u503C606 = \u672C\u5730\u503C607 ? "," : ", ";
    const \u5217\u8868605 = \u540D\u79F0\u5217\u8868610.length ? \u540D\u79F0\u5217\u8868610.join(\u672C\u5730\u503C606) : "DIRECT";
    const \u90E8\u5206\u5217\u8868604 = [];
    if (\u76F4\u8FDE\u9996\u6B21) \u90E8\u5206\u5217\u8868604.push("\u{1F3AF} \u5168\u7403\u76F4\u8FDE", "\u{1F680} \u8282\u70B9\u9009\u62E9");
    else \u90E8\u5206\u5217\u8868604.push("\u{1F680} \u8282\u70B9\u9009\u62E9", "\u{1F3AF} \u5168\u7403\u76F4\u8FDE");
    \u90E8\u5206\u5217\u8868604.push(...\u503C\u503C608);
    if (\u540D\u79F0\u5217\u8868610.length) \u90E8\u5206\u5217\u8868604.push(\u5217\u8868605);
    return \u90E8\u5206\u5217\u8868604.join(\u672C\u5730\u503C606);
  }
  function \u89E3\u6790\u503C\u94FE\u63A5(\u94FE\u63A5603) {
    try {
      if (\u94FE\u63A5603.startsWith(\u89E3\u780164("dmxlc3M6Ly8="))) {
        const \u7F51\u5740602 = new URL(\u94FE\u63A5603);
        const \u53C2\u6570\u503C601 = new URLSearchParams(\u7F51\u5740602.search);
        return {
          proto: \u89E3\u780164("dmxlc3M="),
          name: decodeURIComponent(\u7F51\u5740602.hash.substring(1)) || \u7F51\u5740602.hostname + ":" + \u7F51\u5740602.port,
          uuid: \u7F51\u5740602.username,
          server: \u89C4\u8303\u5316\u503C\u4E3B\u673A(\u7F51\u5740602.hostname),
          port: parseInt(\u7F51\u5740602.port) || 443,
          tls: \u53C2\u6570\u503C601.get("security") === "tls" || \u53C2\u6570\u503C601.get("security") === \u89E3\u780164("cmVhbGl0eQ=="),
          network: \u53C2\u6570\u503C601.get("type") || "ws",
          path: \u53C2\u6570\u503C601.get("path") || "/?ed=2048",
          host: \u89C4\u8303\u5316\u503C\u4E3B\u673A(\u53C2\u6570\u503C601.get("host") || \u7F51\u5740602.hostname),
          sni: \u89C4\u8303\u5316\u503C\u4E3B\u673A(\u53C2\u6570\u503C601.get("sni") || \u53C2\u6570\u503C601.get("host") || \u7F51\u5740602.hostname),
          alpn: (\u53C2\u6570\u503C601.get("alpn") || "").split(",").map((\u5B57\u7B26\u4E32\u503C600) => \u5B57\u7B26\u4E32\u503C600.trim()).filter(Boolean),
          fp: \u53C2\u6570\u503C601.get("fp") || "chrome",
          flow: \u53C2\u6570\u503C601.get("flow") || "",
          encryption: \u53C2\u6570\u503C601.get("encryption") || "none",
          mode: \u53C2\u6570\u503C601.get("mode") || "",
          ech: \u53C2\u6570\u503C601.get("ech") || ""
        };
      }
      if (\u94FE\u63A5603.startsWith(\u89E3\u780164("dHJvamFuOi8v"))) {
        const \u7F51\u5740599 = new URL(\u94FE\u63A5603);
        const \u53C2\u6570\u503C = new URLSearchParams(\u7F51\u5740599.search);
        return {
          proto: \u89E3\u780164("dHJvamFu"),
          name: decodeURIComponent(\u7F51\u5740599.hash.substring(1)) || \u7F51\u5740599.hostname + ":" + \u7F51\u5740599.port,
          password: decodeURIComponent(\u7F51\u5740599.username),
          security: \u53C2\u6570\u503C.get("security") || "tls",
          server: \u89C4\u8303\u5316\u503C\u4E3B\u673A(\u7F51\u5740599.hostname),
          port: parseInt(\u7F51\u5740599.port) || 443,
          tls: true,
          network: \u53C2\u6570\u503C.get("type") || "ws",
          path: \u53C2\u6570\u503C.get("path") || "/?ed=2048",
          host: \u89C4\u8303\u5316\u503C\u4E3B\u673A(\u53C2\u6570\u503C.get("host") || \u7F51\u5740599.hostname),
          sni: \u89C4\u8303\u5316\u503C\u4E3B\u673A(\u53C2\u6570\u503C.get("sni") || \u53C2\u6570\u503C.get("host") || \u7F51\u5740599.hostname),
          alpn: (\u53C2\u6570\u503C.get("alpn") || "").split(",").map((\u5B57\u7B26\u4E32\u503C598) => \u5B57\u7B26\u4E32\u503C598.trim()).filter(Boolean),
          fp: \u53C2\u6570\u503C.get("fp") || "chrome",
          ech: \u53C2\u6570\u503C.get("ech") || ""
        };
      }
    } catch (\u4E8B\u4EF6\u503C597) {
    }
    return null;
  }
  function \u6784\u5EFA\u503C\u8282\u70B9\u884C(\u6570\u91CF\u503C596) {
    const \u884C\u5217\u8868595 = [];
    const \u672C\u5730\u503C594 = \u89C4\u8303\u5316\u503C\u4E3B\u673A(\u6570\u91CF\u503C596.server);
    const \u4E3B\u673A593 = \u89C4\u8303\u5316\u503C\u4E3B\u673A(\u6570\u91CF\u503C596.host) || \u672C\u5730\u503C594;
    const \u670D\u52A1\u540D\u79F0\u6307\u793A592 = \u89C4\u8303\u5316\u503C\u4E3B\u673A(\u6570\u91CF\u503C596.sni) || \u4E3B\u673A593;
    \u884C\u5217\u8868595.push(`  - name: ${\u5904\u7406\u672C\u5730\u503C622(\u6570\u91CF\u503C596.name)}`);
    \u884C\u5217\u8868595.push(`    type: ${\u6570\u91CF\u503C596.proto}`);
    \u884C\u5217\u8868595.push(`    server: ${\u5904\u7406\u672C\u5730\u503C622(\u672C\u5730\u503C594)}`);
    \u884C\u5217\u8868595.push(`    port: ${\u6570\u91CF\u503C596.port}`);
    if (\u6570\u91CF\u503C596.proto === \u89E3\u780164("dmxlc3M=")) {
      \u884C\u5217\u8868595.push(`    uuid: ${\u6570\u91CF\u503C596.uuid}`);
      \u884C\u5217\u8868595.push(`    udp: true`);
      \u884C\u5217\u8868595.push(`    tls: ${\u6570\u91CF\u503C596.tls ? "true" : "false"}`);
      if (\u6570\u91CF\u503C596.flow) \u884C\u5217\u8868595.push(`    flow: ${\u5904\u7406\u672C\u5730\u503C622(\u6570\u91CF\u503C596.flow)}`);
      \u884C\u5217\u8868595.push(`    client-fingerprint: ${\u5904\u7406\u672C\u5730\u503C622(\u6570\u91CF\u503C596.fp || "chrome")}`);
    } else if (\u6570\u91CF\u503C596.proto === \u89E3\u780164("dHJvamFu")) {
      \u884C\u5217\u8868595.push(`    password: ${\u5904\u7406\u672C\u5730\u503C622(\u6570\u91CF\u503C596.password)}`);
      \u884C\u5217\u8868595.push(`    udp: true`);
    }
    if (\u6570\u91CF\u503C596.tls) {
      \u884C\u5217\u8868595.push(`    sni: ${\u5904\u7406\u672C\u5730\u503C622(\u670D\u52A1\u540D\u79F0\u6307\u793A592)}`);
      if (\u6570\u91CF\u503C596.alpn && \u6570\u91CF\u503C596.alpn.length) {
        \u884C\u5217\u8868595.push(`    alpn: [${\u6570\u91CF\u503C596.alpn.map((\u7532\u503C591) => \u5904\u7406\u672C\u5730\u503C622(\u7532\u503C591)).join(", ")}]`);
      }
      \u884C\u5217\u8868595.push(`    skip-cert-verify: true`);
    }
    if (\u6570\u91CF\u503C596.network === "ws" || \u6570\u91CF\u503C596.network === "xhttp") {
      \u884C\u5217\u8868595.push(`    network: ws`);
      \u884C\u5217\u8868595.push(`    ws-opts:`);
      \u884C\u5217\u8868595.push(`      path: ${\u5904\u7406\u672C\u5730\u503C622(\u6570\u91CF\u503C596.path)}`);
      \u884C\u5217\u8868595.push(`      headers:`);
      \u884C\u5217\u8868595.push(`        Host: ${\u5904\u7406\u672C\u5730\u503C622(\u4E3B\u673A593)}`);
    } else if (\u6570\u91CF\u503C596.network === "grpc") {
      \u884C\u5217\u8868595.push(`    network: grpc`);
      \u884C\u5217\u8868595.push(`    grpc-opts:`);
      \u884C\u5217\u8868595.push(`      grpc-service-name: ${\u5904\u7406\u672C\u5730\u503C622(\u6570\u91CF\u503C596.path)}`);
    }
    if (\u6570\u91CF\u503C596.ech) {
      const \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D590 = \u81EA\u5B9A\u4E49\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D || "cloudflare-ech.com";
      \u884C\u5217\u8868595.push(`    ech-opts:`);
      \u884C\u5217\u8868595.push(`      enable: true`);
      \u884C\u5217\u8868595.push(`      query-server-name: ${\u5904\u7406\u672C\u5730\u503C622(\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D590)}`);
    }
    return \u884C\u5217\u8868595.join("\n");
  }
  function \u751F\u6210\u503C\u503C589(\u94FE\u63A5\u5217\u8868588, \u672C\u5730\u503C587 = {}) {
    const \u8282\u70B9\u5217\u8868586 = normalizeNodeNames(\u94FE\u63A5\u5217\u8868588.map(\u89E3\u6790\u503C\u94FE\u63A5).filter((\u6570\u91CF\u503C585) => \u6570\u91CF\u503C585 && (\u6570\u91CF\u503C585.proto === \u89E3\u780164("dmxlc3M=") || \u6570\u91CF\u503C585.proto === \u89E3\u780164("dHJvamFu"))));
    const \u540D\u79F0\u5217\u8868584 = \u8282\u70B9\u5217\u8868586.map((\u6570\u91CF\u503C583) => \u6570\u91CF\u503C583.name);
    const \u57DF\u540D\u7CFB\u7EDF\u503C582 = \u81EA\u5B9A\u4E49\u57DF\u540D\u7CFB\u7EDF || "https://223.5.5.5/dns-query";
    const \u5934\u90E8581 = ["mixed-port: 7890", "allow-lan: true", "mode: rule", "log-level: info", "ipv6: true", "external-controller: 127.0.0.1:9090", "unified-delay: true", "tcp-concurrent: true", "geodata-mode: true", "geo-auto-update: true", "geo-update-interval: 24", "geox-url:", '  geoip: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@release/geoip.dat"', '  geosite: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@release/geosite.dat"', '  mmdb: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@release/country.mmdb"', '  asn: "https://fastly.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@release/GeoLite2-ASN.mmdb"', "sniffer:", "  enable: true", "  force-dns-mapping: true", "  parse-pure-ip: true", "  sniff:", "    HTTP:", "      ports: [80, 8080-8880]", "      override-destination: true", "    TLS:", "      ports: [443, 8443]", "    QUIC:", "      ports: [443, 8443]", "dns:", "  enable: true", "  listen: 0.0.0.0:1053", "  ipv6: true", "  enhanced-mode: fake-ip", "  fake-ip-range: 198.18.0.1/16", "  fake-ip-filter:", '    - "*.lan"', '    - "+.local"', '    - "+.market.xiaomi.com"', '    - "+.msftconnecttest.com"', '    - "+.msftncsi.com"', '    - "localhost.ptlogin2.qq.com"', '    - "+.srv.nintendo.net"', '    - "+.stun.playstation.net"', '    - "+.xboxlive.com"', "  default-nameserver:", "    - 223.5.5.5", "    - 119.29.29.29", "  nameserver:", `    - ${\u57DF\u540D\u7CFB\u7EDF\u503C582}`, "    - https://119.29.29.29/dns-query", "  fallback:", "    - https://1.1.1.1/dns-query", "    - https://8.8.8.8/dns-query", "  fallback-filter:", "    geoip: true", "    geoip-code: CN", "    ipcidr:", "      - 240.0.0.0/4", ""];
    const \u503C\u503C580 = ["proxies:"];
    for (const \u6570\u91CF\u503C579 of \u8282\u70B9\u5217\u8868586) \u503C\u503C580.push(\u6784\u5EFA\u503C\u8282\u70B9\u884C(\u6570\u91CF\u503C579));
    const \u8282\u70B9\u4EC5 = \u540D\u79F0\u5217\u8868584.length ? \u540D\u79F0\u5217\u8868584.map((\u6570\u91CF\u503C578) => `      - ${\u5904\u7406\u672C\u5730\u503C622(\u6570\u91CF\u503C578)}`).join("\n") : "      - DIRECT";
    const \u503C\u503C577 = [\u89E3\u780164("cHJveHktZ3JvdXBzOg=="), '  - name: "\u{1F680} \u8282\u70B9\u9009\u62E9"', "    type: select", "    proxies:", '      - "\u267B\uFE0F \u81EA\u52A8\u9009\u62E9"', '      - "\u{1F3AF} \u5168\u7403\u76F4\u8FDE"', \u8282\u70B9\u4EC5, '  - name: "\u267B\uFE0F \u81EA\u52A8\u9009\u62E9"', "    type: url-test", "    url: https://www.gstatic.com/generate_204", "    interval: 300", "    tolerance: 50", "    lazy: true", "    proxies:", \u8282\u70B9\u4EC5, '  - name: "\u{1F30D} \u56FD\u5916\u5A92\u4F53"', "    type: select", "    proxies:", \u5904\u7406\u503C\u9009\u62E9\u503C(\u540D\u79F0\u5217\u8868584), '  - name: "\u{1F4FA} \u54D4\u54E9\u54D4\u54E9"', "    type: select", "    proxies:", \u5904\u7406\u503C\u9009\u62E9\u503C(\u540D\u79F0\u5217\u8868584, {
      directFirst: true
    }), '  - name: "\u{1F4F9} \u6CB9\u7BA1\u89C6\u9891"', "    type: select", "    proxies:", \u5904\u7406\u503C\u9009\u62E9\u503C(\u540D\u79F0\u5217\u8868584, {
      extraGroups: ["\u{1F30D} \u56FD\u5916\u5A92\u4F53"]
    }), '  - name: "\u{1F3AC} \u5948\u98DE\u89C6\u9891"', "    type: select", "    proxies:", \u5904\u7406\u503C\u9009\u62E9\u503C(\u540D\u79F0\u5217\u8868584, {
      extraGroups: ["\u{1F30D} \u56FD\u5916\u5A92\u4F53"]
    }), '  - name: "\u{1F4F2} \u7535\u62A5\u4FE1\u606F"', "    type: select", "    proxies:", \u5904\u7406\u503C\u9009\u62E9\u503C(\u540D\u79F0\u5217\u8868584), '  - name: "\u{1F310} \u8C37\u6B4C\u670D\u52A1"', "    type: select", "    proxies:", \u5904\u7406\u503C\u9009\u62E9\u503C(\u540D\u79F0\u5217\u8868584), '  - name: "\u{1F916} OpenAI"', "    type: select", "    proxies:", \u5904\u7406\u503C\u9009\u62E9\u503C(\u540D\u79F0\u5217\u8868584), '  - name: "\u24C2\uFE0F \u5FAE\u8F6F\u670D\u52A1"', "    type: select", "    proxies:", \u5904\u7406\u503C\u9009\u62E9\u503C(\u540D\u79F0\u5217\u8868584, {
      directFirst: true
    }), '  - name: "\u{1F34E} \u82F9\u679C\u670D\u52A1"', "    type: select", "    proxies:", \u5904\u7406\u503C\u9009\u62E9\u503C(\u540D\u79F0\u5217\u8868584, {
      directFirst: true
    }), '  - name: "\u{1F3AF} \u5168\u7403\u76F4\u8FDE"', "    type: select", "    proxies:", "      - DIRECT", '  - name: "\u{1F6D1} \u5168\u7403\u62E6\u622A"', "    type: select", "    proxies:", "      - REJECT", "      - DIRECT", '  - name: "\u{1F343} \u5E94\u7528\u51C0\u5316"', "    type: select", "    proxies:", "      - REJECT", "      - DIRECT", '  - name: "\u{1F41F} \u6F0F\u7F51\u4E4B\u9C7C"', "    type: select", "    proxies:", \u5904\u7406\u503C\u9009\u62E9\u503C(\u540D\u79F0\u5217\u8868584), ""];
    const \u503C\u57FA\u7840576 = \u89E3\u780164("aHR0cHM6Ly9mYXN0bHkuanNkZWxpdnIubmV0L2doL0xveWFsc29sZGllci9jbGFzaC1ydWxlc0ByZWxlYXNl");
    const \u63D0\u4F9B\u5668 = (\u540D\u79F0575, \u672C\u5730\u503C574) => [`  ${\u540D\u79F0575}:`, `    type: http`, `    behavior: ${\u672C\u5730\u503C574}`, `    url: "${\u503C\u57FA\u7840576}/${\u540D\u79F0575}.txt"`, `    path: ./rulesets/loyalsoldier/${\u540D\u79F0575}.txt`, `    interval: 86400`].join("\n");
    const \u89C4\u5219\u503C = ["rule-providers:", \u63D0\u4F9B\u5668("reject", "domain"), \u63D0\u4F9B\u5668("icloud", "domain"), \u63D0\u4F9B\u5668("apple", "domain"), \u63D0\u4F9B\u5668("google", "domain"), \u63D0\u4F9B\u5668(\u89E3\u780164("cHJveHk="), "domain"), \u63D0\u4F9B\u5668("direct", "domain"), \u63D0\u4F9B\u5668("private", "domain"), \u63D0\u4F9B\u5668("gfw", "domain"), \u63D0\u4F9B\u5668("greatfire", "domain"), \u63D0\u4F9B\u5668("tld-not-cn", "domain"), \u63D0\u4F9B\u5668("telegramcidr", "ipcidr"), \u63D0\u4F9B\u5668("cncidr", "ipcidr"), \u63D0\u4F9B\u5668("lancidr", "ipcidr"), \u63D0\u4F9B\u5668("applications", "classical"), ""];
    const \u89C4\u5219\u5217\u8868 = ["rules:", "  - DOMAIN-SUFFIX,acl4.ssr,\u{1F3AF} \u5168\u7403\u76F4\u8FDE", "  - DOMAIN-SUFFIX,local,\u{1F3AF} \u5168\u7403\u76F4\u8FDE", \u89E3\u780164("ICAtIERPTUFJTixjbGFzaC5yYXpvcmQudG9wLPCfjq8g5YWo55CD55u06L+e"), "  - DOMAIN,yacd.haishan.me,\u{1F3AF} \u5168\u7403\u76F4\u8FDE", "  - DOMAIN,yacd.metacubex.one,\u{1F3AF} \u5168\u7403\u76F4\u8FDE", "  - DOMAIN,d.metacubex.one,\u{1F3AF} \u5168\u7403\u76F4\u8FDE", "  - DOMAIN-SUFFIX,googleapis.cn,\u{1F310} \u8C37\u6B4C\u670D\u52A1", "  - DOMAIN-SUFFIX,gstatic.com,\u{1F310} \u8C37\u6B4C\u670D\u52A1", "  - DOMAIN-SUFFIX,xn--ngstr-lra8j.com,\u{1F310} \u8C37\u6B4C\u670D\u52A1", "  - DOMAIN-SUFFIX,googlevideo.com,\u{1F4F9} \u6CB9\u7BA1\u89C6\u9891", "  - DOMAIN-SUFFIX,googleusercontent.com,\u{1F310} \u8C37\u6B4C\u670D\u52A1", "  - DOMAIN-KEYWORD,youtube,\u{1F4F9} \u6CB9\u7BA1\u89C6\u9891", "  - DOMAIN-SUFFIX,youtube.com,\u{1F4F9} \u6CB9\u7BA1\u89C6\u9891", "  - DOMAIN-SUFFIX,youtu.be,\u{1F4F9} \u6CB9\u7BA1\u89C6\u9891", "  - DOMAIN-KEYWORD,netflix,\u{1F3AC} \u5948\u98DE\u89C6\u9891", "  - DOMAIN-SUFFIX,nflxext.com,\u{1F3AC} \u5948\u98DE\u89C6\u9891", "  - DOMAIN-SUFFIX,nflxso.net,\u{1F3AC} \u5948\u98DE\u89C6\u9891", "  - DOMAIN-SUFFIX,nflxvideo.net,\u{1F3AC} \u5948\u98DE\u89C6\u9891", "  - DOMAIN-SUFFIX,nflximg.com,\u{1F3AC} \u5948\u98DE\u89C6\u9891", "  - DOMAIN-SUFFIX,nflximg.net,\u{1F3AC} \u5948\u98DE\u89C6\u9891", "  - DOMAIN-SUFFIX,netflix.com,\u{1F3AC} \u5948\u98DE\u89C6\u9891", "  - DOMAIN-SUFFIX,netflix.net,\u{1F3AC} \u5948\u98DE\u89C6\u9891", "  - DOMAIN-SUFFIX,bilibili.com,\u{1F4FA} \u54D4\u54E9\u54D4\u54E9", "  - DOMAIN-SUFFIX,bilivideo.com,\u{1F4FA} \u54D4\u54E9\u54D4\u54E9", "  - DOMAIN-SUFFIX,hdslb.com,\u{1F4FA} \u54D4\u54E9\u54D4\u54E9", "  - DOMAIN-KEYWORD,openai,\u{1F916} OpenAI", "  - DOMAIN-KEYWORD,chatgpt,\u{1F916} OpenAI", "  - DOMAIN-SUFFIX,openai.com,\u{1F916} OpenAI", "  - DOMAIN-SUFFIX,chatgpt.com,\u{1F916} OpenAI", "  - DOMAIN-SUFFIX,oaistatic.com,\u{1F916} OpenAI", "  - DOMAIN-SUFFIX,oaiusercontent.com,\u{1F916} OpenAI", "  - DOMAIN-SUFFIX,anthropic.com,\u{1F916} OpenAI", "  - DOMAIN-SUFFIX,claude.ai,\u{1F916} OpenAI", "  - DOMAIN-SUFFIX,perplexity.ai,\u{1F916} OpenAI", "  - DOMAIN-SUFFIX,gemini.google.com,\u{1F916} OpenAI", "  - RULE-SET,applications,\u{1F3AF} \u5168\u7403\u76F4\u8FDE", "  - RULE-SET,private,\u{1F3AF} \u5168\u7403\u76F4\u8FDE", "  - RULE-SET,reject,\u{1F6D1} \u5168\u7403\u62E6\u622A", "  - RULE-SET,icloud,\u{1F34E} \u82F9\u679C\u670D\u52A1", "  - RULE-SET,apple,\u{1F34E} \u82F9\u679C\u670D\u52A1", "  - RULE-SET,google,\u{1F310} \u8C37\u6B4C\u670D\u52A1", \u89E3\u780164("ICAtIFJVTEUtU0VULHByb3h5LPCfmoAg6IqC54K56YCJ5oup"), "  - RULE-SET,gfw,\u{1F680} \u8282\u70B9\u9009\u62E9", "  - RULE-SET,greatfire,\u{1F680} \u8282\u70B9\u9009\u62E9", "  - RULE-SET,tld-not-cn,\u{1F680} \u8282\u70B9\u9009\u62E9", "  - RULE-SET,direct,\u{1F3AF} \u5168\u7403\u76F4\u8FDE", "  - RULE-SET,lancidr,\u{1F3AF} \u5168\u7403\u76F4\u8FDE,no-resolve", "  - RULE-SET,cncidr,\u{1F3AF} \u5168\u7403\u76F4\u8FDE,no-resolve", "  - RULE-SET,telegramcidr,\u{1F4F2} \u7535\u62A5\u4FE1\u606F,no-resolve", "  - GEOIP,LAN,\u{1F3AF} \u5168\u7403\u76F4\u8FDE,no-resolve", "  - GEOIP,CN,\u{1F3AF} \u5168\u7403\u76F4\u8FDE,no-resolve", "  - MATCH,\u{1F41F} \u6F0F\u7F51\u4E4B\u9C7C"];
    return [\u5934\u90E8581.join("\n"), \u503C\u503C580.join("\n"), "", \u503C\u503C577.join("\n"), \u89C4\u5219\u503C.join("\n"), \u89C4\u5219\u5217\u8868.join("\n"), ""].join("\n");
  }
  function \u751F\u6210\u503C\u503C\u6570\u636E\u5BF9\u8C61(\u94FE\u63A5\u5217\u8868) {
    return JSON.stringify(buildSingboxConfig(\u94FE\u63A5\u5217\u8868.map(\u89E3\u6790\u503C\u94FE\u63A5), { dns: \u81EA\u5B9A\u4E49\u57DF\u540D\u7CFB\u7EDF }), null, 2);
  }
  const \u503C\u57FA\u7840 = \u89E3\u780164("aHR0cHM6Ly9mYXN0bHkuanNkZWxpdnIubmV0L2doL0FDTDRTU1IvQUNMNFNTUkBtYXN0ZXIvQ2xhc2g=");
  const \u503C\u89C4\u5219 = (\u540D\u79F0563) => `${\u503C\u57FA\u7840}/${\u540D\u79F0563}.list`;
  function \u751F\u6210\u503C\u503C562(\u94FE\u63A5\u5217\u8868561) {
    const \u8282\u70B9\u5217\u8868560 = \u94FE\u63A5\u5217\u8868561.map(\u89E3\u6790\u503C\u94FE\u63A5).filter((\u6570\u91CF\u503C559) => \u6570\u91CF\u503C559 && \u6570\u91CF\u503C559.proto === \u89E3\u780164("dHJvamFu"));
    const \u57DF\u540D\u7CFB\u7EDF\u503C558 = \u81EA\u5B9A\u4E49\u57DF\u540D\u7CFB\u7EDF || "223.5.5.5";
    const \u540D\u79F0\u5217\u8868557 = \u8282\u70B9\u5217\u8868560.map((\u6570\u91CF\u503C556) => \u6570\u91CF\u503C556.name);
    const \u884C\u5217\u8868555 = ["[General]", "loglevel = notify", "internet-test-url = http://www.apple.com/library/test/success.html", \u89E3\u780164("cHJveHktdGVzdC11cmwgPSBodHRwOi8vd3d3LmdzdGF0aWMuY29tL2dlbmVyYXRlXzIwNA=="), "test-timeout = 3", `dns-server = ${\u57DF\u540D\u7CFB\u7EDF\u503C558.replace(/^https?:\/\//, "").replace(/\/.*$/, "")}, 119.29.29.29, system`, "encrypted-dns-server = https://223.5.5.5/dns-query, https://1.12.12.12/dns-query", "ipv6 = true", "allow-wifi-access = false", "wifi-access-http-port = 6152", \u89E3\u780164("d2lmaS1hY2Nlc3Mtc29ja3M1LXBvcnQgPSA2MTUz"), \u89E3\u780164("c2tpcC1wcm94eSA9IDEyNy4wLjAuMSwgMTkyLjE2OC4wLjAvMTYsIDEwLjAuMC4wLzgsIDE3Mi4xNi4wLjAvMTIsIGxvY2FsaG9zdCwgKi5sb2NhbCwgY2FwdGl2ZS5hcHBsZS5jb20="), "exclude-simple-hostnames = true", "show-error-page-for-reject = true", "", \u89E3\u780164("W1Byb3h5XQ==")];
    for (const \u6570\u91CF\u503C554 of \u8282\u70B9\u5217\u8868560) {
      const \u670D\u52A1\u540D\u79F0\u6307\u793A = \u6570\u91CF\u503C554.sni;
      \u884C\u5217\u8868555.push(`${\u6570\u91CF\u503C554.name} = ${\u89E3\u780164("dHJvamFu")}, ${\u6570\u91CF\u503C554.server}, ${\u6570\u91CF\u503C554.port}, password=${\u6570\u91CF\u503C554.password}, sni=${\u670D\u52A1\u540D\u79F0\u6307\u793A}, ws=true, ws-path=${\u6570\u91CF\u503C554.path}, ws-headers=Host:${\u6570\u91CF\u503C554.host}, skip-cert-verify=false, tfo=true`);
    }
    if (!\u8282\u70B9\u5217\u8868560.length) {
      \u884C\u5217\u8868555.push("Direct = direct");
    }
    \u884C\u5217\u8868555.push("");
    \u884C\u5217\u8868555.push(\u89E3\u780164("W1Byb3h5IEdyb3VwXQ=="));
    const \u5217\u8868553 = \u540D\u79F0\u5217\u8868557.length ? \u540D\u79F0\u5217\u8868557.join(", ") : "DIRECT";
    \u884C\u5217\u8868555.push(`\u{1F680} \u8282\u70B9\u9009\u62E9 = select, \u{1F3AF} \u5168\u7403\u76F4\u8FDE, ${\u5217\u8868553}`);
    \u884C\u5217\u8868555.push(`\u{1F30D} \u56FD\u5916\u5A92\u4F53 = select, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868557)}`);
    \u884C\u5217\u8868555.push(`\u{1F4FA} \u54D4\u54E9\u54D4\u54E9 = select, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868557, {
      directFirst: true
    })}`);
    \u884C\u5217\u8868555.push(`\u{1F4F9} \u6CB9\u7BA1\u89C6\u9891 = select, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868557, {
      extraGroups: ["\u{1F30D} \u56FD\u5916\u5A92\u4F53"]
    })}`);
    \u884C\u5217\u8868555.push(`\u{1F3AC} \u5948\u98DE\u89C6\u9891 = select, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868557, {
      extraGroups: ["\u{1F30D} \u56FD\u5916\u5A92\u4F53"]
    })}`);
    \u884C\u5217\u8868555.push(`\u{1F4F2} \u7535\u62A5\u4FE1\u606F = select, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868557)}`);
    \u884C\u5217\u8868555.push(`\u{1F310} \u8C37\u6B4C\u670D\u52A1 = select, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868557)}`);
    \u884C\u5217\u8868555.push(`\u{1F916} OpenAI = select, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868557)}`);
    \u884C\u5217\u8868555.push(`\u24C2\uFE0F \u5FAE\u8F6F\u670D\u52A1 = select, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868557, {
      directFirst: true
    })}`);
    \u884C\u5217\u8868555.push(`\u{1F34E} \u82F9\u679C\u670D\u52A1 = select, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868557, {
      directFirst: true
    })}`);
    \u884C\u5217\u8868555.push(`\u{1F3AF} \u5168\u7403\u76F4\u8FDE = select, DIRECT`);
    \u884C\u5217\u8868555.push(`\u{1F6D1} \u5168\u7403\u62E6\u622A = select, REJECT, DIRECT`);
    \u884C\u5217\u8868555.push(`\u{1F41F} \u6F0F\u7F51\u4E4B\u9C7C = select, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868557)}`);
    \u884C\u5217\u8868555.push("");
    \u884C\u5217\u8868555.push("[Rule]");
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("LocalAreaNetwork")},\u{1F3AF} \u5168\u7403\u76F4\u8FDE`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("UnBan")},\u{1F3AF} \u5168\u7403\u76F4\u8FDE`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("BanAD")},\u{1F6D1} \u5168\u7403\u62E6\u622A`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("BanProgramAD")},\u{1F6D1} \u5168\u7403\u62E6\u622A`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("GoogleFCM")},\u{1F310} \u8C37\u6B4C\u670D\u52A1`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("GoogleCN")},\u{1F3AF} \u5168\u7403\u76F4\u8FDE`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("SteamCN")},\u{1F3AF} \u5168\u7403\u76F4\u8FDE`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("Microsoft")},\u24C2\uFE0F \u5FAE\u8F6F\u670D\u52A1`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("Apple")},\u{1F34E} \u82F9\u679C\u670D\u52A1`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("Telegram")},\u{1F4F2} \u7535\u62A5\u4FE1\u606F`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("OpenAi")},\u{1F916} OpenAI`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("Claude")},\u{1F916} OpenAI`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("Copilot")},\u{1F916} OpenAI`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("Netflix")},\u{1F30D} \u56FD\u5916\u5A92\u4F53`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("YouTube")},\u{1F30D} \u56FD\u5916\u5A92\u4F53`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("Disney")},\u{1F30D} \u56FD\u5916\u5A92\u4F53`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("Spotify")},\u{1F30D} \u56FD\u5916\u5A92\u4F53`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("TikTok")},\u{1F30D} \u56FD\u5916\u5A92\u4F53`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("BiliBili")},\u{1F4FA} \u54D4\u54E9\u54D4\u54E9`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219(\u89E3\u780164("UHJveHlNZWRpYQ=="))},\u{1F30D} \u56FD\u5916\u5A92\u4F53`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219(\u89E3\u780164("UHJveHlHRldsaXN0"))},\u{1F680} \u8282\u70B9\u9009\u62E9`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("ChinaDomain")},\u{1F3AF} \u5168\u7403\u76F4\u8FDE`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("ChinaCompanyIp")},\u{1F3AF} \u5168\u7403\u76F4\u8FDE`);
    \u884C\u5217\u8868555.push(`RULE-SET,${\u503C\u89C4\u5219("ChinaIp")},\u{1F3AF} \u5168\u7403\u76F4\u8FDE`);
    \u884C\u5217\u8868555.push("GEOIP,CN,\u{1F3AF} \u5168\u7403\u76F4\u8FDE");
    \u884C\u5217\u8868555.push("FINAL,\u{1F41F} \u6F0F\u7F51\u4E4B\u9C7C,dns-failed");
    return \u884C\u5217\u8868555.join("\n");
  }
  function \u751F\u6210\u503C\u503C552(\u94FE\u63A5\u5217\u8868551) {
    const \u8282\u70B9\u5217\u8868550 = \u94FE\u63A5\u5217\u8868551.map(\u89E3\u6790\u503C\u94FE\u63A5).filter((\u6570\u91CF\u503C549) => \u6570\u91CF\u503C549 && (\u6570\u91CF\u503C549.proto === \u89E3\u780164("dmxlc3M=") || \u6570\u91CF\u503C549.proto === \u89E3\u780164("dHJvamFu")));
    const \u540D\u79F0\u5217\u8868548 = \u8282\u70B9\u5217\u8868550.map((\u6570\u91CF\u503C547) => \u6570\u91CF\u503C547.name);
    const \u884C\u5217\u8868546 = ["[General]", "ip-mode = dual", `dns-server = ${(\u81EA\u5B9A\u4E49\u57DF\u540D\u7CFB\u7EDF || "223.5.5.5").replace(/^https?:\/\//, "").replace(/\/.*$/, "")},119.29.29.29,system`, "doh-server = https://223.5.5.5/dns-query, https://1.12.12.12/dns-query", \u89E3\u780164("YWxsb3ctdWRwLXByb3h5ID0gdHJ1ZQ=="), "allow-wifi-access = false", "sni-sniffing = true", \u89E3\u780164("c2tpcC1wcm94eSA9IDEyNy4wLjAuMSwxOTIuMTY4LjAuMC8xNiwxMC4wLjAuMC84LDE3Mi4xNi4wLjAvMTIsbG9jYWxob3N0LCoubG9jYWwsY2FwdGl2ZS5hcHBsZS5jb20="), "bypass-tun = 10.0.0.0/8,100.64.0.0/10,127.0.0.0/8,169.254.0.0/16,172.16.0.0/12,192.0.0.0/24,192.0.2.0/24,192.88.99.0/24,192.168.0.0/16,198.51.100.0/24,203.0.113.0/24,224.0.0.0/4,255.255.255.255/32", "", \u89E3\u780164("W1Byb3h5XQ==")];
    for (const \u6570\u91CF\u503C545 of \u8282\u70B9\u5217\u8868550) {
      if (\u6570\u91CF\u503C545.proto === \u89E3\u780164("dmxlc3M=")) {
        const \u90E8\u5206\u5217\u8868544 = [`${\u6570\u91CF\u503C545.server}`, `${\u6570\u91CF\u503C545.port}`, `udp=true`, `username=${\u6570\u91CF\u503C545.uuid}`, `transport=ws`, `path=${\u6570\u91CF\u503C545.path}`, `host=${\u6570\u91CF\u503C545.host}`, `over-tls=${\u6570\u91CF\u503C545.tls ? "true" : "false"}`];
        if (\u6570\u91CF\u503C545.tls) {
          \u90E8\u5206\u5217\u8868544.push(`tls-name=${\u6570\u91CF\u503C545.sni}`);
          if (\u6570\u91CF\u503C545.alpn && \u6570\u91CF\u503C545.alpn.length) \u90E8\u5206\u5217\u8868544.push(`alpn=${\u6570\u91CF\u503C545.alpn.join(":")}`);
          \u90E8\u5206\u5217\u8868544.push(`skip-cert-verify=false`);
        }
        \u884C\u5217\u8868546.push(`${\u6570\u91CF\u503C545.name} = ${\u89E3\u780164("dmxlc3M=")},${\u90E8\u5206\u5217\u8868544.join(",")}`);
      } else {
        const \u90E8\u5206\u5217\u8868543 = [`${\u6570\u91CF\u503C545.server}`, `${\u6570\u91CF\u503C545.port}`, `password=${\u6570\u91CF\u503C545.password}`, `transport=ws`, `path=${\u6570\u91CF\u503C545.path}`, `host=${\u6570\u91CF\u503C545.host}`, `over-tls=true`, `tls-name=${\u6570\u91CF\u503C545.sni}`];
        if (\u6570\u91CF\u503C545.alpn && \u6570\u91CF\u503C545.alpn.length) \u90E8\u5206\u5217\u8868543.push(`alpn=${\u6570\u91CF\u503C545.alpn.join(":")}`);
        \u90E8\u5206\u5217\u8868543.push(`skip-cert-verify=false`);
        \u884C\u5217\u8868546.push(`${\u6570\u91CF\u503C545.name} = ${\u89E3\u780164("dHJvamFu")},${\u90E8\u5206\u5217\u8868543.join(",")}`);
      }
    }
    \u884C\u5217\u8868546.push("");
    \u884C\u5217\u8868546.push(\u89E3\u780164("W1Byb3h5IEdyb3VwXQ=="));
    const \u5217\u8868542 = \u540D\u79F0\u5217\u8868548.length ? \u540D\u79F0\u5217\u8868548.join(",") : "DIRECT";
    \u884C\u5217\u8868546.push(`\u{1F680} \u8282\u70B9\u9009\u62E9 = select,\u{1F3AF} \u5168\u7403\u76F4\u8FDE,${\u5217\u8868542}`);
    \u884C\u5217\u8868546.push(`\u{1F30D} \u56FD\u5916\u5A92\u4F53 = select,${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868548, {
      compact: true
    })}`);
    \u884C\u5217\u8868546.push(`\u{1F4FA} \u54D4\u54E9\u54D4\u54E9 = select,${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868548, {
      directFirst: true,
      compact: true
    })}`);
    \u884C\u5217\u8868546.push(`\u{1F4F9} \u6CB9\u7BA1\u89C6\u9891 = select,${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868548, {
      extraGroups: ["\u{1F30D} \u56FD\u5916\u5A92\u4F53"],
      compact: true
    })}`);
    \u884C\u5217\u8868546.push(`\u{1F3AC} \u5948\u98DE\u89C6\u9891 = select,${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868548, {
      extraGroups: ["\u{1F30D} \u56FD\u5916\u5A92\u4F53"],
      compact: true
    })}`);
    \u884C\u5217\u8868546.push(`\u{1F4F2} \u7535\u62A5\u4FE1\u606F = select,${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868548, {
      compact: true
    })}`);
    \u884C\u5217\u8868546.push(`\u{1F310} \u8C37\u6B4C\u670D\u52A1 = select,${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868548, {
      compact: true
    })}`);
    \u884C\u5217\u8868546.push(`\u{1F916} OpenAI = select,${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868548, {
      compact: true
    })}`);
    \u884C\u5217\u8868546.push(`\u24C2\uFE0F \u5FAE\u8F6F\u670D\u52A1 = select,${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868548, {
      directFirst: true,
      compact: true
    })}`);
    \u884C\u5217\u8868546.push(`\u{1F34E} \u82F9\u679C\u670D\u52A1 = select,${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868548, {
      directFirst: true,
      compact: true
    })}`);
    \u884C\u5217\u8868546.push(`\u{1F3AF} \u5168\u7403\u76F4\u8FDE = select,DIRECT`);
    \u884C\u5217\u8868546.push(`\u{1F6D1} \u5168\u7403\u62E6\u622A = select,REJECT,DIRECT`);
    \u884C\u5217\u8868546.push(`\u{1F41F} \u6F0F\u7F51\u4E4B\u9C7C = select,${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868548, {
      compact: true
    })}`);
    \u884C\u5217\u8868546.push("");
    \u884C\u5217\u8868546.push("[Remote Rule]");
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("LocalAreaNetwork")}, policy=\u{1F3AF} \u5168\u7403\u76F4\u8FDE, tag=\u5C40\u57DF\u7F51, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("BanAD")}, policy=\u{1F6D1} \u5168\u7403\u62E6\u622A, tag=\u5E7F\u544A\u62E6\u622A, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("BanProgramAD")}, policy=\u{1F6D1} \u5168\u7403\u62E6\u622A, tag=\u5E94\u7528\u5E7F\u544A, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("GoogleCN")}, policy=\u{1F3AF} \u5168\u7403\u76F4\u8FDE, tag=GoogleCN, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("SteamCN")}, policy=\u{1F3AF} \u5168\u7403\u76F4\u8FDE, tag=SteamCN, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("Microsoft")}, policy=\u24C2\uFE0F \u5FAE\u8F6F\u670D\u52A1, tag=\u5FAE\u8F6F, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("Apple")}, policy=\u{1F34E} \u82F9\u679C\u670D\u52A1, tag=\u82F9\u679C, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("Telegram")}, policy=\u{1F4F2} \u7535\u62A5\u4FE1\u606F, tag=\u7535\u62A5, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("OpenAi")}, policy=\u{1F916} OpenAI, tag=OpenAI, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("Netflix")}, policy=\u{1F30D} \u56FD\u5916\u5A92\u4F53, tag=Netflix, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("YouTube")}, policy=\u{1F30D} \u56FD\u5916\u5A92\u4F53, tag=YouTube, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("Disney")}, policy=\u{1F30D} \u56FD\u5916\u5A92\u4F53, tag=Disney, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("Spotify")}, policy=\u{1F30D} \u56FD\u5916\u5A92\u4F53, tag=Spotify, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("TikTok")}, policy=\u{1F30D} \u56FD\u5916\u5A92\u4F53, tag=TikTok, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("BiliBili")}, policy=\u{1F4FA} \u54D4\u54E9\u54D4\u54E9, tag=\u54D4\u54E9\u54D4\u54E9, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219(\u89E3\u780164("UHJveHlNZWRpYQ=="))}, policy=\u{1F30D} \u56FD\u5916\u5A92\u4F53, tag=${\u89E3\u780164("5Luj55CG5aqS5L2T")}, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219(\u89E3\u780164("UHJveHlHRldsaXN0"))}, policy=\u{1F680} \u8282\u70B9\u9009\u62E9, tag=${\u89E3\u780164("5Luj55CG5YiX6KGo")}, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("ChinaDomain")}, policy=\u{1F3AF} \u5168\u7403\u76F4\u8FDE, tag=\u4E2D\u56FD\u57DF\u540D, enabled=true`);
    \u884C\u5217\u8868546.push(`${\u503C\u89C4\u5219("ChinaIp")}, policy=\u{1F3AF} \u5168\u7403\u76F4\u8FDE, tag=\u4E2D\u56FDIP, enabled=true`);
    \u884C\u5217\u8868546.push("");
    \u884C\u5217\u8868546.push("[Rule]");
    \u884C\u5217\u8868546.push("GEOIP,CN,\u{1F3AF} \u5168\u7403\u76F4\u8FDE");
    \u884C\u5217\u8868546.push("FINAL,\u{1F41F} \u6F0F\u7F51\u4E4B\u9C7C");
    return \u884C\u5217\u8868546.join("\n");
  }
  function \u751F\u6210\u503C\u503C(\u94FE\u63A5\u5217\u8868541) {
    const \u8282\u70B9\u5217\u8868 = \u94FE\u63A5\u5217\u8868541.map(\u89E3\u6790\u503C\u94FE\u63A5).filter((\u6570\u91CF\u503C540) => \u6570\u91CF\u503C540 && (\u6570\u91CF\u503C540.proto === \u89E3\u780164("dmxlc3M=") || \u6570\u91CF\u503C540.proto === \u89E3\u780164("dHJvamFu")));
    const \u540D\u79F0\u5217\u8868 = \u8282\u70B9\u5217\u8868.map((\u6570\u91CF\u503C539) => \u6570\u91CF\u503C539.name);
    const \u5708\u53C9\u57FA\u7840\u914D\u7F6E = \u89E3\u780164("aHR0cHM6Ly9mYXN0bHkuanNkZWxpdnIubmV0L2doL2JsYWNrbWF0cml4Ny9pb3NfcnVsZV9zY3JpcHRAbWFzdGVyL3J1bGUvUXVhbnR1bXVsdFg=");
    const \u884C\u5217\u8868538 = ["[general]", "network_check_url=http://www.gstatic.com/generate_204", "server_check_url=http://www.gstatic.com/generate_204", "profile_img_url=https://fastly.jsdelivr.net/gh/byJoey/cfnew@main/snippets/logo.png", "dns_exclusion_list=*.cmpassport.com, *.jegotrip.com.cn, *.icloud.com, *.icloud.com.cn, *.apple.com, *.weibo.com, *.qq.com", "running_mode_trigger=filter", "", "[dns]", `server=${(\u81EA\u5B9A\u4E49\u57DF\u540D\u7CFB\u7EDF || "223.5.5.5").replace(/^https?:\/\//, "").replace(/\/.*$/, "")}`, "server=119.29.29.29", "server=https://223.5.5.5/dns-query", "server=https://1.12.12.12/dns-query", "", "[server_local]"];
    for (const \u6570\u91CF\u503C537 of \u8282\u70B9\u5217\u8868) {
      if (\u6570\u91CF\u503C537.proto === \u89E3\u780164("dmxlc3M=")) {
        const \u90E8\u5206\u5217\u8868536 = [`${\u6570\u91CF\u503C537.server}:${\u6570\u91CF\u503C537.port}`, `method=none`, `password=${\u6570\u91CF\u503C537.uuid}`, `obfs=${\u6570\u91CF\u503C537.tls ? "wss" : "ws"}`, `obfs-host=${\u6570\u91CF\u503C537.host}`, `obfs-uri=${\u6570\u91CF\u503C537.path}`];
        if (\u6570\u91CF\u503C537.tls) \u90E8\u5206\u5217\u8868536.push(`tls-verification=true`, `tls13=true`);
        \u90E8\u5206\u5217\u8868536.push(`tag=${\u6570\u91CF\u503C537.name}`);
        \u884C\u5217\u8868538.push(`${\u89E3\u780164("dmxlc3M=")}=${\u90E8\u5206\u5217\u8868536.join(", ")}`);
      } else {
        const \u90E8\u5206\u5217\u8868535 = [`${\u6570\u91CF\u503C537.server}:${\u6570\u91CF\u503C537.port}`, `password=${\u6570\u91CF\u503C537.password}`, `over-tls=true`, `tls-host=${\u6570\u91CF\u503C537.sni}`, `obfs=wss`, `obfs-host=${\u6570\u91CF\u503C537.host}`, `obfs-uri=${\u6570\u91CF\u503C537.path}`, `tls-verification=true`, `tag=${\u6570\u91CF\u503C537.name}`];
        \u884C\u5217\u8868538.push(`${\u89E3\u780164("dHJvamFu")}=${\u90E8\u5206\u5217\u8868535.join(", ")}`);
      }
    }
    \u884C\u5217\u8868538.push("");
    \u884C\u5217\u8868538.push("[policy]");
    const \u5217\u8868534 = \u540D\u79F0\u5217\u8868.length ? \u540D\u79F0\u5217\u8868.join(", ") : "direct";
    \u884C\u5217\u8868538.push(`static=\u{1F680} \u8282\u70B9\u9009\u62E9, ${\u5217\u8868534}, direct, img-url=${\u89E3\u780164("aHR0cHM6Ly9mYXN0bHkuanNkZWxpdnIubmV0L2doL0tvb2xzb24vUXVyZUBtYXN0ZXIvSWNvblNldC9Db2xvci9Qcm94eS5wbmc=")}`);
    \u884C\u5217\u8868538.push(`static=\u{1F30D} \u56FD\u5916\u5A92\u4F53, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868)}, img-url=https://fastly.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/ForeignMedia.png`);
    \u884C\u5217\u8868538.push(`static=\u{1F4FA} \u54D4\u54E9\u54D4\u54E9, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868, {
      directFirst: true
    })}, img-url=https://fastly.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/bilibili.png`);
    \u884C\u5217\u8868538.push(`static=\u{1F4F9} \u6CB9\u7BA1\u89C6\u9891, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868, {
      extraGroups: ["\u{1F30D} \u56FD\u5916\u5A92\u4F53"]
    })}, img-url=https://fastly.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/YouTube.png`);
    \u884C\u5217\u8868538.push(`static=\u{1F3AC} \u5948\u98DE\u89C6\u9891, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868, {
      extraGroups: ["\u{1F30D} \u56FD\u5916\u5A92\u4F53"]
    })}, img-url=https://fastly.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Netflix.png`);
    \u884C\u5217\u8868538.push(`static=\u{1F4F2} \u7535\u62A5\u4FE1\u606F, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868)}, img-url=https://fastly.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Telegram.png`);
    \u884C\u5217\u8868538.push(`static=\u{1F310} \u8C37\u6B4C\u670D\u52A1, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868)}, img-url=https://fastly.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Google.png`);
    \u884C\u5217\u8868538.push(`static=\u{1F916} OpenAI, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868)}, img-url=https://fastly.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/ChatGPT.png`);
    \u884C\u5217\u8868538.push(`static=\u24C2\uFE0F \u5FAE\u8F6F\u670D\u52A1, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868, {
      directFirst: true
    })}, img-url=https://fastly.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Microsoft.png`);
    \u884C\u5217\u8868538.push(`static=\u{1F34E} \u82F9\u679C\u670D\u52A1, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868, {
      directFirst: true
    })}, img-url=https://fastly.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Apple.png`);
    \u884C\u5217\u8868538.push(`static=\u{1F3AF} \u5168\u7403\u76F4\u8FDE, direct, img-url=https://fastly.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Direct.png`);
    \u884C\u5217\u8868538.push(`static=\u{1F6D1} \u5168\u7403\u62E6\u622A, reject, direct, img-url=https://fastly.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Advertising.png`);
    \u884C\u5217\u8868538.push(`static=\u{1F41F} \u6F0F\u7F51\u4E4B\u9C7C, ${\u5904\u7406\u503C\u503C\u5217\u8868(\u540D\u79F0\u5217\u8868)}, img-url=https://fastly.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/Final.png`);
    \u884C\u5217\u8868538.push("");
    \u884C\u5217\u8868538.push("[filter_remote]");
    \u884C\u5217\u8868538.push(`${\u5708\u53C9\u57FA\u7840\u914D\u7F6E}/Lan/Lan.list, tag=\u5C40\u57DF\u7F51, force-policy=\u{1F3AF} \u5168\u7403\u76F4\u8FDE, update-interval=86400, opt-parser=false, enabled=true`);
    \u884C\u5217\u8868538.push(`${\u5708\u53C9\u57FA\u7840\u914D\u7F6E}/Advertising/Advertising.list, tag=\u5E7F\u544A\u62E6\u622A, force-policy=\u{1F6D1} \u5168\u7403\u62E6\u622A, update-interval=86400, opt-parser=false, enabled=true`);
    \u884C\u5217\u8868538.push(`${\u5708\u53C9\u57FA\u7840\u914D\u7F6E}/Microsoft/Microsoft.list, tag=\u5FAE\u8F6F, force-policy=\u24C2\uFE0F \u5FAE\u8F6F\u670D\u52A1, update-interval=86400, opt-parser=false, enabled=true`);
    \u884C\u5217\u8868538.push(`${\u5708\u53C9\u57FA\u7840\u914D\u7F6E}/Apple/Apple.list, tag=\u82F9\u679C, force-policy=\u{1F34E} \u82F9\u679C\u670D\u52A1, update-interval=86400, opt-parser=false, enabled=true`);
    \u884C\u5217\u8868538.push(`${\u5708\u53C9\u57FA\u7840\u914D\u7F6E}/Telegram/Telegram.list, tag=\u7535\u62A5, force-policy=\u{1F4F2} \u7535\u62A5\u4FE1\u606F, update-interval=86400, opt-parser=false, enabled=true`);
    \u884C\u5217\u8868538.push(`${\u5708\u53C9\u57FA\u7840\u914D\u7F6E}/Google/Google.list, tag=\u8C37\u6B4C, force-policy=\u{1F310} \u8C37\u6B4C\u670D\u52A1, update-interval=86400, opt-parser=false, enabled=true`);
    \u884C\u5217\u8868538.push(`${\u5708\u53C9\u57FA\u7840\u914D\u7F6E}/OpenAI/OpenAI.list, tag=OpenAI, force-policy=\u{1F916} OpenAI, update-interval=86400, opt-parser=false, enabled=true`);
    \u884C\u5217\u8868538.push(`${\u5708\u53C9\u57FA\u7840\u914D\u7F6E}/Claude/Claude.list, tag=Claude, force-policy=\u{1F916} OpenAI, update-interval=86400, opt-parser=false, enabled=true`);
    \u884C\u5217\u8868538.push(`${\u5708\u53C9\u57FA\u7840\u914D\u7F6E}/YouTube/YouTube.list, tag=YouTube, force-policy=\u{1F30D} \u56FD\u5916\u5A92\u4F53, update-interval=86400, opt-parser=false, enabled=true`);
    \u884C\u5217\u8868538.push(`${\u5708\u53C9\u57FA\u7840\u914D\u7F6E}/Netflix/Netflix.list, tag=Netflix, force-policy=\u{1F30D} \u56FD\u5916\u5A92\u4F53, update-interval=86400, opt-parser=false, enabled=true`);
    \u884C\u5217\u8868538.push(`${\u5708\u53C9\u57FA\u7840\u914D\u7F6E}/Disney/Disney.list, tag=Disney, force-policy=\u{1F30D} \u56FD\u5916\u5A92\u4F53, update-interval=86400, opt-parser=false, enabled=true`);
    \u884C\u5217\u8868538.push(`${\u5708\u53C9\u57FA\u7840\u914D\u7F6E}/Spotify/Spotify.list, tag=Spotify, force-policy=\u{1F30D} \u56FD\u5916\u5A92\u4F53, update-interval=86400, opt-parser=false, enabled=true`);
    \u884C\u5217\u8868538.push(`${\u5708\u53C9\u57FA\u7840\u914D\u7F6E}/TikTok/TikTok.list, tag=TikTok, force-policy=\u{1F30D} \u56FD\u5916\u5A92\u4F53, update-interval=86400, opt-parser=false, enabled=true`);
    \u884C\u5217\u8868538.push(`${\u5708\u53C9\u57FA\u7840\u914D\u7F6E}/BiliBili/BiliBili.list, tag=\u54D4\u54E9\u54D4\u54E9, force-policy=\u{1F4FA} \u54D4\u54E9\u54D4\u54E9, update-interval=86400, opt-parser=false, enabled=true`);
    \u884C\u5217\u8868538.push(`${\u5708\u53C9\u57FA\u7840\u914D\u7F6E}/Global/Global.list, tag=\u5168\u7403\u52A0\u901F, force-policy=\u{1F680} \u8282\u70B9\u9009\u62E9, update-interval=86400, opt-parser=false, enabled=true`);
    \u884C\u5217\u8868538.push(`${\u5708\u53C9\u57FA\u7840\u914D\u7F6E}/ChinaMax/ChinaMax.list, tag=\u4E2D\u56FD\u76F4\u8FDE, force-policy=\u{1F3AF} \u5168\u7403\u76F4\u8FDE, update-interval=86400, opt-parser=false, enabled=true`);
    \u884C\u5217\u8868538.push("");
    \u884C\u5217\u8868538.push("[filter_local]");
    \u884C\u5217\u8868538.push("geoip, cn, \u{1F3AF} \u5168\u7403\u76F4\u8FDE");
    \u884C\u5217\u8868538.push("final, \u{1F41F} \u6F0F\u7F51\u4E4B\u9C7C");
    return \u884C\u5217\u8868538.join("\n");
  }
  const \u5BB6\u5BBD\u8282\u70B9\u6E90 = \u89E3\u780164("aHR0cHM6Ly93d3cudnBuZ2F0ZS5uZXQvYXBpL2lwaG9uZS8=");
  const \u5BB6\u5BBD\u8282\u70B9\u7C7B\u578B = \u89E3\u780164("b3BlbnZwbg==");
  const \u5BB6\u5BBD\u524D\u7F6E\u5B57\u6BB5 = \u89E3\u780164("ZGlhbGVyLXByb3h5");
  const \u5BB6\u5BBD\u673A\u623F\u524D\u7F00 = \u89E3\u780164("cHVibGljLXZwbg==");
  const \u5BB6\u5BBD\u673A\u623F\u7F51\u6BB5 = "219.100.37.";
  const \u5BB6\u5BBD\u7F13\u5B58\u671F\u9650 = 30 * 60 * 1e3;
  let \u5BB6\u5BBD\u7F13\u5B58 = null;
  let \u5BB6\u5BBD\u7F13\u5B58\u65F6\u95F4 = 0;
  const \u5BB6\u5BBD\u6307\u4EE4\u6B63\u5219 = {};
  function \u53D6\u5BB6\u5BBD\u6307\u4EE4(\u914D\u7F6E\u6587\u672C, \u6307\u4EE4\u540D) {
    if (!\u5BB6\u5BBD\u6307\u4EE4\u6B63\u5219[\u6307\u4EE4\u540D]) \u5BB6\u5BBD\u6307\u4EE4\u6B63\u5219[\u6307\u4EE4\u540D] = new RegExp("^[ \\t]*" + \u6307\u4EE4\u540D + "[ \\t]+(.+?)[ \\t]*$", "m");
    const \u547D\u4E2D = \u914D\u7F6E\u6587\u672C.match(\u5BB6\u5BBD\u6307\u4EE4\u6B63\u5219[\u6307\u4EE4\u540D]);
    return \u547D\u4E2D ? \u547D\u4E2D[1].trim() : "";
  }
  function \u53D6\u5BB6\u5BBD\u5185\u8054\u5757(\u914D\u7F6E\u6587\u672C, \u6807\u7B7E) {
    const \u547D\u4E2D = \u914D\u7F6E\u6587\u672C.match(new RegExp("<" + \u6807\u7B7E + ">([\\s\\S]*?)<\\/" + \u6807\u7B7E + ">"));
    return \u547D\u4E2D ? \u547D\u4E2D[1].trim() : "";
  }
  function \u7F29\u8FDB\u8BC1\u4E66\u6587\u672C(\u6587\u672C, \u7A7A\u767D) {
    return \u6587\u672C.split("\n").map((\u884C) => \u884C.trim()).filter((\u884C) => \u884C).map((\u884C) => \u7A7A\u767D + \u884C).join("\n");
  }
  const \u5BB6\u5BBD\u524D\u6BB5\u957F\u5EA6 = 6e3;
  function \u89E3\u5BB6\u5BBD\u914D\u7F6E(\u914D\u7F6E64, \u6574\u6761 = false) {
    const \u5E72\u51C0 = \u914D\u7F6E64.replace(/\s/g, "");
    if (\u6574\u6761 || \u5E72\u51C0.length <= \u5BB6\u5BBD\u524D\u6BB5\u957F\u5EA6) return \u89E3\u780164(\u5E72\u51C0);
    return \u89E3\u780164(\u5E72\u51C0.slice(0, \u5BB6\u5BBD\u524D\u6BB5\u957F\u5EA6));
  }
  function \u89E3\u6790\u5BB6\u5BBD\u6E05\u5355(\u539F\u6587) {
    const \u5019\u9009 = [];
    for (const \u539F\u59CB\u884C of \u539F\u6587.split("\n")) {
      const \u884C = \u539F\u59CB\u884C.trim();
      if (!\u884C || \u884C.charAt(0) === "*" || \u884C.charAt(0) === "#") continue;
      const \u5B57\u6BB5 = \u884C.split(",");
      if (\u5B57\u6BB5.length < 15) continue;
      if ((\u5B57\u6BB5[0] || "").indexOf(\u5BB6\u5BBD\u673A\u623F\u524D\u7F00) === 0) continue;
      if ((\u5B57\u6BB5[1] || "").indexOf(\u5BB6\u5BBD\u673A\u623F\u7F51\u6BB5) === 0) continue;
      const \u914D\u7F6E64 = \u5B57\u6BB5[\u5B57\u6BB5.length - 1];
      if (!\u914D\u7F6E64 || \u914D\u7F6E64.length < 100) continue;
      \u5019\u9009.push({ \u56FD\u5BB6: (\u5B57\u6BB5[6] || "").toUpperCase() || "XX", \u901F\u5EA6: parseInt(\u5B57\u6BB5[4], 10) || 0, \u914D\u7F6E64 });
    }
    \u5019\u9009.sort((\u7532, \u4E59) => \u4E59.\u901F\u5EA6 - \u7532.\u901F\u5EA6);
    const \u8282\u70B9\u5217\u8868 = [];
    let \u8BC1\u4E66 = null;
    for (const \u9879 of \u5019\u9009) {
      let \u914D\u7F6E\u6587\u672C = "";
      try {
        \u914D\u7F6E\u6587\u672C = \u89E3\u5BB6\u5BBD\u914D\u7F6E(\u9879.\u914D\u7F6E64);
        if (!\u53D6\u5BB6\u5BBD\u6307\u4EE4(\u914D\u7F6E\u6587\u672C, "remote")) \u914D\u7F6E\u6587\u672C = \u89E3\u5BB6\u5BBD\u914D\u7F6E(\u9879.\u914D\u7F6E64, true);
      } catch (\u9519\u8BEF) {
        continue;
      }
      if ((\u53D6\u5BB6\u5BBD\u6307\u4EE4(\u914D\u7F6E\u6587\u672C, "proto") || "tcp").toLowerCase() !== "tcp") continue;
      const \u8FDC\u7AEF = \u53D6\u5BB6\u5BBD\u6307\u4EE4(\u914D\u7F6E\u6587\u672C, "remote").split(/\s+/);
      if (!\u8FDC\u7AEF[0]) continue;
      if (!\u8BC1\u4E66) {
        try {
          const \u5168\u6587 = \u89E3\u5BB6\u5BBD\u914D\u7F6E(\u9879.\u914D\u7F6E64, true);
          const \u672C\u6B21\u8BC1\u4E66 = { ca: \u53D6\u5BB6\u5BBD\u5185\u8054\u5757(\u5168\u6587, "ca"), cert: \u53D6\u5BB6\u5BBD\u5185\u8054\u5757(\u5168\u6587, "cert"), key: \u53D6\u5BB6\u5BBD\u5185\u8054\u5757(\u5168\u6587, "key") };
          if (\u672C\u6B21\u8BC1\u4E66.ca && \u672C\u6B21\u8BC1\u4E66.cert && \u672C\u6B21\u8BC1\u4E66.key) \u8BC1\u4E66 = \u672C\u6B21\u8BC1\u4E66;
        } catch (\u9519\u8BEF) {
        }
        if (!\u8BC1\u4E66) continue;
      }
      \u8282\u70B9\u5217\u8868.push({
        \u56FD\u5BB6: \u9879.\u56FD\u5BB6,
        \u5730\u5740: \u8FDC\u7AEF[0],
        \u7AEF\u53E3: parseInt(\u8FDC\u7AEF[1], 10) || 443,
        \u52A0\u5BC6: \u53D6\u5BB6\u5BBD\u6307\u4EE4(\u914D\u7F6E\u6587\u672C, "cipher") || "AES-128-CBC",
        \u6458\u8981: \u53D6\u5BB6\u5BBD\u6307\u4EE4(\u914D\u7F6E\u6587\u672C, "auth") || "SHA1"
      });
    }
    return { \u8282\u70B9\u5217\u8868, \u8BC1\u4E66 };
  }
  async function \u83B7\u53D6\u5BB6\u5BBD\u8282\u70B9() {
    const \u73B0\u5728 = Date.now();
    if (\u5BB6\u5BBD\u7F13\u5B58 && \u73B0\u5728 - \u5BB6\u5BBD\u7F13\u5B58\u65F6\u95F4 < \u5BB6\u5BBD\u7F13\u5B58\u671F\u9650) return \u5BB6\u5BBD\u7F13\u5B58;
    let \u539F\u6587 = "";
    let \u6700\u540E\u9519\u8BEF = null;
    for (const \u6E90 of [\u5BB6\u5BBD\u8282\u70B9\u6E90, \u5BB6\u5BBD\u8282\u70B9\u6E90.replace(/^https:/, "http:")]) {
      try {
        const \u54CD\u5E94 = await fetch(\u6E90, {
          headers: { "User-Agent": "Mozilla/5.0", "Accept": "text/plain" },
          cf: { cacheTtl: 1800, cacheEverything: true }
        });
        if (!\u54CD\u5E94.ok) {
          \u6700\u540E\u9519\u8BEF = new Error("\u8282\u70B9\u6E90\u8FD4\u56DE " + \u54CD\u5E94.status);
          continue;
        }
        \u539F\u6587 = await \u54CD\u5E94.text();
        break;
      } catch (\u9519\u8BEF) {
        \u6700\u540E\u9519\u8BEF = \u9519\u8BEF;
      }
    }
    if (!\u539F\u6587) throw \u6700\u540E\u9519\u8BEF || new Error("\u8282\u70B9\u6E90\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9");
    const \u7ED3\u679C = \u89E3\u6790\u5BB6\u5BBD\u6E05\u5355(\u539F\u6587);
    if (!\u7ED3\u679C.\u8282\u70B9\u5217\u8868.length || !\u7ED3\u679C.\u8BC1\u4E66) throw new Error("\u6CA1\u89E3\u6790\u51FA\u80FD\u7528\u7684\u8282\u70B9");
    \u5BB6\u5BBD\u7F13\u5B58 = \u7ED3\u679C;
    \u5BB6\u5BBD\u7F13\u5B58\u65F6\u95F4 = \u73B0\u5728;
    return \u7ED3\u679C;
  }
  async function \u751F\u6210\u5BB6\u5BBD\u94FE\u5F0F\u503C(\u94FE\u63A5\u5217\u8868, \u5730\u533A = "") {
    const \u524D\u7F6E\u7EC4\u540D = "\u26A1 CF\u524D\u7F6E";
    const \u5BB6\u5BBD\u81EA\u52A8 = "\u{1F3E0} \u5BB6\u5BBD\u81EA\u52A8";
    const \u5BB6\u5BBD\u624B\u9009 = "\u{1F3E0} \u5BB6\u5BBD\u8282\u70B9";
    const \u8282\u70B9\u9009\u62E9 = "\u{1F680} \u8282\u70B9\u9009\u62E9";
    const \u5168\u90E8\u524D\u7F6E = \u94FE\u63A5\u5217\u8868.map(\u89E3\u6790\u503C\u94FE\u63A5).filter((\u9879) => \u9879 && (\u9879.proto === \u89E3\u780164("dmxlc3M=") || \u9879.proto === \u89E3\u780164("dHJvamFu")));
    const \u52A0\u5BC6\u524D\u7F6E = \u5168\u90E8\u524D\u7F6E.filter((\u9879) => \u9879.tls);
    const \u524D\u7F6E\u8282\u70B9 = \u52A0\u5BC6\u524D\u7F6E.length ? \u52A0\u5BC6\u524D\u7F6E : \u5168\u90E8\u524D\u7F6E;
    const \u524D\u7F6E\u540D\u79F0 = \u524D\u7F6E\u8282\u70B9.map((\u9879) => \u9879.name);
    const \u57DF\u540D\u7CFB\u7EDF = \u81EA\u5B9A\u4E49\u57DF\u540D\u7CFB\u7EDF || "https://223.5.5.5/dns-query";
    const { \u8282\u70B9\u5217\u8868: \u5168\u90E8\u5BB6\u5BBD, \u8BC1\u4E66 } = await \u83B7\u53D6\u5BB6\u5BBD\u8282\u70B9();
    const \u5730\u533A\u8FC7\u6EE4 = String(\u5730\u533A || "").trim().toUpperCase();
    const \u8FC7\u6EE4\u540E = \u5730\u533A\u8FC7\u6EE4 ? \u5168\u90E8\u5BB6\u5BBD.filter((\u8282\u70B9) => \u8282\u70B9.\u56FD\u5BB6 === \u5730\u533A\u8FC7\u6EE4) : [];
    const \u8282\u70B9\u5217\u8868 = \u8FC7\u6EE4\u540E.length ? \u8FC7\u6EE4\u540E : \u5168\u90E8\u5BB6\u5BBD;
    const \u56FD\u5BB6\u8BA1\u6570 = {};
    const \u5BB6\u5BBD\u9879 = \u8282\u70B9\u5217\u8868.map((\u8282\u70B9) => {
      \u56FD\u5BB6\u8BA1\u6570[\u8282\u70B9.\u56FD\u5BB6] = (\u56FD\u5BB6\u8BA1\u6570[\u8282\u70B9.\u56FD\u5BB6] || 0) + 1;
      return { ...\u8282\u70B9, \u540D\u79F0: "\u{1F3E0} " + \u8282\u70B9.\u56FD\u5BB6 + "-\u5BB6\u5BBD-" + String(\u56FD\u5BB6\u8BA1\u6570[\u8282\u70B9.\u56FD\u5BB6]).padStart(2, "0") };
    });
    const \u5934\u90E8 = [
      "# cfnew \u5BB6\u5BBD\u8BA2\u9605\uFF1ACF \u8282\u70B9\u5E26\u8DEF\uFF0C\u843D\u5730\u662F\u4F4F\u5B85\u5BBD\u5E26",
      "# \u5185\u6838\u8981 1.19.25 \u4EE5\u4E0A\uFF0C\u8001\u5185\u6838\u4E0D\u8BA4\u8FD9\u7C7B\u8282\u70B9",
      "# \u8282\u70B9\u662F\u7F51\u53CB\u5171\u4EAB\u7684\uFF0C\u6389\u7EBF\u5F88\u6B63\u5E38\uFF0C\u5BB6\u5BBD\u81EA\u52A8\u4F1A\u81EA\u5DF1\u5F80\u4E0B\u6362",
      "mixed-port: 7890",
      "allow-lan: false",
      "mode: rule",
      "log-level: info",
      "ipv6: false",
      "unified-delay: true",
      "tcp-concurrent: true",
      "external-controller: 127.0.0.1:9090",
      "dns:",
      "  enable: true",
      "  ipv6: false",
      "  enhanced-mode: fake-ip",
      "  fake-ip-range: 198.18.0.1/16",
      "  nameserver:",
      "    - " + \u57DF\u540D\u7CFB\u7EDF,
      "    - https://1.1.1.1/dns-query",
      ""
    ];
    const \u8282\u70B9\u6BB5 = ["proxies:"];
    for (const \u9879 of \u524D\u7F6E\u8282\u70B9) \u8282\u70B9\u6BB5.push(\u6784\u5EFA\u503C\u8282\u70B9\u884C(\u9879));
    \u5BB6\u5BBD\u9879.forEach((\u8282\u70B9, \u4E0B\u6807) => {
      const \u884C = [
        '  - name: "' + \u8282\u70B9.\u540D\u79F0 + '"',
        "    type: " + \u5BB6\u5BBD\u8282\u70B9\u7C7B\u578B,
        "    server: " + \u8282\u70B9.\u5730\u5740,
        "    port: " + \u8282\u70B9.\u7AEF\u53E3,
        "    proto: tcp",
        "    username: vpn",
        "    password: vpn",
        "    cipher: " + \u8282\u70B9.\u52A0\u5BC6,
        "    auth: " + \u8282\u70B9.\u6458\u8981,
        "    udp: false",
        "    handshake-timeout: 30",
        "    remote-dns-resolve: true",
        "    dns: [ 8.8.8.8, 1.1.1.1 ]"
      ];
      if (\u524D\u7F6E\u540D\u79F0.length) \u884C.push("    " + \u5BB6\u5BBD\u524D\u7F6E\u5B57\u6BB5 + ': "' + \u524D\u7F6E\u7EC4\u540D + '"');
      if (\u4E0B\u6807 === 0) {
        \u884C.push("    ca: &jkca |-", \u7F29\u8FDB\u8BC1\u4E66\u6587\u672C(\u8BC1\u4E66.ca, "      "));
        \u884C.push("    cert: &jkcert |-", \u7F29\u8FDB\u8BC1\u4E66\u6587\u672C(\u8BC1\u4E66.cert, "      "));
        \u884C.push("    key: &jkkey |-", \u7F29\u8FDB\u8BC1\u4E66\u6587\u672C(\u8BC1\u4E66.key, "      "));
      } else {
        \u884C.push("    ca: *jkca", "    cert: *jkcert", "    key: *jkkey");
      }
      \u8282\u70B9\u6BB5.push(\u884C.join("\n"));
    });
    const \u5217\u51FA = (\u540D\u79F0\u5217\u8868) => \u540D\u79F0\u5217\u8868.map((\u540D\u79F0) => '      - "' + \u540D\u79F0 + '"').join("\n");
    const \u4F18\u5148\u56FD\u5BB6 = \u5730\u533A\u8FC7\u6EE4 && \u8FC7\u6EE4\u540E.length ? \u5730\u533A\u8FC7\u6EE4 : "US";
    const \u4F18\u5148\u6392 = (\u7532, \u4E59) => (\u7532.\u56FD\u5BB6 === \u4F18\u5148\u56FD\u5BB6 ? 0 : 1) - (\u4E59.\u56FD\u5BB6 === \u4F18\u5148\u56FD\u5BB6 ? 0 : 1);
    const \u6309\u901F\u5EA6 = \u5BB6\u5BBD\u9879.slice().sort(\u4F18\u5148\u6392).map((\u9879) => \u9879.\u540D\u79F0);
    const \u6309\u56FD\u5BB6 = \u5BB6\u5BBD\u9879.slice().sort((\u7532, \u4E59) => \u4F18\u5148\u6392(\u7532, \u4E59) || (\u7532.\u56FD\u5BB6 === \u4E59.\u56FD\u5BB6 ? 0 : \u7532.\u56FD\u5BB6 < \u4E59.\u56FD\u5BB6 ? -1 : 1)).map((\u9879) => \u9879.\u540D\u79F0);
    const \u5206\u7EC4\u6BB5 = [\u89E3\u780164("cHJveHktZ3JvdXBzOg==")];
    if (\u524D\u7F6E\u540D\u79F0.length) {
      \u5206\u7EC4\u6BB5.push(
        '  - name: "' + \u524D\u7F6E\u7EC4\u540D + '"',
        "    type: url-test",
        "    url: https://www.gstatic.com/generate_204",
        "    interval: 300",
        "    tolerance: 50",
        "    proxies:",
        \u5217\u51FA(\u524D\u7F6E\u540D\u79F0)
      );
    }
    \u5206\u7EC4\u6BB5.push(
      '  - name: "' + \u5BB6\u5BBD\u81EA\u52A8 + '"',
      "    type: fallback",
      "    url: https://www.gstatic.com/generate_204",
      "    interval: 1800",
      "    lazy: true",
      "    proxies:",
      \u5217\u51FA(\u6309\u901F\u5EA6)
    );
    \u5206\u7EC4\u6BB5.push('  - name: "' + \u5BB6\u5BBD\u624B\u9009 + '"', "    type: select", "    proxies:", \u5217\u51FA(\u6309\u56FD\u5BB6));
    const \u4E3B\u9009\u5217\u8868 = ['      - "' + \u5BB6\u5BBD\u81EA\u52A8 + '"', '      - "' + \u5BB6\u5BBD\u624B\u9009 + '"'];
    if (\u524D\u7F6E\u540D\u79F0.length) \u4E3B\u9009\u5217\u8868.push('      - "' + \u524D\u7F6E\u7EC4\u540D + '"');
    \u4E3B\u9009\u5217\u8868.push("      - DIRECT");
    \u5206\u7EC4\u6BB5.push('  - name: "' + \u8282\u70B9\u9009\u62E9 + '"', "    type: select", "    proxies:", \u4E3B\u9009\u5217\u8868.join("\n"));
    const \u89C4\u5219\u6BB5 = [
      "rules:",
      "  - GEOIP,LAN,DIRECT,no-resolve",
      "  - GEOIP,CN,DIRECT,no-resolve",
      "  - MATCH," + \u8282\u70B9\u9009\u62E9
    ];
    return \u5934\u90E8.concat(\u8282\u70B9\u6BB5, [""], \u5206\u7EC4\u6BB5, [""], \u89C4\u5219\u6BB5, [""]).join("\n");
  }
  async function \u5904\u7406\u8BA2\u9605\u8BF7\u6C42(\u8BF7\u6C42507, \u7528\u6237506, \u7F51\u5740505 = null) {
    if (!\u7F51\u5740505) \u7F51\u5740505 = new URL(\u8BF7\u6C42507.url);
    let \u6700\u7EC8\u94FE\u63A5\u5217\u8868 = [];
    const \u5DE5\u4F5C\u5668\u57DF\u540D504 = \u7F51\u5740505.hostname;
    const \u76EE\u6807503 = \u7F51\u5740505.searchParams.get("target") || "base64";
    const \u5BB6\u5BBD\u76EE\u6807 = ["vg", "jk", \u89E3\u780164("amlha3Vhbg==")].includes(\u76EE\u6807503.toLowerCase());
    if (\u5BB6\u5BBD\u76EE\u6807 && !\u542F\u7528\u5BB6\u5BBD\u94FE\u5F0F) {
      return new Response("\u5BB6\u5BBD\u94FE\u5F0F\u6CA1\u5F00\u3002\u53BB\u914D\u7F6E\u7BA1\u7406\u52FE\u4E0A\u300C\u5F00\u542F\u5BB6\u5BBD\u94FE\u5F0F\u300D\uFF0C\u6216\u8005\u52A0\u73AF\u5883\u53D8\u91CF jk=yes\u3002", {
        status: 403,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
      });
    }
    const \u522B\u540D\u547D\u540D\u5668502 = \u521B\u5EFA\u503C\u8282\u70B9\u547D\u540D\u5668(false);
    let \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E501 = null;
    if (\u542F\u7528\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019) {
      const \u57DF\u540D\u7CFB\u7EDF\u503C500 = \u81EA\u5B9A\u4E49\u57DF\u540D\u7CFB\u7EDF || "https://223.5.5.5/dns-query";
      const \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D499 = \u81EA\u5B9A\u4E49\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D || "cloudflare-ech.com";
      \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E501 = `${\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D499}+${\u57DF\u540D\u7CFB\u7EDF\u503C500}`;
    }
    async function \u6DFB\u52A0\u8282\u70B9\u5217\u8868\u6765\u6E90\u5217\u8868(\u5217\u8868498) {
      if (\u542F\u7528\u660E\u6587) {
        \u6700\u7EC8\u94FE\u63A5\u5217\u8868.push(...\u751F\u6210\u94FE\u63A5\u5217\u8868\u6765\u6E90\u6E90(\u5217\u8868498, \u7528\u6237506, \u5DE5\u4F5C\u5668\u57DF\u540D504, \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E501, false, \u522B\u540D\u547D\u540D\u5668502));
      }
      if (\u542F\u7528\u6728\u9A6C) {
        \u6700\u7EC8\u94FE\u63A5\u5217\u8868.push(...await \u751F\u6210\u6728\u9A6C\u94FE\u63A5\u5217\u8868\u6765\u6E90\u6E90(\u5217\u8868498, \u7528\u6237506, \u5DE5\u4F5C\u5668\u57DF\u540D504, \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E501, false, \u522B\u540D\u547D\u540D\u5668502));
      }
      if (\u542F\u7528\u6269\u5C55\u4F20\u8F93) {
        \u6700\u7EC8\u94FE\u63A5\u5217\u8868.push(...\u751F\u6210\u6269\u5C55\u8D85\u6587\u672C\u94FE\u63A5\u5217\u8868\u6765\u6E90\u6E90(\u5217\u8868498, \u7528\u6237506, \u5DE5\u4F5C\u5668\u57DF\u540D504, \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E501, false, \u522B\u540D\u547D\u540D\u5668502));
      }
    }
    if (\u542F\u7528\u539F\u751F\u5730\u5740) {
      if (\u5F53\u524D\u5DE5\u4F5C\u5668\u5730\u533A === "CUSTOM") {
        const \u539F\u751F\u5217\u8868497 = [{
          ip: \u5DE5\u4F5C\u5668\u57DF\u540D504,
          isp: "\u539F\u751F\u5730\u5740"
        }];
        await \u6DFB\u52A0\u8282\u70B9\u5217\u8868\u6765\u6E90\u5217\u8868(\u539F\u751F\u5217\u8868497);
      } else {
        try {
          const \u539F\u751F\u5217\u8868496 = [{
            ip: \u5DE5\u4F5C\u5668\u57DF\u540D504,
            isp: "\u539F\u751F\u5730\u5740"
          }];
          await \u6DFB\u52A0\u8282\u70B9\u5217\u8868\u6765\u6E90\u5217\u8868(\u539F\u751F\u5217\u8868496);
        } catch (\u9519\u8BEF495) {
          if (!\u5F53\u524D\u5DE5\u4F5C\u5668\u5730\u533A) {
            \u5F53\u524D\u5DE5\u4F5C\u5668\u5730\u533A = "CF";
          }
          const \u503C\u5907\u7528\u5730\u5740494 = await \u83B7\u53D6\u503C\u5907\u7528\u5730\u5740(\u5F53\u524D\u5DE5\u4F5C\u5668\u5730\u533A);
          if (\u503C\u5907\u7528\u5730\u5740494) {
            \u56DE\u9000\u5730\u5740 = \u503C\u5907\u7528\u5730\u5740494.domain + ":" + \u503C\u5907\u7528\u5730\u5740494.port;
            const \u5907\u7528\u5217\u8868493 = [{
              ip: \u503C\u5907\u7528\u5730\u5740494.domain,
              isp: \u89E3\u780164("UHJveHlJUC0=") + \u5F53\u524D\u5DE5\u4F5C\u5668\u5730\u533A
            }];
            await \u6DFB\u52A0\u8282\u70B9\u5217\u8868\u6765\u6E90\u5217\u8868(\u5907\u7528\u5217\u8868493);
          } else {
            const \u539F\u751F\u5217\u8868 = [{
              ip: \u5DE5\u4F5C\u5668\u57DF\u540D504,
              isp: "\u539F\u751F\u5730\u5740"
            }];
            await \u6DFB\u52A0\u8282\u70B9\u5217\u8868\u6765\u6E90\u5217\u8868(\u539F\u751F\u5217\u8868);
          }
        }
      }
    }
    const \u662F\u5426\u6709\u81EA\u5B9A\u4E49\u4F18\u9009 = \u81EA\u5B9A\u4E49\u4F18\u9009\u5730\u5740\u5217\u8868.length > 0 || \u81EA\u5B9A\u4E49\u4F18\u9009\u57DF\u540D\u5217\u8868.length > 0;
    if (\u7981\u7528\u4F18\u9009) {
    } else if (\u662F\u5426\u6709\u81EA\u5B9A\u4E49\u4F18\u9009) {
      if (\u81EA\u5B9A\u4E49\u4F18\u9009\u5730\u5740\u5217\u8868.length > 0 && \u542F\u7528\u4F18\u9009\u5730\u5740) {
        await \u6DFB\u52A0\u8282\u70B9\u5217\u8868\u6765\u6E90\u5217\u8868(\u81EA\u5B9A\u4E49\u4F18\u9009\u5730\u5740\u5217\u8868);
      }
      if (\u81EA\u5B9A\u4E49\u4F18\u9009\u57DF\u540D\u5217\u8868.length > 0 && \u542F\u7528\u4F18\u9009\u57DF\u540D) {
        const \u81EA\u5B9A\u4E49\u57DF\u540D\u5217\u8868 = \u81EA\u5B9A\u4E49\u4F18\u9009\u57DF\u540D\u5217\u8868.map((\u4E01\u503C492) => ({
          ip: \u4E01\u503C492.domain,
          port: \u4E01\u503C492.port,
          isp: \u4E01\u503C492.name || \u4E01\u503C492.domain
        }));
        await \u6DFB\u52A0\u8282\u70B9\u5217\u8868\u6765\u6E90\u5217\u8868(\u81EA\u5B9A\u4E49\u57DF\u540D\u5217\u8868);
      }
    } else {
      const \u4F18\u9009 = parsePreferredSelection(\u4F18\u9009\u5730\u5740\u6E90, preferredLimits);
      const \u9700\u8981IP = \u542F\u7528\u4F18\u9009\u5730\u5740 && (\u4F18\u9009.ip || !\u4F18\u9009.urls);
      const [\u699C\u5355, \u5728\u7EBF\u5217\u8868] = await Promise.all([
        \u9700\u8981IP || \u542F\u7528\u4F18\u9009\u57DF\u540D && \u4F18\u9009.domain ? catalog2() : null,
        \u542F\u7528\u4ED3\u5E93\u4F18\u9009 && \u4F18\u9009.urls ? \u83B7\u53D6\u503C\u89E3\u6790\u65B0\u5730\u5740\u5217\u8868(\u4F18\u9009.urls) : []
      ]);
      if (\u542F\u7528\u4F18\u9009\u57DF\u540D) {
        const \u57DF\u540D\u5217\u8868 = \u4F18\u9009.domain ? \u699C\u5355.domains.slice(0, Number(\u4F18\u9009.domain)).map((ip) => ({ ip, port: 443 })) : \u76F4\u8FDE\u57DF\u540D\u5217\u8868.map((ip) => ({ ip }));
        await \u6DFB\u52A0\u8282\u70B9\u5217\u8868\u6765\u6E90\u5217\u8868(\u57DF\u540D\u5217\u8868);
      }
      if (\u9700\u8981IP) await \u6DFB\u52A0\u8282\u70B9\u5217\u8868\u6765\u6E90\u5217\u8868(selectPreferredIps(\u699C\u5355, \u4F18\u9009.ip, \u952E\u503C\u914D\u7F6E));
      if (\u5728\u7EBF\u5217\u8868.length) {
        if (\u542F\u7528\u660E\u6587) \u6700\u7EC8\u94FE\u63A5\u5217\u8868.push(...\u751F\u6210\u94FE\u63A5\u5217\u8868\u6765\u6E90\u65B0\u5730\u5740\u5217\u8868(\u5728\u7EBF\u5217\u8868, \u7528\u6237506, \u5DE5\u4F5C\u5668\u57DF\u540D504, \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E501, false, \u522B\u540D\u547D\u540D\u5668502));
        if (\u542F\u7528\u6728\u9A6C) \u6700\u7EC8\u94FE\u63A5\u5217\u8868.push(...await \u751F\u6210\u6728\u9A6C\u94FE\u63A5\u5217\u8868\u6765\u6E90\u65B0\u5730\u5740\u5217\u8868(\u5728\u7EBF\u5217\u8868, \u7528\u6237506, \u5DE5\u4F5C\u5668\u57DF\u540D504, \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E501, false, \u522B\u540D\u547D\u540D\u5668502));
        if (\u542F\u7528\u6269\u5C55\u4F20\u8F93) \u6700\u7EC8\u94FE\u63A5\u5217\u8868.push(...\u751F\u6210\u6269\u5C55\u8D85\u6587\u672C\u94FE\u63A5\u5217\u8868\u6765\u6E90\u6E90(\u5728\u7EBF\u5217\u8868, \u7528\u6237506, \u5DE5\u4F5C\u5668\u57DF\u540D504, \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E501, false, \u522B\u540D\u547D\u540D\u5668502));
      }
    }
    \u6700\u7EC8\u94FE\u63A5\u5217\u8868 = uniquePreferredLinks(\u6700\u7EC8\u94FE\u63A5\u5217\u8868);
    if (\u6700\u7EC8\u94FE\u63A5\u5217\u8868.length === 0) {
      const \u9519\u8BEF\u5907\u6CE8 = "\u6240\u6709\u8282\u70B9\u83B7\u53D6\u5931\u8D25";
      const \u534F\u8BAE484 = atob("dmxlc3M=");
      const \u9519\u8BEF\u94FE\u63A5 = `${\u534F\u8BAE484}://00000000-0000-0000-0000-000000000000@127.0.0.1:80?encryption=none&security=none&type=ws&host=error.com&path=%2F#${encodeURIComponent(\u9519\u8BEF\u5907\u6CE8)}`;
      \u6700\u7EC8\u94FE\u63A5\u5217\u8868.push(\u9519\u8BEF\u94FE\u63A5);
    }
    let \u8BA2\u9605\u5185\u5BB9;
    let \u5185\u5BB9\u7C7B\u578B483 = "text/plain; charset=utf-8";
    switch (\u76EE\u6807503.toLowerCase()) {
      case atob("Y2xhc2g="):
      case atob("Y2xhc2hy"):
      case \u89E3\u780164("c3Rhc2g="):
      case "meta":
      case \u89E3\u780164("Y2xhc2htZXRh"):
        \u8BA2\u9605\u5185\u5BB9 = \u751F\u6210\u503C\u503C589(\u6700\u7EC8\u94FE\u63A5\u5217\u8868);
        \u5185\u5BB9\u7C7B\u578B483 = "text/yaml; charset=utf-8";
        break;
      case "vg":
      case "jk":
      case \u89E3\u780164("amlha3Vhbg=="):
        try {
          \u8BA2\u9605\u5185\u5BB9 = await \u751F\u6210\u5BB6\u5BBD\u94FE\u5F0F\u503C(\u6700\u7EC8\u94FE\u63A5\u5217\u8868, \u7F51\u5740505.searchParams.get("region") || "");
        } catch (\u9519\u8BEF) {
          return new Response("\u5BB6\u5BBD\u8282\u70B9\u6682\u65F6\u62C9\u4E0D\u5230\uFF1A" + (\u9519\u8BEF && \u9519\u8BEF.message ? \u9519\u8BEF.message : \u9519\u8BEF) + "\n\u8FC7\u51E0\u5206\u949F\u518D\u66F4\u65B0\uFF0C\u5BA2\u6237\u7AEF\u4F1A\u5148\u7528\u7740\u4E0A\u4E00\u4EFD\u3002", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
          });
        }
        \u5185\u5BB9\u7C7B\u578B483 = "text/yaml; charset=utf-8";
        break;
      case atob("c3VyZ2U="):
      case atob("c3VyZ2Uy"):
      case atob("c3VyZ2Uz"):
      case atob("c3VyZ2U0"):
        \u8BA2\u9605\u5185\u5BB9 = \u751F\u6210\u503C\u503C562(\u6700\u7EC8\u94FE\u63A5\u5217\u8868);
        \u5185\u5BB9\u7C7B\u578B483 = "text/plain; charset=utf-8";
        break;
      case atob("cXVhbnR1bXVsdA=="):
      case atob("cXVhbng="):
      case \u89E3\u780164("cXVhbng="):
        \u8BA2\u9605\u5185\u5BB9 = \u751F\u6210\u503C\u503C(\u6700\u7EC8\u94FE\u63A5\u5217\u8868);
        \u5185\u5BB9\u7C7B\u578B483 = "text/plain; charset=utf-8";
        break;
      case atob("c3M="):
      case atob("c3Ny"):
        \u8BA2\u9605\u5185\u5BB9 = btoa(\u6700\u7EC8\u94FE\u63A5\u5217\u8868.join("\n"));
        break;
      case atob("djJyYXk="):
        \u8BA2\u9605\u5185\u5BB9 = btoa(\u6700\u7EC8\u94FE\u63A5\u5217\u8868.join("\n"));
        break;
      case atob("bG9vbg=="):
        \u8BA2\u9605\u5185\u5BB9 = \u751F\u6210\u503C\u503C552(\u6700\u7EC8\u94FE\u63A5\u5217\u8868);
        \u5185\u5BB9\u7C7B\u578B483 = "text/plain; charset=utf-8";
        break;
      case atob("c2luZ2JveA=="):
      case \u89E3\u780164("c2luZy1ib3g="):
      case \u89E3\u780164("c2luZ2JveA=="):
        \u8BA2\u9605\u5185\u5BB9 = \u751F\u6210\u503C\u503C\u6570\u636E\u5BF9\u8C61(\u6700\u7EC8\u94FE\u63A5\u5217\u8868);
        \u5185\u5BB9\u7C7B\u578B483 = "application/json; charset=utf-8";
        break;
      default:
        \u8BA2\u9605\u5185\u5BB9 = btoa(\u6700\u7EC8\u94FE\u63A5\u5217\u8868.join("\n"));
    }
    const \u54CD\u5E94\u5934\u90E8\u5217\u8868 = {
      "Content-Type": \u5185\u5BB9\u7C7B\u578B483,
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0"
    };
    if (\u5185\u5BB9\u7C7B\u578B483.startsWith("application/json")) \u54CD\u5E94\u5934\u90E8\u5217\u8868.Link = '</rules-license>; rel="license"';
    if (\u542F\u7528\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019) {
      \u54CD\u5E94\u5934\u90E8\u5217\u8868["X-ECH-Status"] = "ENABLED";
      if (\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E501) {
        \u54CD\u5E94\u5934\u90E8\u5217\u8868["X-ECH-Config-Length"] = String(\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E501.length);
      }
    }
    return new Response(\u8BA2\u9605\u5185\u5BB9, {
      headers: \u54CD\u5E94\u5934\u90E8\u5217\u8868
    });
  }
  function \u751F\u6210\u94FE\u63A5\u5217\u8868\u6765\u6E90\u6E90(\u5217\u8868482, \u7528\u6237481, \u5DE5\u4F5C\u5668\u57DF\u540D480, \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E479 = null, \u8DF3\u8FC7\u7F16\u53F7478 = false, \u522B\u540D\u547D\u540D\u5668477 = null) {
    const \u4E91\u5899\u8D85\u6587\u672C\u7AEF\u53E3476 = [80, 8080, 8880, 2052, 2082, 2086, 2095];
    const \u4E91\u5899\u5B89\u5168\u8D85\u6587\u672C\u7AEF\u53E3475 = [443, 2053, 2083, 2087, 2096, 8443];
    const \u9ED8\u8BA4\u5B89\u5168\u8D85\u6587\u672C\u503C474 = [443];
    const \u9ED8\u8BA4\u8D85\u6587\u672C\u503C473 = \u7981\u7528\u975E\u4F20\u8F93\u5C42\u5B89\u5168 ? [] : [80];
    const \u94FE\u63A5\u5217\u8868472 = [];
    const \u7F51\u9875\u5957\u63A5\u5B57\u8DEF\u5F84471 = "/?ed=2048";
    const \u534F\u8BAE470 = atob("dmxlc3M=");
    const \u5236\u4F5C\u8282\u70B9\u540D\u79F0469 = \u522B\u540D\u547D\u540D\u5668477 || \u521B\u5EFA\u503C\u8282\u70B9\u547D\u540D\u5668(\u8DF3\u8FC7\u7F16\u53F7478);
    for (const \u9879\u76EE468 of \u5217\u8868482) {
      const \u5B89\u5168\u5730\u5740467 = \u9879\u76EE468.ip.includes(":") ? `[${\u9879\u76EE468.ip}]` : \u9879\u76EE468.ip;
      let \u503C\u503C\u751F\u6210466 = [];
      if (\u9879\u76EE468.port) {
        const \u7AEF\u53E3465 = \u9879\u76EE468.port;
        if (\u4E91\u5899\u5B89\u5168\u8D85\u6587\u672C\u7AEF\u53E3475.includes(\u7AEF\u53E3465)) {
          \u503C\u503C\u751F\u6210466.push({
            port: \u7AEF\u53E3465,
            tls: true
          });
        } else if (\u4E91\u5899\u8D85\u6587\u672C\u7AEF\u53E3476.includes(\u7AEF\u53E3465)) {
          if (!\u7981\u7528\u975E\u4F20\u8F93\u5C42\u5B89\u5168) {
            \u503C\u503C\u751F\u6210466.push({
              port: \u7AEF\u53E3465,
              tls: false
            });
          }
        } else {
          \u503C\u503C\u751F\u6210466.push({
            port: \u7AEF\u53E3465,
            tls: true
          });
        }
      } else {
        \u9ED8\u8BA4\u5B89\u5168\u8D85\u6587\u672C\u503C474.forEach((\u7AEF\u53E3464) => {
          \u503C\u503C\u751F\u6210466.push({
            port: \u7AEF\u53E3464,
            tls: true
          });
        });
        \u9ED8\u8BA4\u8D85\u6587\u672C\u503C473.forEach((\u7AEF\u53E3463) => {
          \u503C\u503C\u751F\u6210466.push({
            port: \u7AEF\u53E3463,
            tls: false
          });
        });
      }
      for (const {
        port: \u7AEF\u53E3462,
        tls: \u4F20\u8F93\u5C42\u5B89\u5168461
      } of \u503C\u503C\u751F\u6210466) {
        const \u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F0460 = \u5236\u4F5C\u8282\u70B9\u540D\u79F0469(\u9879\u76EE468);
        if (\u4F20\u8F93\u5C42\u5B89\u5168461) {
          const \u7F51\u9875\u5957\u63A5\u5B57\u53C2\u6570459 = new URLSearchParams({
            encryption: "none",
            security: "tls",
            sni: \u5DE5\u4F5C\u5668\u57DF\u540D480,
            // randomized fingerprint may cause TLS compatibility issues with some Xray/uTLS clients.
            // Use chrome as default for better compatibility (chrome is also required when ECH is enabled).
            fp: "chrome",
            type: "ws",
            host: \u5DE5\u4F5C\u5668\u57DF\u540D480,
            path: \u7F51\u9875\u5957\u63A5\u5B57\u8DEF\u5F84471
          });
          \u5904\u7406\u503C\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546\u503C(\u7F51\u9875\u5957\u63A5\u5B57\u53C2\u6570459);
          if (\u542F\u7528\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019) {
            const \u57DF\u540D\u7CFB\u7EDF\u503C458 = \u81EA\u5B9A\u4E49\u57DF\u540D\u7CFB\u7EDF || "https://223.5.5.5/dns-query";
            const \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D457 = \u81EA\u5B9A\u4E49\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D || "cloudflare-ech.com";
            \u7F51\u9875\u5957\u63A5\u5B57\u53C2\u6570459.set("ech", `${\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D457}+${\u57DF\u540D\u7CFB\u7EDF\u503C458}`);
          }
          \u94FE\u63A5\u5217\u8868472.push(`${\u534F\u8BAE470}://${\u7528\u6237481}@${\u5B89\u5168\u5730\u5740467}:${\u7AEF\u53E3462}?${\u7F51\u9875\u5957\u63A5\u5B57\u53C2\u6570459.toString()}#${encodeURIComponent(\u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F0460)}`);
        } else {
          const \u7F51\u9875\u5957\u63A5\u5B57\u53C2\u6570456 = new URLSearchParams({
            encryption: "none",
            security: "none",
            type: "ws",
            host: \u5DE5\u4F5C\u5668\u57DF\u540D480,
            path: \u7F51\u9875\u5957\u63A5\u5B57\u8DEF\u5F84471
          });
          \u94FE\u63A5\u5217\u8868472.push(`${\u534F\u8BAE470}://${\u7528\u6237481}@${\u5B89\u5168\u5730\u5740467}:${\u7AEF\u53E3462}?${\u7F51\u9875\u5957\u63A5\u5B57\u53C2\u6570456.toString()}#${encodeURIComponent(\u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F0460)}`);
        }
      }
    }
    return \u94FE\u63A5\u5217\u8868472;
  }
  async function \u751F\u6210\u6728\u9A6C\u94FE\u63A5\u5217\u8868\u6765\u6E90\u6E90(\u5217\u8868455, \u7528\u6237454, \u5DE5\u4F5C\u5668\u57DF\u540D453, \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E452 = null, \u8DF3\u8FC7\u7F16\u53F7451 = false, \u522B\u540D\u547D\u540D\u5668450 = null) {
    const \u4E91\u5899\u8D85\u6587\u672C\u7AEF\u53E3449 = [80, 8080, 8880, 2052, 2082, 2086, 2095];
    const \u4E91\u5899\u5B89\u5168\u8D85\u6587\u672C\u7AEF\u53E3448 = [443, 2053, 2083, 2087, 2096, 8443];
    const \u9ED8\u8BA4\u5B89\u5168\u8D85\u6587\u672C\u503C = [443];
    const \u9ED8\u8BA4\u8D85\u6587\u672C\u503C = \u7981\u7528\u975E\u4F20\u8F93\u5C42\u5B89\u5168 ? [] : [80];
    const \u94FE\u63A5\u5217\u8868447 = [];
    const \u7F51\u9875\u5957\u63A5\u5B57\u8DEF\u5F84446 = "/?ed=2048";
    const \u5BC6\u7801445 = \u4F20\u8F93\u8DEF\u5F84 || \u7528\u6237454;
    const \u5236\u4F5C\u8282\u70B9\u540D\u79F0444 = \u522B\u540D\u547D\u540D\u5668450 || \u521B\u5EFA\u503C\u8282\u70B9\u547D\u540D\u5668(\u8DF3\u8FC7\u7F16\u53F7451);
    for (const \u9879\u76EE443 of \u5217\u8868455) {
      const \u5B89\u5168\u5730\u5740442 = \u9879\u76EE443.ip.includes(":") ? `[${\u9879\u76EE443.ip}]` : \u9879\u76EE443.ip;
      let \u503C\u503C\u751F\u6210 = [];
      if (\u9879\u76EE443.port) {
        const \u7AEF\u53E3441 = \u9879\u76EE443.port;
        if (\u4E91\u5899\u5B89\u5168\u8D85\u6587\u672C\u7AEF\u53E3448.includes(\u7AEF\u53E3441)) {
          \u503C\u503C\u751F\u6210.push({
            port: \u7AEF\u53E3441,
            tls: true
          });
        } else if (\u4E91\u5899\u8D85\u6587\u672C\u7AEF\u53E3449.includes(\u7AEF\u53E3441)) {
          if (!\u7981\u7528\u975E\u4F20\u8F93\u5C42\u5B89\u5168) {
            \u503C\u503C\u751F\u6210.push({
              port: \u7AEF\u53E3441,
              tls: false
            });
          }
        } else {
          \u503C\u503C\u751F\u6210.push({
            port: \u7AEF\u53E3441,
            tls: true
          });
        }
      } else {
        \u9ED8\u8BA4\u5B89\u5168\u8D85\u6587\u672C\u503C.forEach((\u7AEF\u53E3440) => {
          \u503C\u503C\u751F\u6210.push({
            port: \u7AEF\u53E3440,
            tls: true
          });
        });
        \u9ED8\u8BA4\u8D85\u6587\u672C\u503C.forEach((\u7AEF\u53E3439) => {
          \u503C\u503C\u751F\u6210.push({
            port: \u7AEF\u53E3439,
            tls: false
          });
        });
      }
      for (const {
        port: \u7AEF\u53E3438,
        tls: \u4F20\u8F93\u5C42\u5B89\u5168
      } of \u503C\u503C\u751F\u6210) {
        const \u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F0437 = \u5236\u4F5C\u8282\u70B9\u540D\u79F0444(\u9879\u76EE443);
        if (\u4F20\u8F93\u5C42\u5B89\u5168) {
          const \u7F51\u9875\u5957\u63A5\u5B57\u53C2\u6570436 = new URLSearchParams({
            security: "tls",
            sni: \u5DE5\u4F5C\u5668\u57DF\u540D453,
            fp: "chrome",
            type: "ws",
            host: \u5DE5\u4F5C\u5668\u57DF\u540D453,
            path: \u7F51\u9875\u5957\u63A5\u5B57\u8DEF\u5F84446
          });
          \u5904\u7406\u503C\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546\u503C(\u7F51\u9875\u5957\u63A5\u5B57\u53C2\u6570436);
          if (\u542F\u7528\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019) {
            const \u57DF\u540D\u7CFB\u7EDF\u503C435 = \u81EA\u5B9A\u4E49\u57DF\u540D\u7CFB\u7EDF || "https://223.5.5.5/dns-query";
            const \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D434 = \u81EA\u5B9A\u4E49\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D || "cloudflare-ech.com";
            \u7F51\u9875\u5957\u63A5\u5B57\u53C2\u6570436.set("ech", `${\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D434}+${\u57DF\u540D\u7CFB\u7EDF\u503C435}`);
          }
          \u94FE\u63A5\u5217\u8868447.push(`${atob("dHJvamFuOi8v")}${\u5BC6\u7801445}@${\u5B89\u5168\u5730\u5740442}:${\u7AEF\u53E3438}?${\u7F51\u9875\u5957\u63A5\u5B57\u53C2\u6570436.toString()}#${encodeURIComponent(\u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F0437)}`);
        } else {
          const \u7F51\u9875\u5957\u63A5\u5B57\u53C2\u6570 = new URLSearchParams({
            security: "none",
            type: "ws",
            host: \u5DE5\u4F5C\u5668\u57DF\u540D453,
            path: \u7F51\u9875\u5957\u63A5\u5B57\u8DEF\u5F84446
          });
          \u94FE\u63A5\u5217\u8868447.push(`${atob("dHJvamFuOi8v")}${\u5BC6\u7801445}@${\u5B89\u5168\u5730\u5740442}:${\u7AEF\u53E3438}?${\u7F51\u9875\u5957\u63A5\u5B57\u53C2\u6570.toString()}#${encodeURIComponent(\u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F0437)}`);
        }
      }
    }
    return \u94FE\u63A5\u5217\u8868447;
  }
  function \u89E3\u6790\u4EE3\u7406\u914D\u7F6E(\u5730\u5740249) {
    let \u5269\u4F59\u5730\u5740 = String(\u5730\u5740249 || "").trim();
    let \u4EE3\u7406\u79CD\u7C7B = \u4EE3\u7406\u79CD\u7C7B_\u5957\u63A5\u5B575;
    const \u5C0F\u5199\u5730\u5740 = \u5269\u4F59\u5730\u5740.toLowerCase();
    if (\u5C0F\u5199\u5730\u5740.startsWith(\u524D\u7F00_\u5B89\u5168\u8D85\u6587\u672C)) {
      \u4EE3\u7406\u79CD\u7C7B = \u4EE3\u7406\u79CD\u7C7B_\u5B89\u5168\u96A7\u9053;
      \u5269\u4F59\u5730\u5740 = \u5269\u4F59\u5730\u5740.slice(\u524D\u7F00_\u5B89\u5168\u8D85\u6587\u672C.length);
    } else if (\u5C0F\u5199\u5730\u5740.startsWith(\u524D\u7F00_\u8D85\u6587\u672C)) {
      \u4EE3\u7406\u79CD\u7C7B = \u4EE3\u7406\u79CD\u7C7B_\u96A7\u9053;
      \u5269\u4F59\u5730\u5740 = \u5269\u4F59\u5730\u5740.slice(\u524D\u7F00_\u8D85\u6587\u672C.length);
    } else if (\u5C0F\u5199\u5730\u5740.startsWith(\u524D\u7F00_\u5957\u63A5\u5B575)) {
      \u5269\u4F59\u5730\u5740 = \u5269\u4F59\u5730\u5740.slice(\u524D\u7F00_\u5957\u63A5\u5B575.length);
    } else if (\u5C0F\u5199\u5730\u5740.startsWith(\u524D\u7F00_\u5957\u63A5\u5B57)) {
      \u5269\u4F59\u5730\u5740 = \u5269\u4F59\u5730\u5740.slice(\u524D\u7F00_\u5957\u63A5\u5B57.length);
    }
    const \u8DEF\u5F84\u4F4D\u7F6E = \u5269\u4F59\u5730\u5740.indexOf("/");
    if (\u8DEF\u5F84\u4F4D\u7F6E >= 0) \u5269\u4F59\u5730\u5740 = \u5269\u4F59\u5730\u5740.slice(0, \u8DEF\u5F84\u4F4D\u7F6E);
    if (!\u5269\u4F59\u5730\u5740) throw new Error(\u9519\u8BEF_\u65E0\u6548\u4EE3\u7406\u5730\u5740);
    let [\u672C\u5730\u503C248, \u672C\u5730\u503C247] = \u5269\u4F59\u5730\u5740.split("@").reverse();
    let \u672C\u5730\u503C246, \u5BC6\u7801245, \u4E3B\u673A\u540D244, \u4EE3\u7406\u7AEF\u53E3;
    if (\u672C\u5730\u503C247) {
      const \u672C\u5730\u503C243 = \u672C\u5730\u503C247.split(":");
      if (\u672C\u5730\u503C243.length !== 2) throw new Error(\u9519\u8BEF_\u65E0\u6548\u4EE3\u7406\u5730\u5740);
      [\u672C\u5730\u503C246, \u5BC6\u7801245] = \u672C\u5730\u503C243;
    }
    const \u672C\u5730\u503C242 = \u672C\u5730\u503C248.split(":");
    const \u672B\u6BB5\u503C = \u672C\u5730\u503C242.pop();
    \u4EE3\u7406\u7AEF\u53E3 = Number(\u672B\u6BB5\u503C);
    if (isNaN(\u4EE3\u7406\u7AEF\u53E3)) {
      if (\u4EE3\u7406\u79CD\u7C7B === \u4EE3\u7406\u79CD\u7C7B_\u5957\u63A5\u5B575) throw new Error(\u9519\u8BEF_\u65E0\u6548\u4EE3\u7406\u5730\u5740);
      \u672C\u5730\u503C242.push(\u672B\u6BB5\u503C);
      \u4EE3\u7406\u7AEF\u53E3 = \u4EE3\u7406\u79CD\u7C7B === \u4EE3\u7406\u79CD\u7C7B_\u5B89\u5168\u96A7\u9053 ? 443 : 80;
    }
    \u4E3B\u673A\u540D244 = \u672C\u5730\u503C242.join(":");
    if (!\u4E3B\u673A\u540D244) throw new Error(\u9519\u8BEF_\u65E0\u6548\u4EE3\u7406\u5730\u5740);
    if (\u4E3B\u673A\u540D244.includes(":") && !/^\[.*\]$/.test(\u4E3B\u673A\u540D244)) throw new Error(\u9519\u8BEF_\u65E0\u6548\u4EE3\u7406\u5730\u5740);
    return {
      username: \u672C\u5730\u503C246,
      password: \u5BC6\u7801245,
      hostname: \u4E3B\u673A\u540D244,
      socksPort: \u4EE3\u7406\u7AEF\u53E3,
      kind: \u4EE3\u7406\u79CD\u7C7B
    };
  }
  async function \u5904\u7406\u8BA2\u9605\u503C(\u8BF7\u6C42241, \u7528\u6237240 = null) {
    if (!\u7528\u6237240) \u7528\u6237240 = \u8BA4\u8BC1\u4EE4\u724C;
    const \u7F51\u5740239 = new URL(\u8BF7\u6C42241.url);
    const \u51ED\u636E\u5934\u90E8 = \u8BF7\u6C42241.headers.get("Cookie") || "";
    let \u8BED\u8A00\u6765\u6E90\u51ED\u636E = null;
    if (\u51ED\u636E\u5934\u90E8) {
      const \u672C\u5730\u503C238 = \u51ED\u636E\u5934\u90E8.split(";").map((\u4E19\u503C237) => \u4E19\u503C237.trim());
      for (const \u51ED\u636E of \u672C\u5730\u503C238) {
        if (\u51ED\u636E.startsWith("preferredLanguage=")) {
          \u8BED\u8A00\u6765\u6E90\u51ED\u636E = \u51ED\u636E.split("=")[1];
          break;
        }
      }
    }
    let \u662F\u5426\u503C236 = false;
    if (\u8BED\u8A00\u6765\u6E90\u51ED\u636E === "fa" || \u8BED\u8A00\u6765\u6E90\u51ED\u636E === "fa-IR") {
      \u662F\u5426\u503C236 = true;
    } else if (\u8BED\u8A00\u6765\u6E90\u51ED\u636E === "zh" || \u8BED\u8A00\u6765\u6E90\u51ED\u636E === "zh-CN") {
      \u662F\u5426\u503C236 = false;
    } else {
      const \u63A5\u53D7\u8BED\u8A00 = \u8BF7\u6C42241.headers.get("Accept-Language") || "";
      const \u6D4F\u89C8\u5668\u8BED\u8A00 = \u63A5\u53D7\u8BED\u8A00.split(",")[0].split("-")[0].toLowerCase();
      \u662F\u5426\u503C236 = \u6D4F\u89C8\u5668\u8BED\u8A00 === "fa" || \u63A5\u53D7\u8BED\u8A00.includes("fa-IR") || \u63A5\u53D7\u8BED\u8A00.includes("fa");
    }
    const \u8BED\u8A00\u503C = \u662F\u5426\u503C236 ? "fa-IR" : "zh-CN";
    const \u672C\u5730\u503C235 = {
      zh: {
        title: \u89E3\u780164("6K6i6ZiF5Lit5b+D"),
        subtitle: "\u591A\u5BA2\u6237\u7AEF\u8BA2\u9605\u3001\u667A\u80FD\u4F18\u9009\uFF0C\u4E00\u952E\u751F\u6210\u3002",
        selectClient: "\u9009\u62E9\u5BA2\u6237\u7AEF",
        systemStatus: "\u7CFB\u7EDF\u72B6\u6001",
        configManagement: "\u914D\u7F6E\u7BA1\u7406",
        relatedLinks: "\u76F8\u5173\u94FE\u63A5",
        checking: "\u68C0\u6D4B\u4E2D...",
        workerRegion: "Worker\u5730\u533A: ",
        detectionMethod: "\u68C0\u6D4B\u65B9\u5F0F: ",
        proxyIPStatus: \u89E3\u780164("UHJveHlJUOeKtuaAgTog"),
        currentIP: "\u5F53\u524D\u4F7F\u7528IP: ",
        regionMatch: "\u5730\u533A\u5339\u914D: ",
        selectionLogic: "\u9009\u62E9\u903B\u8F91: ",
        kvStatusChecking: "\u68C0\u6D4BKV\u72B6\u6001\u4E2D...",
        kvEnabled: "KV\u5B58\u50A8\u5DF2\u542F\u7528\uFF0C\u53EF\u4EE5\u4F7F\u7528\u914D\u7F6E\u7BA1\u7406\u529F\u80FD",
        kvDisabled: "KV\u5B58\u50A8\u672A\u542F\u7528\u6216\u672A\u914D\u7F6E",
        specifyRegion: "\u6307\u5B9A\u5730\u533A (wk)",
        autoDetect: \u89E3\u780164("5a6Y5pa555u06L+e"),
        saveRegion: "\u4FDD\u5B58\u5730\u533A\u914D\u7F6E",
        protocolSelection: \u89E3\u780164("5Y2P6K6u6YCJ5oup"),
        enableProtoV: \u89E3\u780164("5ZCv55SoIFZMRVNTIOWNj+iurg=="),
        enableProtoT: \u89E3\u780164("5ZCv55SoIFRyb2phbiDljY/orq4="),
        enableXhttp: \u89E3\u780164("5ZCv55SoIHhodHRwIOWNj+iurg=="),
        altPassword: \u89E3\u780164("VHJvamFuIOWvhueggSAo5Y+v6YCJKQ=="),
        customPath: "\u81EA\u5B9A\u4E49\u8DEF\u5F84 (d)",
        customIP: \u89E3\u780164("6Ieq5a6a5LmJUHJveHlJUCAocCk="),
        preferredIPs: "\u624B\u586B\u4F18\u9009\u5730\u5740",
        preferredIPsURL: "\u81EA\u5B9A\u4E49\u4F18\u9009 URL",
        latencyTest: "\u5EF6\u8FDF\u6D4B\u8BD5",
        latencyTestIP: "\u6D4B\u8BD5IP/\u57DF\u540D",
        latencyTestIPPlaceholder: "\u8F93\u5165IP\u6216\u57DF\u540D\uFF0C\u591A\u4E2A\u7528\u9017\u53F7\u5206\u9694",
        latencyTestPort: "\u7AEF\u53E3",
        startTest: "\u5F00\u59CB\u6D4B\u8BD5",
        stopTest: "\u505C\u6B62\u6D4B\u8BD5",
        testResult: "\u6D4B\u8BD5\u7ED3\u679C:",
        addToYx: "\u6DFB\u52A0\u5230\u4F18\u9009\u5217\u8868",
        addSelectedToYx: "\u6DFB\u52A0\u9009\u4E2D\u9879\u5230\u4F18\u9009\u5217\u8868",
        selectAll: "\u5168\u9009",
        deselectAll: "\u53D6\u6D88\u5168\u9009",
        testingInProgress: "\u6D4B\u8BD5\u4E2D...",
        testComplete: "\u6D4B\u8BD5\u5B8C\u6210",
        latencyMs: "\u5EF6\u8FDF",
        timeout: "\u8D85\u65F6",
        ipSource: "IP\u6765\u6E90",
        manualInput: "\u624B\u52A8\u8F93\u5165",
        cfRandomIP: "CF\u968F\u673AIP",
        urlFetch: "URL\u83B7\u53D6",
        randomCount: "\u751F\u6210\u6570\u91CF",
        fetchURL: "\u83B7\u53D6URL",
        fetchURLPlaceholder: "\u8F93\u5165\u4F18\u9009IP\u7684URL\u5730\u5740",
        generateIP: "\u751F\u6210IP",
        fetchIP: "\u83B7\u53D6IP",
        socks5Config: \u89E3\u780164("5Luj55CG6YWN572uIChzKQ=="),
        customHomepage: "\u81EA\u5B9A\u4E49\u9996\u9875URL (homepage)",
        customHomepagePlaceholder: "\u4F8B\u5982: https://example.com",
        customHomepageHint: "\u8BBE\u7F6E\u81EA\u5B9A\u4E49URL\u4F5C\u4E3A\u9996\u9875\u4F2A\u88C5\u3002\u8BBF\u95EE\u6839\u8DEF\u5F84 / \u65F6\u5C06\u663E\u793A\u8BE5URL\u7684\u5185\u5BB9\u3002\u7559\u7A7A\u5219\u663E\u793A\u9ED8\u8BA4\u7EC8\u7AEF\u9875\u9762\u3002",
        saveConfig: "\u4FDD\u5B58\u914D\u7F6E",
        advancedControl: "\u9AD8\u7EA7\u63A7\u5236",
        subscriptionConverter: \u89E3\u780164("6K6i6ZiF6L2s5o2i5Zyw5Z2A"),
        builtinPreferred: "\u5185\u7F6E\u4F18\u9009\u7C7B\u578B",
        enablePreferredDomain: "\u542F\u7528\u4F18\u9009\u57DF\u540D",
        enablePreferredIP: "\u542F\u7528\u4F18\u9009 IP",
        enableNativeAddress: "\u542F\u7528\u539F\u751F\u5730\u5740",
        enableGitHubPreferred: "\u542F\u7528\u81EA\u5B9A\u4E49\u4F18\u9009",
        jkSection: "\u5BB6\u5BBD\u94FE\u5F0F",
        jkEnable: "\u5F00\u542F\u5BB6\u5BBD\u94FE\u5F0F",
        jkHint: \u89E3\u780164("5byA5LqG5LmL5ZCO5a6i5oi356uv5YiX6KGo5aSa5LiA5Liq44CMQ0xBU0gg5a625a6944CN44CCQ0Yg6IqC54K55bim6Lev77yM5Ye65Y+j5o2i5oiQ5pel5pys44CB6Z+p5Zu9562J5Zyw55qE5a625bqt5a695bim44CC6KaBIENsYXNoIE1ldGEg5YaF5qC4IDEuMTkuMjUg5Lul5LiK5omN6K6k77yMQ2xhc2ggVmVyZ2UgUmV244CBRmxDbGFzaOOAgUNNRkEg6YO96KGM44CC6IqC54K55piv572R5Y+L5YWx5Lqr55qE77yM5pe25LiN5pe25Lya5o6J77yM6K6i6ZiF6YeM5Lya6Ieq5bex5o2i44CC"),
        jkClient: "CLASH \u5BB6\u5BBD",
        allowAPIManagement: "\u5141\u8BB8API\u7BA1\u7406 (ae)",
        regionMatching: "\u5730\u533A\u5339\u914D (rm)",
        downgradeControl: \u89E3\u780164("5Ye656uZ5pa55byPIChxaik="),
        tlsControl: "TLS\u63A7\u5236 (dkby)",
        preferredControl: "\u4F18\u9009\u63A7\u5236 (yxby)",
        saveAdvanced: "\u4FDD\u5B58\u9AD8\u7EA7\u914D\u7F6E",
        loading: "\u52A0\u8F7D\u4E2D...",
        currentConfig: "\u5F53\u524D\u8DEF\u5F84\u914D\u7F6E",
        refreshConfig: "\u5237\u65B0\u914D\u7F6E",
        resetConfig: "\u91CD\u7F6E\u914D\u7F6E",
        subscriptionCopied: \u89E3\u780164("6K6i6ZiF6ZO+5o6l5bey5aSN5Yi2"),
        autoSubscriptionCopied: \u89E3\u780164("6Ieq5Yqo6K+G5Yir6K6i6ZiF6ZO+5o6l5bey5aSN5Yi277yM5a6i5oi356uv6K6/6Zeu5pe25Lya5qC55o2uVXNlci1BZ2VudOiHquWKqOivhuWIq+W5tui/lOWbnuWvueW6lOagvOW8jw=="),
        altPasswordPlaceholder: "\u7559\u7A7A\u5219\u81EA\u52A8\u4F7F\u7528 UUID",
        altPasswordHint: \u89E3\u780164("6K6+572u6Ieq5a6a5LmJIFRyb2phbiDlr4bnoIHjgILnlZnnqbrliJnkvb/nlKggVVVJROOAguWuouaIt+err+S8muiHquWKqOWvueWvhueggei/m+ihjCBTSEEyMjQg5ZOI5biM44CC"),
        protocolHint: \u89E3\u780164("5Y+v5Lul5ZCM5pe25ZCv55So5aSa5Liq5Y2P6K6u44CC6K6i6ZiF5bCG55Sf5oiQ6YCJ5Lit5Y2P6K6u55qE6IqC54K544CCPGJyPuKAoiBWTEVTUyBXUzog5Z+65LqOIFdlYlNvY2tldCDnmoTmoIflh4bljY/orq48YnI+4oCiIFRyb2phbjog5L2/55SoIFNIQTIyNCDlr4bnoIHorqTor4E8YnI+4oCiIHhodHRwOiDln7rkuo4gSFRUUCBQT1NUIOeahOS8quijheWNj+iuru+8iOmcgOimgee7keWumuiHquWumuS5ieWfn+WQjeW5tuW8gOWQryBnUlBD77yJ"),
        enableECH: "\u542F\u7528 ECH (Encrypted Client Hello)",
        enableECHHint: \u89E3\u780164("5ZCv55So5ZCO77yM5q+P5qyh5Yi35paw6K6i6ZiF5pe25Lya6Ieq5Yqo5LuOIERvSCDojrflj5bmnIDmlrDnmoQgRUNIIOmFjee9ruW5tua3u+WKoOWIsOmTvuaOpeS4rQ=="),
        customDNS: "\u81EA\u5B9A\u4E49 DNS \u670D\u52A1\u5668",
        customDNSPlaceholder: "\u4F8B\u5982: https://223.5.5.5/dns-query",
        customDNSHint: "\u7528\u4E8EECH\u914D\u7F6E\u67E5\u8BE2\u7684DNS\u670D\u52A1\u5668\u5730\u5740\uFF08DoH\u683C\u5F0F\uFF09",
        customECHDomain: "\u81EA\u5B9A\u4E49 ECH \u57DF\u540D",
        customECHDomainPlaceholder: "\u4F8B\u5982: cloudflare-ech.com",
        customECHDomainHint: "ECH\u914D\u7F6E\u4E2D\u4F7F\u7528\u7684\u57DF\u540D\uFF0C\u7559\u7A7A\u5219\u4F7F\u7528\u9ED8\u8BA4\u503C",
        alpn: "TLS ALPN",
        alpnDefault: "\u9ED8\u8BA4\uFF08\u7559\u7A7A\uFF0C\u7531\u5BA2\u6237\u7AEF\u534F\u5546\uFF09",
        alpnHint: "\u4EC5\u6DFB\u52A0\u5230 TLS \u8282\u70B9\u94FE\u63A5\u53C2\u6570\uFF1B\u7559\u7A7A\u5219\u4E0D\u5199 alpn\u3002",
        saveProtocol: \u89E3\u780164("5L+d5a2Y5Y2P6K6u6YWN572u"),
        subscriptionConverterPlaceholder: "\u9ED8\u8BA4: https://url.v1.mk/sub",
        subscriptionConverterHint: \u89E3\u780164("6K6i6ZiF6L2s5o2i5bey5YaF6YOo5a6e546w77yM5peg6ZyA5aSW6YOoIEFQSeOAguatpOmhueS7heS9nOWFvOWuueS/neeVme+8jOWPr+eVmeepuuOAgg=="),
        builtinPreferredHint: \u89E3\u780164("5o6n5Yi26K6i6ZiF5Lit5YyF5ZCr5ZOq5Lqb5YaF572u5LyY6YCJ6IqC54K544CC6buY6K6k5YWo6YOo5ZCv55So44CC"),
        apiEnabledDefault: "\u9ED8\u8BA4\uFF08\u5173\u95EDAPI\uFF09",
        apiEnabledYes: "\u5F00\u542FAPI\u7BA1\u7406",
        apiEnabledHint: "\u5B89\u5168\u63D0\u9192\uFF1A\u5F00\u542F\u540E\u5141\u8BB8\u901A\u8FC7API\u52A8\u6001\u6DFB\u52A0\u4F18\u9009IP\u3002\u5EFA\u8BAE\u4EC5\u5728\u9700\u8981\u65F6\u5F00\u542F\u3002",
        regionMatchingDefault: "\u9ED8\u8BA4\uFF08\u542F\u7528\u5730\u533A\u5339\u914D\uFF09",
        regionMatchingNo: "\u5173\u95ED\u5730\u533A\u5339\u914D",
        regionMatchingHint: '\u8BBE\u7F6E\u4E3A"\u5173\u95ED"\u65F6\u4E0D\u8FDB\u884C\u5730\u533A\u667A\u80FD\u5339\u914D',
        downgradeControlDefault: \u89E3\u780164("5LyY5YWI6LWw5Luj55CG77yI6buY6K6k77yJ"),
        downgradeControlNo: \u89E3\u780164("5LyY5YWI55u06L+e77yM5aSx6LSl5YaN6LWw5Luj55CG"),
        downgradeControlOnly: \u89E3\u780164("5Y+q6LWw5Luj55CG77yM5LiN5Zue6JC9"),
        downgradeControlHint: \u89E3\u780164("5rKh5aGr5Luj55CG5pe25LiJ5Liq6YCJ6aG56YO95LiA5qC377yM6YO95piv55u06L+e44CC5Y+q6LWw5Luj55CG5pe26L+e5LiN5LiK5bCx5pat5byA77yM5Ye65Y+jIElQIOS4jeS8mua8jw=="),
        tlsControlDefault: "\u9ED8\u8BA4\uFF08\u4FDD\u7559\u6240\u6709\u8282\u70B9\uFF09",
        tlsControlYes: "\u4EC5TLS\u8282\u70B9",
        tlsControlHint: '\u8BBE\u7F6E\u4E3A"\u4EC5TLS\u8282\u70B9"\u65F6\u53EA\u751F\u6210\u5E26TLS\u7684\u8282\u70B9\uFF0C\u4E0D\u751F\u6210\u975ETLS\u8282\u70B9\uFF08\u598280\u7AEF\u53E3\uFF09',
        preferredControlDefault: "\u9ED8\u8BA4\uFF08\u542F\u7528\u4F18\u9009\uFF09",
        preferredControlYes: "\u5173\u95ED\u4F18\u9009",
        preferredControlHint: '\u8BBE\u7F6E\u4E3A"\u5173\u95ED\u4F18\u9009"\u65F6\u53EA\u4F7F\u7528\u539F\u751F\u5730\u5740\uFF0C\u4E0D\u751F\u6210\u4F18\u9009IP\u548C\u57DF\u540D\u8282\u70B9',
        regionNames: {
          CF: \u89E3\u780164("8J+MkCDlrpjmlrnnm7Tov54="),
          HK: "\u{1F1F0} \u9999\u6E2F",
          US: "\u{1F1F8} \u7F8E\u56FD",
          SG: "\u{1F1EC} \u65B0\u52A0\u5761",
          JP: "\u{1F1F5} \u65E5\u672C",
          KR: "\u{1F1F7} \u97E9\u56FD",
          DE: "\u{1F1EA} \u5FB7\u56FD",
          SE: "\u{1F1EA} \u745E\u5178",
          NL: "\u{1F1F1} \u8377\u5170",
          FI: "\u{1F1EE} \u82AC\u5170",
          GB: "\u{1F1E7} \u82F1\u56FD"
        },
        terminal: "\u7EC8\u7AEF v3.1",
        githubProject: "GitHub \u9879\u76EE",
        \u4F18\u9009\u5DE5\u5177: "\u4F18\u9009\u5DE5\u5177",
        autoDetectClient: "\u81EA\u52A8\u8BC6\u522B",
        selectionLogicText: "\u540C\u5730\u533A \u2192 \u90BB\u8FD1\u5730\u533A \u2192 \u5176\u4ED6\u5730\u533A",
        customIPDisabledHint: \u89E3\u780164("5L2/55So6Ieq5a6a5LmJUHJveHlJUOaXtu+8jOWcsOWMuumAieaLqeW3suemgeeUqA=="),
        customIPMode: \u89E3\u780164("6Ieq5a6a5LmJUHJveHlJUOaooeW8jyAocOWPmOmHj+WQr+eUqCk="),
        customIPModeDesc: "\u81EA\u5B9A\u4E49IP\u6A21\u5F0F (\u5DF2\u7981\u7528\u5730\u533A\u5339\u914D)",
        usingCustomProxyIP: \u89E3\u780164("5L2/55So6Ieq5a6a5LmJUHJveHlJUDog"),
        customIPConfig: " (p\u53D8\u91CF\u914D\u7F6E)",
        customIPModeDisabled: "\u81EA\u5B9A\u4E49IP\u6A21\u5F0F\uFF0C\u5730\u533A\u9009\u62E9\u5DF2\u7981\u7528",
        manualRegion: "\u624B\u52A8\u6307\u5B9A\u5730\u533A",
        manualRegionDesc: " (\u624B\u52A8\u6307\u5B9A)",
        proxyIPAvailable: \u89E3\u780164("MTAvMTAg5Y+v55SoIChQcm94eUlQ5Z+f5ZCN6aKE6K6+5Y+v55SoKQ=="),
        smartSelection: "\u667A\u80FD\u5C31\u8FD1\u9009\u62E9\u4E2D",
        sameRegionIP: "\u540C\u5730\u533AIP\u53EF\u7528 (1\u4E2A)",
        cloudflareDetection: \u89E3\u780164("5a6Y5pa555u06L+e"),
        detectionFailed: "\u68C0\u6D4B\u5931\u8D25",
        apiTestResult: "API\u68C0\u6D4B\u7ED3\u679C: ",
        apiTestTime: "\u68C0\u6D4B\u65F6\u95F4: ",
        apiTestFailed: "API\u68C0\u6D4B\u5931\u8D25: ",
        unknownError: "\u672A\u77E5\u9519\u8BEF",
        apiTestError: "API\u6D4B\u8BD5\u5931\u8D25: ",
        kvNotConfigured: "KV\u5B58\u50A8\u672A\u914D\u7F6E\uFF0C\u65E0\u6CD5\u4F7F\u7528\u914D\u7F6E\u7BA1\u7406\u529F\u80FD\u3002\\n\\n\u8BF7\u5728Cloudflare Workers\u4E2D:\\n1. \u521B\u5EFAKV\u547D\u540D\u7A7A\u95F4\\n2. \u7ED1\u5B9A\u73AF\u5883\u53D8\u91CF C\\n3. \u91CD\u65B0\u90E8\u7F72\u4EE3\u7801",
        kvNotEnabled: "KV\u5B58\u50A8\u672A\u914D\u7F6E",
        kvCheckFailed: "KV\u5B58\u50A8\u68C0\u6D4B\u5931\u8D25: \u54CD\u5E94\u683C\u5F0F\u9519\u8BEF",
        kvCheckFailedStatus: "KV\u5B58\u50A8\u68C0\u6D4B\u5931\u8D25 - \u72B6\u6001\u7801: ",
        kvCheckFailedError: "KV\u5B58\u50A8\u68C0\u6D4B\u5931\u8D25 - \u9519\u8BEF: "
      },
      fa: {
        title: "\u0645\u0631\u06A9\u0632 \u0627\u0634\u062A\u0631\u0627\u06A9",
        subtitle: "\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0686\u0646\u062F \u06A9\u0644\u0627\u06CC\u0646\u062A \u2022 \u0627\u0646\u062A\u062E\u0627\u0628 \u0647\u0648\u0634\u0645\u0646\u062F \u2022 \u062A\u0648\u0644\u06CC\u062F \u06CC\u06A9 \u06A9\u0644\u06CC\u06A9\u06CC",
        selectClient: "\u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0644\u0627\u06CC\u0646\u062A",
        systemStatus: "\u0648\u0636\u0639\u06CC\u062A \u0633\u06CC\u0633\u062A\u0645",
        configManagement: "\u0645\u062F\u06CC\u0631\u06CC\u062A \u062A\u0646\u0638\u06CC\u0645\u0627\u062A",
        relatedLinks: "\u0644\u06CC\u0646\u06A9\u200C\u0647\u0627\u06CC \u0645\u0631\u062A\u0628\u0637",
        checking: "\u062F\u0631 \u062D\u0627\u0644 \u0628\u0631\u0631\u0633\u06CC...",
        workerRegion: "\u0645\u0646\u0637\u0642\u0647 Worker: ",
        detectionMethod: "\u0631\u0648\u0634 \u062A\u0634\u062E\u06CC\u0635: ",
        proxyIPStatus: \u89E3\u780164("2YjYtti524zYqiBQcm94eUlQOiA="),
        currentIP: "IP \u0641\u0639\u0644\u06CC: ",
        regionMatch: "\u062A\u0637\u0628\u06CC\u0642 \u0645\u0646\u0637\u0642\u0647: ",
        selectionLogic: "\u0645\u0646\u0637\u0642 \u0627\u0646\u062A\u062E\u0627\u0628: ",
        kvStatusChecking: "\u062F\u0631 \u062D\u0627\u0644 \u0628\u0631\u0631\u0633\u06CC \u0648\u0636\u0639\u06CC\u062A KV...",
        kvEnabled: "\u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u0641\u0639\u0627\u0644 \u0627\u0633\u062A\u060C \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u06CC\u062F \u0627\u0632 \u0645\u062F\u06CC\u0631\u06CC\u062A \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC\u062F",
        kvDisabled: "\u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u0641\u0639\u0627\u0644 \u0646\u06CC\u0633\u062A \u06CC\u0627 \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0646\u0634\u062F\u0647 \u0627\u0633\u062A",
        specifyRegion: "\u062A\u0639\u06CC\u06CC\u0646 \u0645\u0646\u0637\u0642\u0647 (wk)",
        autoDetect: "\u0627\u062A\u0635\u0627\u0644 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0631\u0633\u0645\u06CC",
        saveRegion: "\u0630\u062E\u06CC\u0631\u0647 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0645\u0646\u0637\u0642\u0647",
        protocolSelection: "\u0627\u0646\u062A\u062E\u0627\u0628 \u067E\u0631\u0648\u062A\u06A9\u0644",
        enableProtoV: \u89E3\u780164("2YHYudin2YTigIzYs9in2LLbjCDZvtix2YjYqtqp2YQgVkxFU1M="),
        enableProtoT: \u89E3\u780164("2YHYudin2YTigIzYs9in2LLbjCDZvtix2YjYqtqp2YQgVHJvamFu"),
        enableXhttp: "\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u067E\u0631\u0648\u062A\u06A9\u0644 xhttp",
        enableECH: "\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC ECH (Encrypted Client Hello)",
        enableECHHint: "\u067E\u0633 \u0627\u0632 \u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC\u060C \u062F\u0631 \u0647\u0631 \u0628\u0627\u0631 \u062A\u0627\u0632\u0647\u200C\u0633\u0627\u0632\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9\u060C \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC ECH \u0628\u0647\u200C\u0631\u0648\u0632 \u0628\u0647\u200C\u0637\u0648\u0631 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0627\u0632 DoH \u062F\u0631\u06CC\u0627\u0641\u062A \u0634\u062F\u0647 \u0648 \u0628\u0647 \u0644\u06CC\u0646\u06A9\u200C\u0647\u0627 \u0627\u0636\u0627\u0641\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F",
        customDNS: "\u0633\u0631\u0648\u0631 DNS \u0633\u0641\u0627\u0631\u0634\u06CC",
        customDNSPlaceholder: "\u0645\u062B\u0627\u0644: https://223.5.5.5/dns-query",
        customDNSHint: "\u0622\u062F\u0631\u0633 \u0633\u0631\u0648\u0631 DNS \u0628\u0631\u0627\u06CC \u062C\u0633\u062A\u062C\u0648\u06CC \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC ECH (\u0641\u0631\u0645\u062A DoH)",
        customECHDomain: "\u062F\u0627\u0645\u0646\u0647 ECH \u0633\u0641\u0627\u0631\u0634\u06CC",
        customECHDomainPlaceholder: "\u0645\u062B\u0627\u0644: cloudflare-ech.com",
        customECHDomainHint: "\u062F\u0627\u0645\u0646\u0647 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0634\u062F\u0647 \u062F\u0631 \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC ECH\u060C \u062E\u0627\u0644\u06CC \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F \u062A\u0627 \u0627\u0632 \u0645\u0642\u062F\u0627\u0631 \u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0634\u0648\u062F",
        altPassword: \u89E3\u780164("2LHZhdiyINi52KjZiNixIFRyb2phbiAo2KfYrtiq24zYp9ix24wp"),
        customPath: "\u0645\u0633\u06CC\u0631 \u0633\u0641\u0627\u0631\u0634\u06CC (d)",
        customIP: \u89E3\u780164("UHJveHlJUCDYs9mB2KfYsdi024wgKHAp"),
        preferredIPs: "\u0644\u06CC\u0633\u062A IP \u062A\u0631\u062C\u06CC\u062D\u06CC (yx)",
        preferredIPsURL: "\u0646\u0634\u0627\u0646\u06CC \u0633\u0641\u0627\u0631\u0634\u06CC \u0641\u0647\u0631\u0633\u062A \u062A\u0631\u062C\u06CC\u062D\u06CC",
        latencyTest: "\u062A\u0633\u062A \u062A\u0627\u062E\u06CC\u0631",
        latencyTestIP: "IP/\u062F\u0627\u0645\u0646\u0647 \u062A\u0633\u062A",
        latencyTestIPPlaceholder: "IP \u06CC\u0627 \u062F\u0627\u0645\u0646\u0647 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F\u060C \u0686\u0646\u062F \u0645\u0648\u0631\u062F \u0628\u0627 \u06A9\u0627\u0645\u0627 \u062C\u062F\u0627 \u0634\u0648\u0646\u062F",
        latencyTestPort: "\u067E\u0648\u0631\u062A",
        startTest: "\u0634\u0631\u0648\u0639 \u062A\u0633\u062A",
        stopTest: "\u062A\u0648\u0642\u0641 \u062A\u0633\u062A",
        testResult: "\u0646\u062A\u06CC\u062C\u0647 \u062A\u0633\u062A:",
        addToYx: "\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0644\u06CC\u0633\u062A \u062A\u0631\u062C\u06CC\u062D\u06CC",
        addSelectedToYx: "\u0627\u0641\u0632\u0648\u062F\u0646 \u0645\u0648\u0627\u0631\u062F \u0627\u0646\u062A\u062E\u0627\u0628 \u0634\u062F\u0647",
        selectAll: "\u0627\u0646\u062A\u062E\u0627\u0628 \u0647\u0645\u0647",
        deselectAll: "\u0644\u063A\u0648 \u0627\u0646\u062A\u062E\u0627\u0628",
        testingInProgress: "\u062F\u0631 \u062D\u0627\u0644 \u062A\u0633\u062A...",
        testComplete: "\u062A\u0633\u062A \u06A9\u0627\u0645\u0644 \u0634\u062F",
        latencyMs: "\u062A\u0627\u062E\u06CC\u0631",
        timeout: "\u0632\u0645\u0627\u0646 \u062A\u0645\u0627\u0645 \u0634\u062F",
        ipSource: "\u0645\u0646\u0628\u0639 IP",
        manualInput: "\u0648\u0631\u0648\u062F\u06CC \u062F\u0633\u062A\u06CC",
        cfRandomIP: "IP \u062A\u0635\u0627\u062F\u0641\u06CC CF",
        urlFetch: "\u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0632 URL",
        randomCount: "\u062A\u0639\u062F\u0627\u062F \u062A\u0648\u0644\u06CC\u062F",
        fetchURL: "URL \u062F\u0631\u06CC\u0627\u0641\u062A",
        fetchURLPlaceholder: "\u0622\u062F\u0631\u0633 URL \u0644\u06CC\u0633\u062A IP \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F",
        generateIP: "\u062A\u0648\u0644\u06CC\u062F IP",
        fetchIP: "\u062F\u0631\u06CC\u0627\u0641\u062A IP",
        socks5Config: \u89E3\u780164("2KrZhti424zZhdin2Kog2b7YsdmI2qnYs9uMIChzKQ=="),
        customHomepage: "URL \u0635\u0641\u062D\u0647 \u0627\u0635\u0644\u06CC \u0633\u0641\u0627\u0631\u0634\u06CC (homepage)",
        customHomepagePlaceholder: "\u0645\u062B\u0627\u0644: https://example.com",
        customHomepageHint: "\u062A\u0646\u0638\u06CC\u0645 URL \u0633\u0641\u0627\u0631\u0634\u06CC \u0628\u0647 \u0639\u0646\u0648\u0627\u0646 \u0627\u0633\u062A\u062A\u0627\u0631 \u0635\u0641\u062D\u0647 \u0627\u0635\u0644\u06CC. \u0647\u0646\u06AF\u0627\u0645 \u062F\u0633\u062A\u0631\u0633\u06CC \u0628\u0647 \u0645\u0633\u06CC\u0631 \u0627\u0635\u0644\u06CC / \u0645\u062D\u062A\u0648\u0627\u06CC \u0627\u06CC\u0646 URL \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F. \u0627\u06AF\u0631 \u062E\u0627\u0644\u06CC \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F \u0635\u0641\u062D\u0647 \u062A\u0631\u0645\u06CC\u0646\u0627\u0644 \u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.",
        saveConfig: "\u0630\u062E\u06CC\u0631\u0647 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A",
        advancedControl: "\u06A9\u0646\u062A\u0631\u0644 \u067E\u06CC\u0634\u0631\u0641\u062A\u0647",
        subscriptionConverter: "\u0622\u062F\u0631\u0633 \u062A\u0628\u062F\u06CC\u0644 \u0627\u0634\u062A\u0631\u0627\u06A9",
        builtinPreferred: "\u0646\u0648\u0639 \u062A\u0631\u062C\u06CC\u062D\u06CC \u062F\u0627\u062E\u0644\u06CC",
        enablePreferredDomain: "\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u062F\u0627\u0645\u0646\u0647 \u062A\u0631\u062C\u06CC\u062D\u06CC",
        enablePreferredIP: "\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC IP \u062A\u0631\u062C\u06CC\u062D\u06CC",
        enableNativeAddress: "\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u0622\u062F\u0631\u0633 \u0627\u0635\u0644\u06CC",
        enableGitHubPreferred: "\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u062A\u0631\u062C\u06CC\u062D \u0633\u0641\u0627\u0631\u0634\u06CC",
        jkSection: "\u0632\u0646\u062C\u06CC\u0631\u0647 \u0627\u06CC\u0646\u062A\u0631\u0646\u062A \u062E\u0627\u0646\u06AF\u06CC",
        jkEnable: "\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u0632\u0646\u062C\u06CC\u0631\u0647 \u0627\u06CC\u0646\u062A\u0631\u0646\u062A \u062E\u0627\u0646\u06AF\u06CC",
        jkHint: \u89E3\u780164("2b7YsyDYp9iyINmB2LnYp9mE4oCM2LPYp9iy24zYjCDar9iy24zZhtmHIMKrQ0xBU0gg2K7Yp9mG2q/bjMK7INio2Ycg2YHZh9ix2LPYqiDaqdmE2KfbjNmG2KrigIzZh9inINin2LbYp9mB2Ycg2YXbjOKAjNi02YjYry4g2q/YsdmH4oCM2YfYp9uMIENGINmF2LPbjNixINix2Kcg2KjYp9iyINmF24zigIzaqdmG2YbYryDZiCDYrtix2YjYrNuMINin2LIg2KfbjNmG2KrYsdmG2Kog2K7Yp9mG2q/bjCDamNin2b7ZhtiMINqp2LHZhyDZiCDaqdi02YjYsdmH2KfbjCDYr9uM2q/YsSDYp9iz2KouINmB2YLYtyDZh9iz2KrZhyBDbGFzaCBNZXRhINmG2LPYrtmHIDEuMTkuMjUg2KjZhyDYqNin2YTYpyDYotmGINix2Kcg2YXbjOKAjNi02YbYp9iz2K/YmyBDbGFzaCBWZXJnZSBSZXbYjCBGbENsYXNoINmIIENNRkEg2qnYp9ixINmF24zigIzaqdmG2YbYry4g2q/YsdmH4oCM2YfYpyDYp9i02KrYsdin2qnbjCDZh9iz2KrZhtivINmIINqv2KfZh9uMINmC2LfYuSDZhduM4oCM2LTZiNmG2K/YjCDYp9i02KrYsdin2qkg2K7ZiNiv2LQg2q/YsdmHINiv24zar9ix24wg2LHYpyDYp9mG2KrYrtin2Kgg2YXbjOKAjNqp2YbYry4="),
        jkClient: "CLASH \u062E\u0627\u0646\u06AF\u06CC",
        allowAPIManagement: "\u0627\u062C\u0627\u0632\u0647 \u0645\u062F\u06CC\u0631\u06CC\u062A API (ae)",
        regionMatching: "\u062A\u0637\u0628\u06CC\u0642 \u0645\u0646\u0637\u0642\u0647 (rm)",
        downgradeControl: \u89E3\u780164("2LHZiNi0INiu2LHZiNisIChxaik="),
        tlsControl: "\u06A9\u0646\u062A\u0631\u0644 TLS (dkby)",
        preferredControl: "\u06A9\u0646\u062A\u0631\u0644 \u062A\u0631\u062C\u06CC\u062D\u06CC (yxby)",
        saveAdvanced: "\u0630\u062E\u06CC\u0631\u0647 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u067E\u06CC\u0634\u0631\u0641\u062A\u0647",
        loading: "\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC...",
        currentConfig: "\u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0645\u0633\u06CC\u0631 \u0641\u0639\u0644\u06CC",
        refreshConfig: "\u062A\u0627\u0632\u0647\u200C\u0633\u0627\u0632\u06CC \u062A\u0646\u0638\u06CC\u0645\u0627\u062A",
        resetConfig: "\u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u062A\u0646\u0638\u06CC\u0645\u0627\u062A",
        subscriptionCopied: "\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u06A9\u067E\u06CC \u0634\u062F",
        autoSubscriptionCopied: "\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u062A\u0634\u062E\u06CC\u0635 \u062E\u0648\u062F\u06A9\u0627\u0631 \u06A9\u067E\u06CC \u0634\u062F\u060C \u06A9\u0644\u0627\u06CC\u0646\u062A \u0647\u0646\u06AF\u0627\u0645 \u062F\u0633\u062A\u0631\u0633\u06CC \u0628\u0631 \u0627\u0633\u0627\u0633 User-Agent \u0628\u0647 \u0637\u0648\u0631 \u062E\u0648\u062F\u06A9\u0627\u0631 \u062A\u0634\u062E\u06CC\u0635 \u062F\u0627\u062F\u0647 \u0648 \u0642\u0627\u0644\u0628 \u0645\u0631\u0628\u0648\u0637\u0647 \u0631\u0627 \u0628\u0631\u0645\u06CC\u200C\u06AF\u0631\u062F\u0627\u0646\u062F",
        altPasswordPlaceholder: "\u062E\u0627\u0644\u06CC \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F \u062A\u0627 \u0627\u0632 UUID \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0634\u0648\u062F",
        altPasswordHint: \u89E3\u780164("2LHZhdiyINi52KjZiNixIFRyb2phbiDYs9mB2KfYsdi024wg2LHYpyDYqtmG2LjbjNmFINqp2YbbjNivLiDYp9qv2LEg2K7Yp9mE24wg2Kjar9iw2KfYsduM2K8g2KfYsiBVVUlEINin2LPYqtmB2KfYr9mHINmF24zigIzYtNmI2K8uINqp2YTYp9uM2YbYqiDYqNmHINi32YjYsSDYrtmI2K/aqdin2LEg2LHZhdiyINi52KjZiNixINix2Kcg2KjYpyBTSEEyMjQg2YfYtCDZhduM4oCM2qnZhtivLg=="),
        protocolHint: \u89E3\u780164("2YXbjOKAjNiq2YjYp9mG24zYryDahtmG2K/bjNmGINm+2LHZiNiq2qnZhCDYsdinINmH2YXYstmF2KfZhiDZgdi52KfZhCDaqdmG24zYry4g2KfYtNiq2LHYp9qpINqv2LHZh+KAjNmH2KfbjCDZvtix2YjYqtqp2YTigIzZh9in24wg2KfZhtiq2K7Yp9ioINi02K/ZhyDYsdinINiq2YjZhNuM2K8g2YXbjOKAjNqp2YbYry48YnI+4oCiIFZMRVNTIFdTOiDZvtix2YjYqtqp2YQg2KfYs9iq2KfZhtiv2KfYsdivINmF2KjYqtmG24wg2KjYsSBXZWJTb2NrZXQ8YnI+4oCiIFRyb2phbjog2KfYrdix2KfYsiDZh9mI24zYqiDYqNinINix2YXYsiDYudio2YjYsSBTSEEyMjQ8YnI+4oCiIHhodHRwOiDZvtix2YjYqtqp2YQg2KfYs9iq2KrYp9ixINmF2KjYqtmG24wg2KjYsSBIVFRQIFBPU1QgKNmG24zYp9iyINio2Ycg2KfYqti12KfZhCDYr9in2YXZhtmHINiz2YHYp9ix2LTbjCDZiCDZgdi52KfZhOKAjNiz2KfYstuMIGdSUEMg2K/Yp9ix2K8p"),
        alpn: "TLS ALPN",
        alpnDefault: "\u067E\u06CC\u0634\u200C\u0641\u0631\u0636 (\u062E\u0627\u0644\u06CC\u060C \u0645\u0630\u0627\u06A9\u0631\u0647 \u062A\u0648\u0633\u0637 \u06A9\u0644\u0627\u06CC\u0646\u062A)",
        alpnHint: "\u0641\u0642\u0637 \u0628\u0647 \u0644\u06CC\u0646\u06A9\u200C\u0647\u0627\u06CC TLS \u0627\u0636\u0627\u0641\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F\u061B \u0627\u06AF\u0631 \u062E\u0627\u0644\u06CC \u0628\u0627\u0634\u062F alpn \u0646\u0648\u0634\u062A\u0647 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F.",
        saveProtocol: "\u0630\u062E\u06CC\u0631\u0647 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u067E\u0631\u0648\u062A\u06A9\u0644",
        subscriptionConverterPlaceholder: "\u067E\u06CC\u0634\u200C\u0641\u0631\u0636: https://url.v1.mk/sub",
        subscriptionConverterHint: "\u062A\u0628\u062F\u06CC\u0644 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0628\u0647 \u0635\u0648\u0631\u062A \u062F\u0627\u062E\u0644\u06CC \u067E\u06CC\u0627\u062F\u0647\u200C\u0633\u0627\u0632\u06CC \u0634\u062F\u0647 \u0627\u0633\u062A \u0648 \u0646\u06CC\u0627\u0632\u06CC \u0628\u0647 API \u062E\u0627\u0631\u062C\u06CC \u0646\u062F\u0627\u0631\u062F. \u0627\u06CC\u0646 \u0641\u06CC\u0644\u062F \u0641\u0642\u0637 \u0628\u0631\u0627\u06CC \u0633\u0627\u0632\u06AF\u0627\u0631\u06CC \u062D\u0641\u0638 \u0634\u062F\u0647 \u0648 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646 \u0622\u0646 \u0631\u0627 \u062E\u0627\u0644\u06CC \u06AF\u0630\u0627\u0634\u062A.",
        builtinPreferredHint: "\u06A9\u0646\u062A\u0631\u0644 \u0627\u06CC\u0646\u06A9\u0647 \u06A9\u062F\u0627\u0645 \u06AF\u0631\u0647\u200C\u0647\u0627\u06CC \u062A\u0631\u062C\u06CC\u062D\u06CC \u062F\u0627\u062E\u0644\u06CC \u062F\u0631 \u0627\u0634\u062A\u0631\u0627\u06A9 \u06AF\u0646\u062C\u0627\u0646\u062F\u0647 \u0634\u0648\u0646\u062F. \u0628\u0647 \u0637\u0648\u0631 \u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u0647\u0645\u0647 \u0641\u0639\u0627\u0644 \u0647\u0633\u062A\u0646\u062F.",
        apiEnabledDefault: "\u067E\u06CC\u0634\u200C\u0641\u0631\u0636 (\u0628\u0633\u062A\u0646 API)",
        apiEnabledYes: "\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u0645\u062F\u06CC\u0631\u06CC\u062A API",
        apiEnabledHint: "\u0647\u0634\u062F\u0627\u0631 \u0627\u0645\u0646\u06CC\u062A\u06CC: \u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u0627\u06CC\u0646 \u06AF\u0632\u06CC\u0646\u0647 \u0627\u062C\u0627\u0632\u0647 \u0645\u06CC\u200C\u062F\u0647\u062F IP \u0647\u0627\u06CC \u062A\u0631\u062C\u06CC\u062D\u06CC \u0627\u0632 \u0637\u0631\u06CC\u0642 API \u0628\u0647 \u0637\u0648\u0631 \u067E\u0648\u06CC\u0627 \u0627\u0636\u0627\u0641\u0647 \u0634\u0648\u0646\u062F. \u062A\u0648\u0635\u06CC\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F \u0641\u0642\u0637 \u062F\u0631 \u0635\u0648\u0631\u062A \u0646\u06CC\u0627\u0632 \u0641\u0639\u0627\u0644 \u06A9\u0646\u06CC\u062F.",
        regionMatchingDefault: "\u067E\u06CC\u0634\u200C\u0641\u0631\u0636 (\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u062A\u0637\u0628\u06CC\u0642 \u0645\u0646\u0637\u0642\u0647)",
        regionMatchingNo: "\u0628\u0633\u062A\u0646 \u062A\u0637\u0628\u06CC\u0642 \u0645\u0646\u0637\u0642\u0647",
        regionMatchingHint: '\u0648\u0642\u062A\u06CC "\u0628\u0633\u062A\u0646" \u062A\u0646\u0638\u06CC\u0645 \u0634\u0648\u062F\u060C \u062A\u0637\u0628\u06CC\u0642 \u0647\u0648\u0634\u0645\u0646\u062F \u0645\u0646\u0637\u0642\u0647 \u0627\u0646\u062C\u0627\u0645 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F',
        downgradeControlDefault: \u89E3\u780164("2KfZiNmE2YjbjNiqINio2Kcg2b7YsdmI2qnYs9uMICjZvtuM2LTigIzZgdix2LYp"),
        downgradeControlNo: \u89E3\u780164("2KfZiNmE2YjbjNiqINio2Kcg2KfYqti12KfZhCDZhdiz2KrZgtuM2YXYjCDYr9ixINi12YjYsdiqINiu2LfYpyDZvtix2Yjaqdiz24w="),
        downgradeControlOnly: \u89E3\u780164("2YHZgti3INm+2LHZiNqp2LPbjNiMINio2K/ZiNmGINio2KfYstqv2LTYqg=="),
        downgradeControlHint: \u89E3\u780164("2Kfar9ixINm+2LHZiNqp2LPbjCDYqtmG2LjbjNmFINmG2LTYr9mHINio2KfYtNivINmH2LEg2LPZhyDar9iy24zZhtmHINuM2qnYs9in2YYg2Ygg2YXYs9iq2YLbjNmFINmH2LPYqtmG2K8uINiv2LEg2K3Yp9mE2Kog2YHZgti3INm+2LHZiNqp2LPbjNiMINin2KrYtdin2YQg2YbYp9mF2YjZgdmCINmC2LfYuSDZhduM4oCM2LTZiNivINmIIElQINiu2LHZiNis24wg2YHYp9i0INmG2YXbjOKAjNi02YjYrw=="),
        tlsControlDefault: "\u067E\u06CC\u0634\u200C\u0641\u0631\u0636 (\u062D\u0641\u0638 \u0647\u0645\u0647 \u06AF\u0631\u0647\u200C\u0647\u0627)",
        tlsControlYes: "\u0641\u0642\u0637 \u06AF\u0631\u0647\u200C\u0647\u0627\u06CC TLS",
        tlsControlHint: '\u0648\u0642\u062A\u06CC "\u0641\u0642\u0637 \u06AF\u0631\u0647\u200C\u0647\u0627\u06CC TLS" \u062A\u0646\u0638\u06CC\u0645 \u0634\u0648\u062F\u060C \u0641\u0642\u0637 \u06AF\u0631\u0647\u200C\u0647\u0627\u06CC \u0628\u0627 TLS \u062A\u0648\u0644\u06CC\u062F \u0645\u06CC\u200C\u0634\u0648\u0646\u062F\u060C \u06AF\u0631\u0647\u200C\u0647\u0627\u06CC \u063A\u06CC\u0631 TLS (\u0645\u0627\u0646\u0646\u062F \u067E\u0648\u0631\u062A 80) \u062A\u0648\u0644\u06CC\u062F \u0646\u0645\u06CC\u200C\u0634\u0648\u0646\u062F',
        preferredControlDefault: "\u067E\u06CC\u0634\u200C\u0641\u0631\u0636 (\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u062A\u0631\u062C\u06CC\u062D)",
        preferredControlYes: "\u0628\u0633\u062A\u0646 \u062A\u0631\u062C\u06CC\u062D",
        preferredControlHint: '\u0648\u0642\u062A\u06CC "\u0628\u0633\u062A\u0646 \u062A\u0631\u062C\u06CC\u062D" \u062A\u0646\u0638\u06CC\u0645 \u0634\u0648\u062F\u060C \u0641\u0642\u0637 \u0627\u0632 \u0622\u062F\u0631\u0633 \u0627\u0635\u0644\u06CC \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F\u060C \u06AF\u0631\u0647\u200C\u0647\u0627\u06CC IP \u0648 \u062F\u0627\u0645\u0646\u0647 \u062A\u0631\u062C\u06CC\u062D\u06CC \u062A\u0648\u0644\u06CC\u062F \u0646\u0645\u06CC\u200C\u0634\u0648\u0646\u062F',
        regionNames: {
          CF: "\u0645\u0633\u062A\u0642\u06CC\u0645 \u0631\u0633\u0645\u06CC",
          HK: "\u{1F1F0} \u0647\u0646\u06AF \u06A9\u0646\u06AF",
          US: "\u{1F1F8} \u0622\u0645\u0631\u06CC\u06A9\u0627",
          SG: "\u{1F1EC} \u0633\u0646\u06AF\u0627\u067E\u0648\u0631",
          JP: "\u{1F1F5} \u0698\u0627\u067E\u0646",
          KR: "\u{1F1F7} \u06A9\u0631\u0647 \u062C\u0646\u0648\u0628\u06CC",
          DE: "\u{1F1EA} \u0622\u0644\u0645\u0627\u0646",
          SE: "\u{1F1EA} \u0633\u0648\u0626\u062F",
          NL: "\u{1F1F1} \u0647\u0644\u0646\u062F",
          FI: "\u{1F1EE} \u0641\u0646\u0644\u0627\u0646\u062F",
          GB: "\u{1F1E7} \u0628\u0631\u06CC\u062A\u0627\u0646\u06CC\u0627"
        },
        terminal: "\u062A\u0631\u0645\u06CC\u0646\u0627\u0644 v3.1",
        githubProject: "\u067E\u0631\u0648\u0698\u0647 GitHub",
        \u4F18\u9009\u5DE5\u5177: "\u0627\u0628\u0632\u0627\u0631 \u062A\u0631\u062C\u06CC\u062D IP",
        autoDetectClient: "\u062A\u0634\u062E\u06CC\u0635 \u062E\u0648\u062F\u06A9\u0627\u0631",
        selectionLogicText: "\u0647\u0645\u200C\u0645\u0646\u0637\u0642\u0647 \u2192 \u0645\u0646\u0637\u0642\u0647 \u0645\u062C\u0627\u0648\u0631 \u2192 \u0633\u0627\u06CC\u0631 \u0645\u0646\u0627\u0637\u0642",
        customIPDisabledHint: \u89E3\u780164("2YfZhtqv2KfZhSDYp9iz2KrZgdin2K/ZhyDYp9iyIFByb3h5SVAg2LPZgdin2LHYtNuM2Iwg2KfZhtiq2K7Yp9ioINmF2YbYt9mC2Ycg2LrbjNix2YHYudin2YQg2KfYs9iq"),
        customIPMode: \u89E3\u780164("2K3Yp9mE2KogUHJveHlJUCDYs9mB2KfYsdi024wgKNmF2KrYutuM2LEgcCDZgdi52KfZhCDYp9iz2Kop"),
        customIPModeDesc: "\u062D\u0627\u0644\u062A IP \u0633\u0641\u0627\u0631\u0634\u06CC (\u062A\u0637\u0628\u06CC\u0642 \u0645\u0646\u0637\u0642\u0647 \u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u0627\u0633\u062A)",
        usingCustomProxyIP: \u89E3\u780164("2KfYs9iq2YHYp9iv2Ycg2KfYsiBQcm94eUlQINiz2YHYp9ix2LTbjDog"),
        customIPConfig: " (\u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0645\u062A\u063A\u06CC\u0631 p)",
        customIPModeDisabled: "\u062D\u0627\u0644\u062A IP \u0633\u0641\u0627\u0631\u0634\u06CC\u060C \u0627\u0646\u062A\u062E\u0627\u0628 \u0645\u0646\u0637\u0642\u0647 \u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u0627\u0633\u062A",
        manualRegion: "\u062A\u0639\u06CC\u06CC\u0646 \u0645\u0646\u0637\u0642\u0647 \u062F\u0633\u062A\u06CC",
        manualRegionDesc: " (\u062A\u0639\u06CC\u06CC\u0646 \u062F\u0633\u062A\u06CC)",
        proxyIPAvailable: \u89E3\u780164("MTAvMTAg2K/YsSDYr9iz2KrYsdizICjYr9in2YXZhtmHINm+24zYtOKAjNmB2LHYtiBQcm94eUlQINiv2LEg2K/Ys9iq2LHYsyDYp9iz2Kop"),
        smartSelection: "\u0627\u0646\u062A\u062E\u0627\u0628 \u0647\u0648\u0634\u0645\u0646\u062F \u0646\u0632\u062F\u06CC\u06A9 \u062F\u0631 \u062D\u0627\u0644 \u0627\u0646\u062C\u0627\u0645 \u0627\u0633\u062A",
        sameRegionIP: "IP \u0647\u0645\u200C\u0645\u0646\u0637\u0642\u0647 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0627\u0633\u062A (1)",
        cloudflareDetection: "\u0627\u062A\u0635\u0627\u0644 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0631\u0633\u0645\u06CC",
        detectionFailed: "\u062A\u0634\u062E\u06CC\u0635 \u0646\u0627\u0645\u0648\u0641\u0642",
        apiTestResult: "\u0646\u062A\u06CC\u062C\u0647 \u062A\u0634\u062E\u06CC\u0635 API: ",
        apiTestTime: "\u0632\u0645\u0627\u0646 \u062A\u0634\u062E\u06CC\u0635: ",
        apiTestFailed: "\u062A\u0634\u062E\u06CC\u0635 API \u0646\u0627\u0645\u0648\u0641\u0642: ",
        unknownError: "\u062E\u0637\u0627\u06CC \u0646\u0627\u0634\u0646\u0627\u062E\u062A\u0647",
        apiTestError: "\u062A\u0633\u062A API \u0646\u0627\u0645\u0648\u0641\u0642: ",
        kvNotConfigured: "\u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0646\u0634\u062F\u0647 \u0627\u0633\u062A\u060C \u0646\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u06CC\u062F \u0627\u0632 \u0639\u0645\u0644\u06A9\u0631\u062F \u0645\u062F\u06CC\u0631\u06CC\u062A \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC\u062F.\\n\\n\u0644\u0637\u0641\u0627 \u062F\u0631 Cloudflare Workers:\\n1. \u0641\u0636\u0627\u06CC \u0646\u0627\u0645 KV \u0627\u06CC\u062C\u0627\u062F \u06A9\u0646\u06CC\u062F\\n2. \u0645\u062A\u063A\u06CC\u0631 \u0645\u062D\u06CC\u0637\u06CC C \u0631\u0627 \u067E\u06CC\u0648\u0646\u062F \u062F\u0647\u06CC\u062F\\n3. \u06A9\u062F \u0631\u0627 \u062F\u0648\u0628\u0627\u0631\u0647 \u0645\u0633\u062A\u0642\u0631 \u06A9\u0646\u06CC\u062F",
        kvNotEnabled: "\u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0646\u0634\u062F\u0647 \u0627\u0633\u062A",
        kvCheckFailed: "\u0628\u0631\u0631\u0633\u06CC \u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u0646\u0627\u0645\u0648\u0641\u0642: \u062E\u0637\u0627\u06CC \u0641\u0631\u0645\u062A \u067E\u0627\u0633\u062E",
        kvCheckFailedStatus: "\u0628\u0631\u0631\u0633\u06CC \u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u0646\u0627\u0645\u0648\u0641\u0642 - \u06A9\u062F \u0648\u0636\u0639\u06CC\u062A: ",
        kvCheckFailedError: "\u0628\u0631\u0631\u0633\u06CC \u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u0646\u0627\u0645\u0648\u0641\u0642 - \u062E\u0637\u0627: "
      }
    };
    const \u7FFB\u8BD1\u503C = \u672C\u5730\u503C235[\u662F\u5426\u503C236 ? "fa" : "zh"];
    const \u503C\u9875\u9762 = `<!DOCTYPE html>
    <html lang="${\u8BED\u8A00\u503C}" dir="${\u662F\u5426\u503C236 ? "rtl" : "ltr"}">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${\u7FFB\u8BD1\u503C.title}</title>
            <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%20width%3D%2264%22%20height%3D%2264%22%3E%3Crect%20x%3D%22.75%22%20y%3D%22.75%22%20width%3D%2262.5%22%20height%3D%2262.5%22%20rx%3D%2214.5%22%20fill%3D%22%231d1d1f%22%20stroke%3D%22%233a3a3c%22%20stroke-width%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M15%2022l11%2010-11%2010%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M33%2016.5v31%22%20stroke%3D%22%232997ff%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M40%2022l11%2010-11%2010%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E">

    </head>
    <body class="cp-console">
        <header class="cp-header">
            <div class="cp-header-row">
                <a class="cp-brand" href="#top"><svg class="cp-mark" viewBox="0 0 64 64" width="24" height="24" aria-hidden="true"><rect x=".75" y=".75" width="62.5" height="62.5" rx="14.5" fill="#1d1d1f" stroke="#3a3a3c" stroke-width="1.5"/><path d="M15 22l11 10-11 10" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M33 16.5v31" stroke="#2997ff" stroke-width="6" stroke-linecap="round"/><path d="M40 22l11 10-11 10" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>CFnew</span></a>
                <span class="cp-slash" aria-hidden="true">/</span>
                <span id="cpWorkerHost" class="cp-host" title="Worker"></span>
                <div class="cp-header-meta">
                    <label class="cp-lang"><span class="cp-visually-hidden">Language</span><select id="languageSelector" onchange="\u5207\u6362\u8BED\u8A00(this.value)">
                    <option value="zh" ${!\u662F\u5426\u503C236 ? "selected" : ""}>\u4E2D\u6587</option>
                    <option value="fa" ${\u662F\u5426\u503C236 ? "selected" : ""}>\u0641\u0627\u0631\u0633\u06CC</option>
                </select></label>
                    <div class="cp-theme" role="group" aria-label="${\u662F\u5426\u503C236 ? "\u067E\u0648\u0633\u062A\u0647" : "\u5916\u89C2"}"><button type="button" data-theme-set="system" aria-label="${\u662F\u5426\u503C236 ? "\u0633\u06CC\u0633\u062A\u0645" : "\u8DDF\u968F\u7CFB\u7EDF"}"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1.5" y="2.5" width="13" height="9" rx="1.5"/><path d="M5.5 14h5M8 11.5V14"/></svg></button><button type="button" data-theme-set="light" aria-label="${\u662F\u5426\u503C236 ? "\u0631\u0648\u0634\u0646" : "\u6D45\u8272"}"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><circle cx="8" cy="8" r="3"/><path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1 1M12 12l1 1M3 13l1-1M12 4l1-1"/></svg></button><button type="button" data-theme-set="dark" aria-label="${\u662F\u5426\u503C236 ? "\u062A\u0627\u0631\u06CC\u06A9" : "\u6DF1\u8272"}"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7z"/></svg></button></div>
                </div>
            </div>
        </header>
        <nav class="cp-tabs" aria-label="${\u662F\u5426\u503C236 ? "\u0628\u062E\u0634\u200C\u0647\u0627" : "\u9875\u9762\u76EE\u5F55"}">
            <div class="cp-tabs-inner">
                <a href="#secClients">${\u662F\u5426\u503C236 ? "\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9" : "\u8BA2\u9605\u94FE\u63A5"}</a>
                <a href="#secStatus">${\u662F\u5426\u503C236 ? "\u0648\u0636\u0639\u06CC\u062A" : "\u8FD0\u884C\u72B6\u6001"}</a>
                <a href="#configCard">${\u662F\u5426\u503C236 ? "\u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC" : "\u57FA\u7840\u914D\u7F6E"}</a>
                <a href="#secPreferred">${\u662F\u5426\u503C236 ? "IP \u062A\u0631\u062C\u06CC\u062D\u06CC" : "\u4F18\u9009\u5730\u5740"}</a>
                <a href="#secAdvanced">${\u662F\u5426\u503C236 ? "\u067E\u06CC\u0634\u0631\u0641\u062A\u0647" : "\u9AD8\u7EA7\u63A7\u5236"}</a>
            </div>
        </nav>
        <div class="cp-shell" id="top">
        <main class="cp-main">
            <div class="header">
                    <h1 class="title">${\u7FFB\u8BD1\u503C.title}</h1>
                    <p class="subtitle">${\u7FFB\u8BD1\u503C.subtitle}</p>
            </div>
            <div class="card" id="secClients">
                    <h2 class="card-title">${\u7FFB\u8BD1\u503C.selectClient}</h2>
                    <p class="card-desc">${\u662F\u5426\u503C236 ? "" : "\u9009\u597D\u5BA2\u6237\u7AEF\uFF0C\u8BA2\u9605\u5730\u5740\u4F1A\u81EA\u52A8\u590D\u5236\u5230\u526A\u8D34\u677F\u3002"}</p>
                <div class="client-grid">
                    <button class="client-btn" onclick="\u751F\u6210\u5BA2\u6237\u7AEF\u94FE\u63A5(atob('Y2xhc2g='), 'CLASH')">CLASH</button>
                    <button class="client-btn" onclick="\u751F\u6210\u5BA2\u6237\u7AEF\u94FE\u63A5(atob('Y2xhc2g='), 'STASH')">STASH</button>
                    <button class="client-btn" onclick="\u751F\u6210\u5BA2\u6237\u7AEF\u94FE\u63A5(atob('c3VyZ2U='), 'SURGE')">SURGE</button>
                    <button class="client-btn" onclick="\u751F\u6210\u5BA2\u6237\u7AEF\u94FE\u63A5(atob('c2luZ2JveA=='), 'SING-BOX')">SING-BOX</button>
                    <button class="client-btn" onclick="\u751F\u6210\u5BA2\u6237\u7AEF\u94FE\u63A5(atob('bG9vbg=='), 'LOON')">LOON</button>
                    <button class="client-btn" onclick="\u751F\u6210\u5BA2\u6237\u7AEF\u94FE\u63A5(atob('cXVhbng='), 'QUANTUMULT X')">QUANTUMULT X</button>
                    <button class="client-btn" onclick="\u751F\u6210\u5BA2\u6237\u7AEF\u94FE\u63A5(atob('djJyYXk='), 'V2RAY')">V2RAY</button>
                    <button class="client-btn" onclick="\u751F\u6210\u5BA2\u6237\u7AEF\u94FE\u63A5(atob('djJyYXk='), 'V2RAYNG')">V2RAYNG</button>
                    <button class="client-btn" onclick="\u751F\u6210\u5BA2\u6237\u7AEF\u94FE\u63A5(atob('djJyYXk='), 'NEKORAY')">NEKORAY</button>
                    <button class="client-btn" onclick="\u751F\u6210\u5BA2\u6237\u7AEF\u94FE\u63A5(atob('djJyYXk='), 'Shadowrocket')">Shadowrocket</button>
                    <button class="client-btn" id="jkClientBtn" style="${\u542F\u7528\u5BB6\u5BBD\u94FE\u5F0F ? "" : "display: none;"}" onclick="\u751F\u6210\u5BA2\u6237\u7AEF\u94FE\u63A5('vg', '${\u7FFB\u8BD1\u503C.jkClient}')">${\u7FFB\u8BD1\u503C.jkClient}</button>
                </div>
                <div class="subscription-url" id="clientSubscriptionUrl"></div>
            </div>
            <div class="card" id="secStatus">
                    <h2 class="card-title">${\u7FFB\u8BD1\u503C.systemStatus}</h2>
                    <p class="card-desc">${\u662F\u5426\u503C236 ? "" : "Worker \u5730\u533A\u3001ProxyIP \u548C ECH \u7684\u5B9E\u65F6\u68C0\u6D4B\u7ED3\u679C\u3002"}</p>
                <div class="panel-box" id="systemStatus">
                        <div id="regionStatus">${\u7FFB\u8BD1\u503C.workerRegion}${\u7FFB\u8BD1\u503C.checking}</div>
                        <div id="geoInfo">${\u7FFB\u8BD1\u503C.detectionMethod}${\u7FFB\u8BD1\u503C.checking}</div>
                        <div id="backupStatus">${\u7FFB\u8BD1\u503C.proxyIPStatus}${\u7FFB\u8BD1\u503C.checking}</div>
                        <div id="currentIP">${\u7FFB\u8BD1\u503C.currentIP}${\u7FFB\u8BD1\u503C.checking}</div>
                        <div id="echStatus">ECH\u72B6\u6001: ${\u7FFB\u8BD1\u503C.checking}</div>
                        <div id="regionMatch">${\u7FFB\u8BD1\u503C.regionMatch}${\u7FFB\u8BD1\u503C.checking}</div>
                        <div id="selectionLogic">${\u7FFB\u8BD1\u503C.selectionLogic}${\u7FFB\u8BD1\u503C.selectionLogicText}</div>
                </div>
            </div>
            <div class="card" id="configCard" style="display: none;">
                    <h2 class="card-title">${\u7FFB\u8BD1\u503C.configManagement}</h2>
                    <p class="card-desc">${\u662F\u5426\u503C236 ? "" : "\u6539\u5B8C\u70B9\u5E95\u90E8\u7684\u300C\u4FDD\u5B58\u5168\u90E8\u300D\uFF0C\u9875\u9762\u4F1A\u81EA\u52A8\u5237\u65B0\u3002"}</p>
                <div class="panel-box" id="kvStatus">
                    ${\u7FFB\u8BD1\u503C.kvStatusChecking}
                </div>
                <div id="configContent" style="display: none;">
                    <form id="regionForm" style="margin-bottom: 20px;">
                        <div>
                                <label class="field-label">${\u7FFB\u8BD1\u503C.specifyRegion}</label>
                            <select id="wkRegion">
                                    <option value="">${\u7FFB\u8BD1\u503C.autoDetect}</option>
                                    <option value="HK">${\u7FFB\u8BD1\u503C.regionNames.HK}</option>
                                    <option value="US">${\u7FFB\u8BD1\u503C.regionNames.US}</option>
                                    <option value="SG">${\u7FFB\u8BD1\u503C.regionNames.SG}</option>
                                    <option value="JP">${\u7FFB\u8BD1\u503C.regionNames.JP}</option>
                                    <option value="KR">${\u7FFB\u8BD1\u503C.regionNames.KR}</option>
                                    <option value="DE">${\u7FFB\u8BD1\u503C.regionNames.DE}</option>
                                    <option value="SE">${\u7FFB\u8BD1\u503C.regionNames.SE}</option>
                                    <option value="NL">${\u7FFB\u8BD1\u503C.regionNames.NL}</option>
                                    <option value="FI">${\u7FFB\u8BD1\u503C.regionNames.FI}</option>
                                    <option value="GB">${\u7FFB\u8BD1\u503C.regionNames.GB}</option>
                            </select>
                                <small id="wkRegionHint" style="display: none;">${\u7FFB\u8BD1\u503C.customIPDisabledHint}</small>
                        </div>
                    </form>
                    <form id="otherConfigForm" style="margin-bottom: 20px;">
                        <div class="cp-cpu-setting">
                            <label class="cp-cpu-switch" for="freeCpu">
                                <input type="checkbox" id="freeCpu" aria-describedby="freeCpuHint" ${supportsFreeCpu ? "" : "disabled"}>
                                <span>Free CPU \u4FDD\u62A4</span>
                            </label>
                            <small id="freeCpuHint">${supportsFreeCpu ? "\u5355\u8FDE\u63A5\u4E0A\u4E0B\u8F7D\u5408\u8BA1\u6700\u591A 384 KiB \u6216 96 \u4E2A\u6570\u636E\u5757\uFF0C\u8D85\u8FC7\u5C31\u65AD\u5F00\u3002\u5BA2\u6237\u7AEF\u9700\u81EA\u884C\u91CD\u8FDE\uFF0C\u4E0B\u8F7D\u548C\u89C6\u9891\u53EF\u80FD\u4E2D\u65AD\u3002\u4FDD\u5B58\u540E\u5BF9\u65B0\u8FDE\u63A5\u751F\u6548\uFF0C\u4E0D\u80FD\u4FDD\u8BC1\u96F6\u8D85\u9650\u3002" : "\u5F53\u524D\u5185\u6838\u4E0D\u652F\u6301\uFF0C\u8BF7\u5148\u66F4\u65B0\u914D\u5957\u5185\u6838\u3002"}</small>
                        </div>
                        <div>
                                <label class="field-label">${\u7FFB\u8BD1\u503C.protocolSelection}</label>
                            <div class="panel-box">
                                <div>
                                    <label class="check" style="align-items: center;">
                                        <input type="checkbox" id="ev" checked>
                                            <span>${\u7FFB\u8BD1\u503C.enableProtoV}</span>
                                    </label>
                                </div>
                                <div>
                                    <label class="check" style="align-items: center;">
                                        <input type="checkbox" id="et">
                                            <span>${\u7FFB\u8BD1\u503C.enableProtoT}</span>
                                    </label>
                                </div>
                                <div>
                                    <label class="check" style="align-items: center;">
                                        <input type="checkbox" id="ex">
                                            <span>${\u7FFB\u8BD1\u503C.enableXhttp}</span>
                                    </label>
                                </div>
                                <div>
                                    <div>
                                        <label class="check" style="align-items: center;">
                                            <input type="checkbox" id="ech">
                                                <span>${\u7FFB\u8BD1\u503C.enableECH}</span>
                                        </label>
                                        <small>${\u7FFB\u8BD1\u503C.enableECHHint}</small>
                                    </div>
                                    <div>
                                        <label class="field-label">${\u7FFB\u8BD1\u503C.customDNS}</label>
                                        <input type="text" id="customDNS" placeholder="${\u7FFB\u8BD1\u503C.customDNSPlaceholder}">
                                        <small>${\u7FFB\u8BD1\u503C.customDNSHint}</small>
                                    </div>
                                    <div>
                                        <label class="field-label">${\u7FFB\u8BD1\u503C.customECHDomain}</label>
                                        <input type="text" id="customECHDomain" placeholder="${\u7FFB\u8BD1\u503C.customECHDomainPlaceholder}">
                                        <small>${\u7FFB\u8BD1\u503C.customECHDomainHint}</small>
                                    </div>
                                    <div>
                                        <label class="field-label">${\u7FFB\u8BD1\u503C.alpn}</label>
                                        <select id="alpn">
                                            <option value="">${\u7FFB\u8BD1\u503C.alpnDefault}</option>
                                            <option value="h3">h3</option>
                                            <option value="h2">h2</option>
                                            <option value="http/1.1">http/1.1</option>
                                            <option value="h3,h2">h3,h2</option>
                                            <option value="h2,http/1.1">h2,http/1.1</option>
                                            <option value="h3,h2,http/1.1">h3,h2,http/1.1</option>
                                        </select>
                                        <small>${\u7FFB\u8BD1\u503C.alpnHint}</small>
                                    </div>
                                </div>
                                <div>
                                        <label class="field-label">${\u7FFB\u8BD1\u503C.altPassword}</label>
                                        <input type="text" id="tp" placeholder="${\u7FFB\u8BD1\u503C.altPasswordPlaceholder}">
                                        <small>${\u7FFB\u8BD1\u503C.altPasswordHint}</small>
                                </div>
                                    <small>${\u7FFB\u8BD1\u503C.protocolHint}</small>
                            </div>
                        </div>
                        <div>
                                <label class="field-label">${\u7FFB\u8BD1\u503C.customHomepage}</label>
                                <input type="text" id="customHomepage" placeholder="${\u7FFB\u8BD1\u503C.customHomepagePlaceholder}">
                                <small>${\u7FFB\u8BD1\u503C.customHomepageHint}</small>
                        </div>
                        <div>
                                <label class="field-label">${\u7FFB\u8BD1\u503C.customPath}</label>
                                <input type="text" id="customPath" placeholder="${\u662F\u5426\u503C236 ? "\u0645\u062B\u0627\u0644: /mypath \u06CC\u0627 \u062E\u0627\u0644\u06CC \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F \u062A\u0627 \u0627\u0632 UUID \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0634\u0648\u062F" : "\u4F8B\u5982: /mypath \u6216\u7559\u7A7A\u4F7F\u7528 UUID"}">
                                <small>${\u662F\u5426\u503C236 ? \u89E3\u780164("2YXYs9uM2LEg2KfYtNiq2LHYp9qpINiz2YHYp9ix2LTbjC4g2Kfar9ixINiu2KfZhNuMINio2q/YsNin2LHbjNivINin2LIgVVVJRCDYqNmHINi52YbZiNin2YYg2YXYs9uM2LEg2KfYs9iq2YHYp9iv2Ycg2YXbjOKAjNi02YjYry4=") : \u89E3\u780164("6Ieq5a6a5LmJ6K6i6ZiF6Lev5b6E44CC55WZ56m65YiZ5L2/55SoIFVVSUQg5L2c5Li66Lev5b6E44CC")}</small>
                        </div>
                        <div>
                                <label class="field-label">${\u7FFB\u8BD1\u503C.customIP}</label>
                                <input type="text" id="customIP" placeholder="${\u662F\u5426\u503C236 ? "\u0645\u062B\u0627\u0644: 1.2.3.4:443" : "\u4F8B\u5982: 1.2.3.4:443"}">
                                <small>${\u662F\u5426\u503C236 ? \u89E3\u780164("2KLYr9ix2LMg2Ygg2b7ZiNix2KogUHJveHlJUCDYs9mB2KfYsdi024w=") : \u89E3\u780164("6Ieq5a6a5LmJUHJveHlJUOWcsOWdgOWSjOerr+WPow==")}</small>
                        </div>
                        <div id="secPreferred">
                            <div class="field-label">${\u662F\u5426\u503C236 ? "\u0641\u0647\u0631\u0633\u062A \u062A\u0631\u062C\u06CC\u062D\u06CC" : "\u4F18\u9009\u699C\u5355"}</div>
                            <div class="mt-4 grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label class="field-label" for="preferredIpLimit">${\u662F\u5426\u503C236 ? "\u062A\u0639\u062F\u0627\u062F IP" : "\u4F18\u9009 IP"}</label>
                                    <select id="preferredIpLimit">
                                        <option value="">${\u662F\u5426\u503C236 ? "\u0641\u0647\u0631\u0633\u062A \u067E\u06CC\u0634\u200C\u0641\u0631\u0636" : "\u539F\u6709\u4F18\u9009"}</option>
                                        ${preferredLimits.map((limit) => `<option value="${limit}">Top ${limit}</option>`).join("")}
                                    </select>
                                </div>
                                <div>
                                    <label class="field-label" for="preferredDomainLimit">${\u662F\u5426\u503C236 ? "\u062A\u0639\u062F\u0627\u062F \u062F\u0627\u0645\u0646\u0647" : "\u4F18\u9009\u57DF\u540D"}</label>
                                    <select id="preferredDomainLimit">
                                        <option value="">${\u662F\u5426\u503C236 ? "\u0641\u0647\u0631\u0633\u062A \u067E\u06CC\u0634\u200C\u0641\u0631\u0636" : "\u539F\u6709\u4F18\u9009"}</option>
                                        ${preferredLimits.map((limit) => `<option value="${limit}">Top ${limit}</option>`).join("")}
                                    </select>
                                </div>
                            </div>
                            <small>${\u662F\u5426\u503C236 ? "\u06AF\u0632\u06CC\u0646\u0647 Top \u0646\u062E\u0633\u062A\u06CC\u0646 \u0645\u0648\u0627\u0631\u062F \u062C\u062F\u0648\u0644 \u0631\u0627 \u0628\u0631\u0645\u06CC\u200C\u062F\u0627\u0631\u062F. \u0641\u0647\u0631\u0633\u062A \u062F\u0633\u062A\u06CC \u0627\u0648\u0644\u0648\u06CC\u062A \u062F\u0627\u0631\u062F." : "Top \u6863\u4F4D\u6309\u699C\u5355\u987A\u5E8F\u53D6\u524D N \u4E2A\u3002\u624B\u586B\u5730\u5740\u6709\u5185\u5BB9\u65F6\u4F18\u5148\u4F7F\u7528\u624B\u586B\u5217\u8868\u3002"}</small>
                        </div>
                        <div>
                                <label class="field-label">${\u7FFB\u8BD1\u503C.preferredIPs}</label>
                                <textarea id="yx" rows="8" spellcheck="false" placeholder="104.16.1.1:443#\u65E5\u672C\u8282\u70B9&#10;[2606:4700::1111]:443#IPv6\u8282\u70B9&#10;example.com:8443#\u57DF\u540D\u8282\u70B9" style="min-height: 180px; resize: vertical;"></textarea>
                                <small>${\u662F\u5426\u503C236 ? '\u0641\u0631\u0645\u062A: IP:\u067E\u0648\u0631\u062A#\u0646\u0627\u0645 \u06AF\u0631\u0647 \u06CC\u0627 IP:\u067E\u0648\u0631\u062A (\u0628\u062F\u0648\u0646 # \u0627\u0632 \u0646\u0627\u0645 \u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F). \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0627\u0632 \u0686\u0646\u062F\u06CC\u0646 \u0645\u0648\u0631\u062F\u060C \u0628\u0627 \u062E\u0637 \u062C\u062F\u06CC\u062F \u06CC\u0627 \u06A9\u0627\u0645\u0627 \u062C\u062F\u0627 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F. <span class="warn">IP \u0647\u0627\u06CC \u0627\u0636\u0627\u0641\u0647 \u0634\u062F\u0647 \u0627\u0632 \u0637\u0631\u06CC\u0642 API \u0628\u0647 \u0637\u0648\u0631 \u062E\u0648\u062F\u06A9\u0627\u0631 \u062F\u0631 \u0627\u06CC\u0646\u062C\u0627 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F.</span>' : 'IP \u6216\u57DF\u540D\u90FD\u53EF\u4EE5\u586B\uFF0C\u652F\u6301\u9644\u7AEF\u53E3\u548C\u5907\u6CE8\u3002\u6BCF\u884C\u4E00\u4E2A\uFF0C\u4E5F\u53EF\u7528\u82F1\u6587\u9017\u53F7\u5206\u9694\u3002<span class="warn">\u901A\u8FC7 API \u6DFB\u52A0\u7684\u5730\u5740\u4E5F\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002</span>'}</small>
                        </div>
                        <div>
                                <label class="field-label" for="yxURL">${\u7FFB\u8BD1\u503C.preferredIPsURL}</label>
                                <input type="text" id="yxURL" placeholder="${\u662F\u5426\u503C236 ? "URL \u0645\u0646\u0628\u0639 \u0644\u06CC\u0633\u062A IP \u062A\u0631\u062C\u06CC\u062D\u06CC \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F" : "\u8F93\u5165 IP \u6216\u57DF\u540D\u5217\u8868\u7684 URL"}">
                                <small>${\u662F\u5426\u503C236 ? "\u0628\u0627 \u0641\u0639\u0627\u0644 \u06A9\u0631\u062F\u0646 \u06AF\u0632\u06CC\u0646\u0647 \u0645\u062E\u0632\u0646\u060C \u0686\u0646\u062F \u0646\u0634\u0627\u0646\u06CC \u0631\u0627 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u06CC\u062F \u0628\u0627 \u0648\u06CC\u0631\u06AF\u0648\u0644 \u062C\u062F\u0627 \u06A9\u0646\u06CC\u062F." : "\u542F\u7528\u81EA\u5B9A\u4E49\u4F18\u9009\u540E\uFF0CURL \u5217\u8868\u53EF\u4E0E Top \u699C\u5355\u4E00\u8D77\u7528\u3002\u9009\u300C\u539F\u6709\u4F18\u9009\u300D\u65F6\uFF0CURL \u5217\u8868\u4F1A\u66FF\u4EE3\u539F\u6709 IP\u3002"}</small>
                        </div>
                        
                        <div class="panel-box">
                            <h4 class="section-head">${\u7FFB\u8BD1\u503C.latencyTest}</h4><small>\u68C0\u6D4B\u53EF\u7528\u6027\uFF1B\u5EF6\u8FDF\u6309\u9762\u677F\u670D\u52A1\u5668\u4F4D\u7F6E\u6D4B\u5F97\u3002</small>
                            <div style="display: flex; gap: 10px; flex-wrap: wrap; align-items: center;">
                                <div style="min-width: 120px;">
                                    <label class="field-label">${\u7FFB\u8BD1\u503C.ipSource}</label>
                                    <select id="ipSourceSelect">
                                        <option value="manual">${\u7FFB\u8BD1\u503C.manualInput}</option>
                                        <option value="cfRandom">${\u7FFB\u8BD1\u503C.cfRandomIP}</option>
                                        <option value="urlFetch">${\u7FFB\u8BD1\u503C.urlFetch}</option>
                                    </select>
                                </div>
                                <div style="width: 100px;">
                                    <label class="field-label">${\u7FFB\u8BD1\u503C.latencyTestPort}</label>
                                    <input type="number" id="latencyTestPort" value="443" min="1" max="65535">
                                </div>
                                <div id="randomCountDiv" style="display: none; width: 100px;">
                                    <label class="field-label">${\u7FFB\u8BD1\u503C.randomCount}</label>
                                    <input type="number" id="randomIPCount" value="20" min="1" max="100">
                                </div>
                                <div style="width: 80px;">
                                    <label class="field-label">${\u662F\u5426\u503C236 ? "\u0631\u0634\u062A\u0647\u200C\u0647\u0627" : "\u7EBF\u7A0B"}</label>
                                    <input type="number" id="testThreads" value="5" min="1" max="50">
                                </div>
                            </div>
                            <div id="manualInputDiv">
                                <label class="field-label">${\u7FFB\u8BD1\u503C.latencyTestIP}</label>
                                <input type="text" id="latencyTestInput" placeholder="${\u7FFB\u8BD1\u503C.latencyTestIPPlaceholder}">
                            </div>
                            <div id="urlFetchDiv" style="display: none;">
                                <label class="field-label">${\u7FFB\u8BD1\u503C.fetchURL}</label>
                                <div style="display: flex; gap: 8px;">
                                    <input type="text" id="fetchURLInput" placeholder="${\u7FFB\u8BD1\u503C.fetchURLPlaceholder}" style="flex: 1; flex: 1;">
                                    <button class="btn" type="button" id="fetchIPBtn">${\u7FFB\u8BD1\u503C.fetchIP}</button>
                                </div>
                            </div>
                            <div id="cfRandomDiv" style="display: none;">
                                <button class="btn" type="button" id="generateCFIPBtn">${\u7FFB\u8BD1\u503C.generateIP}</button>
                            </div>
                            <div style="display: flex; gap: 10px;">
                                <button class="btn" type="button" id="startLatencyTest">${\u7FFB\u8BD1\u503C.startTest}</button>
                                <button class="btn btn-danger" type="button" id="stopLatencyTest" style="display: none;">${\u7FFB\u8BD1\u503C.stopTest}</button>
                            </div>
                            <div id="latencyTestStatus" style="display: none;"></div>
                            <div id="latencyTestResults" style="max-height: 250px; overflow-y: auto; display: none;">
                                <div style="display: flex; justify-content: space-between; align-items: center;">
                                    <span>${\u7FFB\u8BD1\u503C.testResult}</span>
                                    <div style="display: flex; gap: 8px;">
                                        <button class="btn btn-sm" type="button" id="selectAllResults">${\u7FFB\u8BD1\u503C.selectAll}</button>
                                        <button class="btn btn-sm" type="button" id="deselectAllResults">${\u7FFB\u8BD1\u503C.deselectAll}</button>
                                    </div>
                                </div>
                                <div id="cityFilterContainer" style="display: none;">
                                    <div>
                                        <label class="check" style="align-items: center;">
                                            <input type="radio" name="cityFilterMode" value="all" checked>
                                            <span>${\u662F\u5426\u503C236 ? "\u5168\u90E8\u57CE\u5E02" : "\u5168\u90E8\u57CE\u5E02"}</span>
                                        </label>
                                        <label class="check" style="align-items: center;">
                                            <input type="radio" name="cityFilterMode" value="fastest10">
                                            <span>${\u662F\u5426\u503C236 ? "\u53EA\u9009\u62E9\u6700\u5FEB\u768410\u4E2A" : "\u53EA\u9009\u62E9\u6700\u5FEB\u768410\u4E2A"}</span>
                                        </label>
                                    </div>
                                    <div id="cityCheckboxesContainer" style="display: flex; flex-wrap: wrap; gap: 8px; max-height: 80px; overflow-y: auto;"></div>
                                </div>
                                <div class="panel-box" id="latencyResultsList"></div>
                                <div style="display: flex; gap: 10px;">
                                    <button class="btn btn-primary" type="button" id="overwriteSelectedToYx" style="flex: 1;">${\u662F\u5426\u503C236 ? "\u8986\u76D6\u6DFB\u52A0" : "\u8986\u76D6\u6DFB\u52A0"}</button>
                                    <button class="btn" type="button" id="appendSelectedToYx" style="flex: 1;">${\u662F\u5426\u503C236 ? "\u8FFD\u52A0\u6DFB\u52A0" : "\u8FFD\u52A0\u6DFB\u52A0"}</button>
                                </div>
                            </div>
                        </div>

                        <div>
                                <label class="field-label">${\u7FFB\u8BD1\u503C.socks5Config}</label>
                                <input type="text" id="socksConfig" placeholder="${\u662F\u5426\u503C236 ? \u89E3\u780164("2YXYq9in2YQ6IHVzZXI6cGFzc0Bob3N0OnBvcnQg24zYpyBodHRwOi8vdXNlcjpwYXNzQGhvc3Q6cG9ydA==") : \u89E3\u780164("5L6L5aaCOiB1c2VyOnBhc3NAaG9zdDpwb3J0IOaIliBodHRwOi8vdXNlcjpwYXNzQGhvc3Q6cG9ydA==")}">
                                <small>${\u662F\u5426\u503C236 ? \u89E3\u780164("2KLYr9ix2LMg2b7YsdmI2qnYs9uMINiu2LHZiNis24wg2KjYsdin24wg2KfZhtiq2YLYp9mEINiq2YXYp9mFINiq2LHYp9mB24zaqSDYrtix2YjYrNuMLiDYqNiv2YjZhiDZvtuM2LTZiNmG2K8g2KjZhyDYtdmI2LHYqiBzNSDYr9ixINmG2LjYsSDar9ix2YHYqtmHINmF24zigIzYtNmI2K8=") : \u89E3\u780164("5Ye656uZ5Luj55CG5Zyw5Z2A77yM55So5LqO6L2s5Y+R5omA5pyJ5Ye656uZ5rWB6YeP44CC5LiN5YaZ5YmN57yA6buY6K6k5oyJIHM1IOWkhOeQhg==")}</small>
                        </div>
                    </form>

                    <h3 class="section-head" id="secAdvanced">${\u7FFB\u8BD1\u503C.advancedControl}</h3>
                    <form id="advancedConfigForm" style="margin-bottom: 20px;">
                        <div>
                                <label class="field-label">${\u7FFB\u8BD1\u503C.subscriptionConverter}</label>
                                <input type="text" id="scu" placeholder="${\u7FFB\u8BD1\u503C.subscriptionConverterPlaceholder}">
                                <small>${\u7FFB\u8BD1\u503C.subscriptionConverterHint}</small>
                        </div>
                        <div>
                                <label class="field-label">${\u7FFB\u8BD1\u503C.builtinPreferred}</label>
                            <div class="panel-box">
                                <div>
                                    <label class="check" style="align-items: center;">
                                        <input type="checkbox" id="ena">
                                            <span>${\u7FFB\u8BD1\u503C.enableNativeAddress}</span>
                                    </label>
                                </div>
                                <div>
                                    <label class="check" style="align-items: center;">
                                        <input type="checkbox" id="epd" checked>
                                            <span>${\u7FFB\u8BD1\u503C.enablePreferredDomain}</span>
                                    </label>
                                </div>
                                <div>
                                    <label class="check" style="align-items: center;">
                                        <input type="checkbox" id="epi" checked>
                                            <span>${\u7FFB\u8BD1\u503C.enablePreferredIP}</span>
                                    </label>
                                </div>
                                <div>
                                    <label class="check" style="align-items: center;">
                                        <input type="checkbox" id="egi" checked>
                                            <span>${\u7FFB\u8BD1\u503C.enableGitHubPreferred}</span>
                                    </label>
                                </div>
                                    <small>${\u7FFB\u8BD1\u503C.builtinPreferredHint}</small>
                            </div>
                        </div>
                        <div>
                                <label class="field-label">${\u7FFB\u8BD1\u503C.jkSection}</label>
                            <div class="panel-box">
                                <label class="check" style="align-items: center;">
                                    <input type="checkbox" id="jk">
                                        <span>${\u7FFB\u8BD1\u503C.jkEnable}</span>
                                </label>
                                    <small>${\u7FFB\u8BD1\u503C.jkHint}</small>
                            </div>
                        </div>
                        <div>
                                <label class="field-label">\u4F18\u9009IP\u7B5B\u9009\u8BBE\u7F6E</label>
                            <div class="panel-box">
                                <div>
                                    <label class="field-label">IP\u7248\u672C\u9009\u62E9</label>
                                    <div style="display: flex; gap: 20px; flex-wrap: wrap;">
                                        <label class="check" style="align-items: center;">
                                            <input type="checkbox" id="ipv4Enabled" checked>
                                            <span>IPv4</span>
                                        </label>
                                        <label class="check" style="align-items: center;">
                                            <input type="checkbox" id="ipv6Enabled" checked>
                                            <span>IPv6</span>
                                        </label>
                                    </div>
                                </div>
                                <div>
                                    <label class="field-label">\u8FD0\u8425\u5546\u9009\u62E9</label>
                                    <div style="display: flex; gap: 20px; flex-wrap: wrap;">
                                        <label class="check" style="align-items: center;">
                                            <input type="checkbox" id="ispMobile" checked>
                                            <span>\u79FB\u52A8</span>
                                        </label>
                                        <label class="check" style="align-items: center;">
                                            <input type="checkbox" id="ispUnicom" checked>
                                            <span>\u8054\u901A</span>
                                        </label>
                                        <label class="check" style="align-items: center;">
                                            <input type="checkbox" id="ispTelecom" checked>
                                            <span>\u7535\u4FE1</span>
                                        </label>
                                    </div>
                                </div>
                                    <small>IP \u7248\u672C\u9002\u7528\u4E8E\u6240\u6709\u6863\u4F4D\u3002\u8FD0\u8425\u5546\u53EA\u7B5B\u9009\u539F\u6709\u4F18\u9009\u3002</small>
                            </div>
                        </div>
                        <div>
                                <label class="field-label">${\u7FFB\u8BD1\u503C.allowAPIManagement}</label>
                            <select id="apiEnabled">
                                    <option value="">${\u7FFB\u8BD1\u503C.apiEnabledDefault}</option>
                                    <option value="yes">${\u7FFB\u8BD1\u503C.apiEnabledYes}</option>
                            </select>
                                <small class="hint-warn">${\u7FFB\u8BD1\u503C.apiEnabledHint}</small>
                        </div>
                        <div>
                                <label class="field-label">${\u7FFB\u8BD1\u503C.regionMatching}</label>
                            <select id="regionMatching">
                                    <option value="">${\u7FFB\u8BD1\u503C.regionMatchingDefault}</option>
                                    <option value="no">${\u7FFB\u8BD1\u503C.regionMatchingNo}</option>
                            </select>
                                <small>${\u7FFB\u8BD1\u503C.regionMatchingHint}</small>
                        </div>
                        <div>
                                <label class="field-label">${\u7FFB\u8BD1\u503C.downgradeControl}</label>
                            <select id="downgradeControl">
                                    <option value="">${\u7FFB\u8BD1\u503C.downgradeControlDefault}</option>
                                    <option value="no">${\u7FFB\u8BD1\u503C.downgradeControlNo}</option>
                                    <option value="only">${\u7FFB\u8BD1\u503C.downgradeControlOnly}</option>
                            </select>
                                <small>${\u7FFB\u8BD1\u503C.downgradeControlHint}</small>
                        </div>
                        <div>
                                <label class="field-label">${\u7FFB\u8BD1\u503C.tlsControl}</label>
                            <select id="portControl">
                                    <option value="">${\u7FFB\u8BD1\u503C.tlsControlDefault}</option>
                                    <option value="yes">${\u7FFB\u8BD1\u503C.tlsControlYes}</option>
                            </select>
                                <small>${\u7FFB\u8BD1\u503C.tlsControlHint}</small>
                        </div>
                        <div>
                                <label class="field-label">${\u7FFB\u8BD1\u503C.preferredControl}</label>
                            <select id="preferredControl">
                                    <option value="">${\u7FFB\u8BD1\u503C.preferredControlDefault}</option>
                                    <option value="yes">${\u7FFB\u8BD1\u503C.preferredControlYes}</option>
                            </select>
                                <small>${\u7FFB\u8BD1\u503C.preferredControlHint}</small>
                        </div>
                    </form>
                    <div class="panel-box" id="currentConfig">
                            ${\u7FFB\u8BD1\u503C.loading}
                    </div>
                    <div class="panel-box" id="pathTypeInfo">
                            <div>${\u7FFB\u8BD1\u503C.currentConfig}</div>
                            <div id="pathTypeStatus">${\u7FFB\u8BD1\u503C.checking}</div>
                    </div>
                </div>
                <div id="statusMessage" style="display: none;"></div>
            </div>
            
            <div class="card" id="secLinks">
                    <h2 class="card-title">${\u7FFB\u8BD1\u503C.relatedLinks}</h2>
                <div>
                        <a href="https://github.com/byJoey/cfnew" target="_blank">${\u7FFB\u8BD1\u503C.githubProject}</a>
                        <a href="https://github.com/byJoey/yx-tools/releases/" target="_blank" rel="noopener noreferrer">${\u7FFB\u8BD1\u503C.\u4F18\u9009\u5DE5\u5177}</a>
                    <a href="https://www.youtube.com/@joeyblog" target="_blank">YouTube @joeyblog</a>
                </div>
            </div>
        </main>
        </div>
        <div id="cpToastStack" class="cp-toast-stack" aria-live="polite" aria-atomic="false"></div>
        <div id="cpActionStatus" class="cp-action-status" role="status" aria-live="polite"></div>
        <div id="cpActionBar" class="cp-action-bar" role="toolbar" aria-label="${\u7FFB\u8BD1\u503C.configManagement}">
            <button type="button" id="cpBtnSaveAll" class="cp-fab-save" title="${\u662F\u5426\u503C236 ? "\u0630\u062E\u06CC\u0631\u0647 \u0647\u0645\u0647 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A" : "\u4FDD\u5B58\u6240\u6709\u914D\u7F6E (Ctrl+S)"}">
                <span class="cp-fab-icon"></span>
                <span>${\u662F\u5426\u503C236 ? "\u0630\u062E\u06CC\u0631\u0647 \u0647\u0645\u0647" : "\u4FDD\u5B58\u5168\u90E8"}</span>
                <span class="cp-fab-dot" aria-hidden="true"></span>
            </button>
            <button type="button" id="cpBtnRefresh" class="cp-action-btn" data-tip="${\u7FFB\u8BD1\u503C.refreshConfig}" aria-label="${\u7FFB\u8BD1\u503C.refreshConfig}">
                <span aria-hidden="true"></span>
                <span class="cp-btn-label">${\u7FFB\u8BD1\u503C.refreshConfig}</span>
            </button>
            <button type="button" id="cpBtnReset" class="cp-action-btn cp-action-btn-danger" data-tip="${\u7FFB\u8BD1\u503C.resetConfig}" aria-label="${\u7FFB\u8BD1\u503C.resetConfig}">
                <span aria-hidden="true"></span>
                <span class="cp-btn-label">${\u7FFB\u8BD1\u503C.resetConfig}</span>
            </button>
        </div>
        <script>
// \u5730\u5740\u4ECE\u670D\u52A1\u5668\u914D\u7F6E\u6CE8\u5165
var \u8BA2\u9605\u8F6C\u6362\u7F51\u5740 = ${JSON.stringify(\u8BA2\u9605\u8F6C\u6362\u63A5\u53E3).replaceAll("<", "\\u003c")};
// \u8FDC\u7A0B\u914D\u7F6EURL\uFF08\u786C\u7F16\u7801\uFF09
var \u8FDC\u7A0B\u914D\u7F6E\u7F51\u5740 = "${\u8FDC\u7A0B\u914D\u7F6E\u7F51\u5740}";

// \u7FFB\u8BD1\u5BF9\u8C61
const \u672C\u5730\u503C20215 = {
  zh: {
    subscriptionCopied: '${\u89E3\u780164("6K6i6ZiF6ZO+5o6l5bey5aSN5Yi2")}',
    autoSubscriptionCopied: '${\u89E3\u780164("6Ieq5Yqo6K+G5Yir6K6i6ZiF6ZO+5o6l5bey5aSN5Yi277yM5a6i5oi356uv6K6/6Zeu5pe25Lya5qC55o2uVXNlci1BZ2VudOiHquWKqOivhuWIq+W5tui/lOWbnuWvueW6lOagvOW8jw==")}'
  },
  fa: {
    subscriptionCopied: '\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u06A9\u067E\u06CC \u0634\u062F',
    autoSubscriptionCopied: '\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u062A\u0634\u062E\u06CC\u0635 \u062E\u0648\u062F\u06A9\u0627\u0631 \u06A9\u067E\u06CC \u0634\u062F\u060C \u06A9\u0644\u0627\u06CC\u0646\u062A \u0647\u0646\u06AF\u0627\u0645 \u062F\u0633\u062A\u0631\u0633\u06CC \u0628\u0631 \u0627\u0633\u0627\u0633 User-Agent \u0628\u0647 \u0637\u0648\u0631 \u062E\u0648\u062F\u06A9\u0627\u0631 \u062A\u0634\u062E\u06CC\u0635 \u062F\u0627\u062F\u0647 \u0648 \u0642\u0627\u0644\u0628 \u0645\u0631\u0628\u0648\u0637\u0647 \u0631\u0627 \u0628\u0631\u0645\u06CC\u200C\u06AF\u0631\u062F\u0627\u0646\u062F'
  }
};
async function \u8BF7\u6C42\u4F18\u9009\u64CD\u4F5C(\u52A8\u4F5C, \u6570\u636E, \u4FE1\u53F7) {
  return fetch(location.origin + '/api/preferred/' + \u52A8\u4F5C, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ host: window.CFNEW.host, uuid: window.CFNEW.uuid, ...\u6570\u636E }), signal: \u4FE1\u53F7
  });
}
function \u83B7\u53D6\u51ED\u636E20214(\u540D\u79F020213) {
  const \u503C20212 = '; ' + document.cookie;
  const \u90E8\u5206\u5217\u886820211 = \u503C20212.split('; ' + \u540D\u79F020213 + '=');
  if (\u90E8\u5206\u5217\u886820211.length === 2) return \u90E8\u5206\u5217\u886820211.pop().split(';').shift();
  return null;
}
const \u6D4F\u89C8\u5668\u8BED\u8A0020210 = navigator.language || navigator.userLanguage || '';
const \u5DF2\u4FDD\u5B58\u8BED\u8A0020209 = localStorage.getItem('preferredLanguage') || \u83B7\u53D6\u51ED\u636E20214('preferredLanguage');
let \u662F\u5426\u503C20208 = false;
if (\u5DF2\u4FDD\u5B58\u8BED\u8A0020209 === 'fa' || \u5DF2\u4FDD\u5B58\u8BED\u8A0020209 === 'fa-IR') {
  \u662F\u5426\u503C20208 = true;
} else if (\u5DF2\u4FDD\u5B58\u8BED\u8A0020209 === 'zh' || \u5DF2\u4FDD\u5B58\u8BED\u8A0020209 === 'zh-CN') {
  \u662F\u5426\u503C20208 = false;
} else {
  \u662F\u5426\u503C20208 = \u6D4F\u89C8\u5668\u8BED\u8A0020210.includes('fa') || \u6D4F\u89C8\u5668\u8BED\u8A0020210.includes('fa-IR');
}
const \u7FFB\u8BD1\u503C20207 = \u672C\u5730\u503C20215[\u662F\u5426\u503C20208 ? 'fa' : 'zh'];
function \u5207\u6362\u8BED\u8A00(\u8BED\u8A00) {
  localStorage.setItem('preferredLanguage', \u8BED\u8A00);
  // \u8BBE\u7F6ECookie\uFF08\u6709\u6548\u671F1\u5E74\uFF09
  const \u8FC7\u671F\u65E5\u671F20206 = new Date();
  \u8FC7\u671F\u65E5\u671F20206.setFullYear(\u8FC7\u671F\u65E5\u671F20206.getFullYear() + 1);
  document.cookie = 'preferredLanguage=' + \u8BED\u8A00 + '; path=/; expires=' + \u8FC7\u671F\u65E5\u671F20206.toUTCString() + '; SameSite=Lax';
  // \u5237\u65B0\u9875\u9762\uFF0C\u4E0D\u4F7F\u7528URL\u53C2\u6570
  window.location.reload();
}

// \u9875\u9762\u52A0\u8F7D\u65F6\u68C0\u67E5 localStorage \u548C Cookie\uFF0C\u5E76\u6E05\u7406URL\u53C2\u6570
window.addEventListener('DOMContentLoaded', function () {
  const \u5DF2\u4FDD\u5B58\u8BED\u8A0020205 = localStorage.getItem('preferredLanguage') || \u83B7\u53D6\u51ED\u636E20214('preferredLanguage');
  const \u7F51\u5740\u53C2\u6570 = new URLSearchParams(window.location.search);
  const \u7F51\u5740\u8BED\u8A00 = \u7F51\u5740\u53C2\u6570.get('lang');

  // \u5982\u679CURL\u4E2D\u6709\u8BED\u8A00\u53C2\u6570\uFF0C\u79FB\u9664\u5B83\u5E76\u8BBE\u7F6ECookie
  if (\u7F51\u5740\u8BED\u8A00) {
    const \u5F53\u524D\u7F51\u574020204 = new URL(window.location.href);
    \u5F53\u524D\u7F51\u574020204.searchParams.delete('lang');
    const \u65B0\u7F51\u5740 = \u5F53\u524D\u7F51\u574020204.toString();

    // \u8BBE\u7F6ECookie
    const \u8FC7\u671F\u65E5\u671F20203 = new Date();
    \u8FC7\u671F\u65E5\u671F20203.setFullYear(\u8FC7\u671F\u65E5\u671F20203.getFullYear() + 1);
    document.cookie = 'preferredLanguage=' + \u7F51\u5740\u8BED\u8A00 + '; path=/; expires=' + \u8FC7\u671F\u65E5\u671F20203.toUTCString() + '; SameSite=Lax';
    localStorage.setItem('preferredLanguage', \u7F51\u5740\u8BED\u8A00);

    // \u4F7F\u7528history API\u79FB\u9664URL\u53C2\u6570\uFF0C\u4E0D\u5237\u65B0\u9875\u9762
    window.history.replaceState({}, '', \u65B0\u7F51\u5740);
  } else if (\u5DF2\u4FDD\u5B58\u8BED\u8A0020205) {
    // \u5982\u679ClocalStorage\u4E2D\u6709\u4F46Cookie\u4E2D\u6CA1\u6709\uFF0C\u540C\u6B65\u5230Cookie
    const \u8FC7\u671F\u65E5\u671F = new Date();
    \u8FC7\u671F\u65E5\u671F.setFullYear(\u8FC7\u671F\u65E5\u671F.getFullYear() + 1);
    document.cookie = 'preferredLanguage=' + \u5DF2\u4FDD\u5B58\u8BED\u8A0020205 + '; path=/; expires=' + \u8FC7\u671F\u65E5\u671F.toUTCString() + '; SameSite=Lax';
  }
});

// \u8D5B\u535A\u670B\u514B\u98CE toast \u901A\u77E5 (\u66FF\u4EE3 alert)
window.\u663E\u793A\u63D0\u793A = function (\u6D88\u606F20202, \u7C7B\u578B20201, \u672C\u5730\u503C20200) {
  \u672C\u5730\u503C20200 = \u672C\u5730\u503C20200 || {};
  var \u5806\u6808 = document.getElementById('cpToastStack');
  if (!\u5806\u6808) return;
  var \u7C7B\u578B\u6620\u5C04 = {
    success: '',
    info: 'i',
    warn: '',
    error: ''
  };
  var \u6807\u9898\u6620\u5C04 = {
    success: '\u5DF2\u5B8C\u6210',
    info: '\u63D0\u793A',
    warn: '\u6CE8\u610F',
    error: '\u51FA\u9519'
  };
  \u7C7B\u578B20201 = \u7C7B\u578B\u6620\u5C04[\u7C7B\u578B20201] ? \u7C7B\u578B20201 : 'success';
  var \u6301\u7EED\u65F6\u95F4 = \u672C\u5730\u503C20200.duration || 3200;
  var \u63D0\u793A = document.createElement('div');
  \u63D0\u793A.className = 'cp-toast cp-toast-' + \u7C7B\u578B20201;
  \u63D0\u793A.style.setProperty('--cp-toast-dur', \u6301\u7EED\u65F6\u95F4 + 'ms');
  var \u56FE\u6807 = document.createElement('span');
  \u56FE\u6807.className = 'cp-toast-icon';
  \u56FE\u6807.textContent = \u7C7B\u578B\u6620\u5C04[\u7C7B\u578B20201];
  var \u4E3B\u4F53 = document.createElement('div');
  \u4E3B\u4F53.className = 'cp-toast-body';
  var \u6807\u9898 = document.createElement('div');
  \u6807\u9898.className = 'cp-toast-title';
  \u6807\u9898.textContent = \u672C\u5730\u503C20200.title || \u6807\u9898\u6620\u5C04[\u7C7B\u578B20201];
  var \u6D88\u606F20199 = document.createElement('div');
  \u6D88\u606F20199.className = 'cp-toast-msg';
  \u6D88\u606F20199.textContent = String(\u6D88\u606F20202 == null ? '' : \u6D88\u606F20202);
  \u4E3B\u4F53.appendChild(\u6807\u9898);
  \u4E3B\u4F53.appendChild(\u6D88\u606F20199);
  var \u5173\u95ED = document.createElement('button');
  \u5173\u95ED.type = 'button';
  \u5173\u95ED.className = 'cp-toast-close';
  \u5173\u95ED.setAttribute('aria-label', 'close');
  \u5173\u95ED.textContent = '';
  \u63D0\u793A.appendChild(\u56FE\u6807);
  \u63D0\u793A.appendChild(\u4E3B\u4F53);
  \u63D0\u793A.appendChild(\u5173\u95ED);
  \u5806\u6808.appendChild(\u63D0\u793A);
  requestAnimationFrame(function () {
    \u63D0\u793A.classList.add('cp-show');
  });
  var \u672C\u5730\u503C20198 = false;
  function \u5173\u95ED\u63D0\u793A() {
    if (\u672C\u5730\u503C20198) return;
    \u672C\u5730\u503C20198 = true;
    \u63D0\u793A.classList.remove('cp-show');
    \u63D0\u793A.classList.add('cp-hide');
    setTimeout(function () {
      if (\u63D0\u793A.parentNode) \u63D0\u793A.parentNode.removeChild(\u63D0\u793A);
    }, 400);
  }
  \u5173\u95ED.addEventListener('click', \u5173\u95ED\u63D0\u793A);
  var \u8BA1\u65F6\u5668 = setTimeout(\u5173\u95ED\u63D0\u793A, \u6301\u7EED\u65F6\u95F4);
  \u63D0\u793A.addEventListener('mouseenter', function () {
    clearTimeout(\u8BA1\u65F6\u5668);
  });
  \u63D0\u793A.addEventListener('mouseleave', function () {
    \u8BA1\u65F6\u5668 = setTimeout(\u5173\u95ED\u63D0\u793A, 1200);
  });
  return {
    dismiss: \u5173\u95ED\u63D0\u793A,
    element: \u63D0\u793A
  };
};
function \u5C1D\u8BD5\u6253\u5F00\u5E94\u7528(\u65B9\u6848\u7F51\u574020197, \u56DE\u9000\u56DE\u8C03, \u8D85\u65F620196) {
  \u8D85\u65F620196 = \u8D85\u65F620196 || 2500;
  var \u5E94\u7528\u5DF2\u6253\u5F00 = false;
  var \u56DE\u8C03\u5DF2\u6267\u884C = false;
  var \u5F00\u59CB\u503C = Date.now();
  var \u503C\u503C20195 = function () {
    var \u8017\u65F620194 = Date.now() - \u5F00\u59CB\u503C;
    if (\u8017\u65F620194 < 3000 && !\u56DE\u8C03\u5DF2\u6267\u884C) {
      \u5E94\u7528\u5DF2\u6253\u5F00 = true;
    }
  };
  window.addEventListener('blur', \u503C\u503C20195);
  var \u503C\u503C20193 = function () {
    var \u8017\u65F6 = Date.now() - \u5F00\u59CB\u503C;
    if (\u8017\u65F6 < 3000 && !\u56DE\u8C03\u5DF2\u6267\u884C) {
      \u5E94\u7528\u5DF2\u6253\u5F00 = true;
    }
  };
  document.addEventListener('visibilitychange', \u503C\u503C20193);
  var \u5185\u5D4C\u6846\u67B6 = document.createElement('iframe');
  \u5185\u5D4C\u6846\u67B6.style.display = 'none';
  \u5185\u5D4C\u6846\u67B6.style.width = '1px';
  \u5185\u5D4C\u6846\u67B6.style.height = '1px';
  \u5185\u5D4C\u6846\u67B6.src = \u65B9\u6848\u7F51\u574020197;
  document.body.appendChild(\u5185\u5D4C\u6846\u67B6);
  setTimeout(function () {
    \u5185\u5D4C\u6846\u67B6.parentNode && \u5185\u5D4C\u6846\u67B6.parentNode.removeChild(\u5185\u5D4C\u6846\u67B6);
    window.removeEventListener('blur', \u503C\u503C20195);
    document.removeEventListener('visibilitychange', \u503C\u503C20193);
    if (!\u56DE\u8C03\u5DF2\u6267\u884C) {
      \u56DE\u8C03\u5DF2\u6267\u884C = true;
      if (!\u5E94\u7528\u5DF2\u6253\u5F00 && \u56DE\u9000\u56DE\u8C03) {
        \u56DE\u9000\u56DE\u8C03();
      }
    }
  }, \u8D85\u65F620196);
}
function \u751F\u6210\u5BA2\u6237\u7AEF\u94FE\u63A5(\u5BA2\u6237\u7AEF\u7C7B\u578B, \u5BA2\u6237\u7AEF\u540D\u79F0) {
  var \u5F53\u524D\u7F51\u574020192 = window.location.href;
  var \u8BA2\u9605\u7F51\u574020191 = window.CFNEW.subUrl;
  var \u65B9\u6848\u7F51\u5740 = '';
  var \u663E\u793A\u540D\u79F0 = \u5BA2\u6237\u7AEF\u540D\u79F0 || '';
  var \u6700\u7EC8\u7F51\u5740 = \u8BA2\u9605\u7F51\u574020191;
  if (\u5BA2\u6237\u7AEF\u7C7B\u578B === atob('djJyYXk=')) {
    \u6700\u7EC8\u7F51\u5740 = \u8BA2\u9605\u7F51\u574020191;
    var \u7F51\u5740\u503C20190 = document.getElementById("clientSubscriptionUrl");
    \u7F51\u5740\u503C20190.textContent = \u6700\u7EC8\u7F51\u5740;
    \u7F51\u5740\u503C20190.style.display = "block";
    \u7F51\u5740\u503C20190.style.overflowWrap = "break-word";
    \u7F51\u5740\u503C20190.style.wordBreak = "break-all";
    \u7F51\u5740\u503C20190.style.overflowX = "auto";
    \u7F51\u5740\u503C20190.style.maxWidth = "100%";
    \u7F51\u5740\u503C20190.style.boxSizing = "border-box";
    if (\u5BA2\u6237\u7AEF\u540D\u79F0 === 'V2RAY') {
      navigator.clipboard.writeText(\u6700\u7EC8\u7F51\u5740).then(function () {
        \u663E\u793A\u63D0\u793A(\u663E\u793A\u540D\u79F0 + " " + \u7FFB\u8BD1\u503C20207.subscriptionCopied, 'success');
      });
    } else if (\u5BA2\u6237\u7AEF\u540D\u79F0 === 'Shadowrocket') {
      \u65B9\u6848\u7F51\u5740 = '${\u89E3\u780164("c2hhZG93cm9ja2V0Oi8vYWRkLw==")}' + encodeURIComponent(\u6700\u7EC8\u7F51\u5740);
      \u5C1D\u8BD5\u6253\u5F00\u5E94\u7528(\u65B9\u6848\u7F51\u5740, function () {
        navigator.clipboard.writeText(\u6700\u7EC8\u7F51\u5740).then(function () {
          \u663E\u793A\u63D0\u793A(\u663E\u793A\u540D\u79F0 + " " + \u7FFB\u8BD1\u503C20207.subscriptionCopied, 'success');
        });
      });
    } else if (\u5BA2\u6237\u7AEF\u540D\u79F0 === 'V2RAYNG') {
      \u65B9\u6848\u7F51\u5740 = '${\u89E3\u780164("djJyYXluZzovL2luc3RhbGw/dXJsPQ==")}' + encodeURIComponent(\u6700\u7EC8\u7F51\u5740);
      \u5C1D\u8BD5\u6253\u5F00\u5E94\u7528(\u65B9\u6848\u7F51\u5740, function () {
        navigator.clipboard.writeText(\u6700\u7EC8\u7F51\u5740).then(function () {
          \u663E\u793A\u63D0\u793A(\u663E\u793A\u540D\u79F0 + " " + \u7FFB\u8BD1\u503C20207.subscriptionCopied, 'success');
        });
      });
    } else if (\u5BA2\u6237\u7AEF\u540D\u79F0 === 'NEKORAY') {
      \u65B9\u6848\u7F51\u5740 = '${\u89E3\u780164("bmVrb3JheTovL2luc3RhbGwtY29uZmlnP3VybD0=")}' + encodeURIComponent(\u6700\u7EC8\u7F51\u5740);
      \u5C1D\u8BD5\u6253\u5F00\u5E94\u7528(\u65B9\u6848\u7F51\u5740, function () {
        navigator.clipboard.writeText(\u6700\u7EC8\u7F51\u5740).then(function () {
          \u663E\u793A\u63D0\u793A(\u663E\u793A\u540D\u79F0 + " " + \u7FFB\u8BD1\u503C20207.subscriptionCopied, 'success');
        });
      });
    }
  } else {
    // \u7EDF\u4E00\u8D70\u5185\u90E8\u683C\u5F0F\u8F6C\u6362
    \u6700\u7EC8\u7F51\u5740 = \u8BA2\u9605\u7F51\u574020191 + (\u8BA2\u9605\u7F51\u574020191.includes('?') ? '&' : '?') + "target=" + \u5BA2\u6237\u7AEF\u7C7B\u578B;
    var \u7F51\u5740\u503C20190 = document.getElementById("clientSubscriptionUrl");
    \u7F51\u5740\u503C20190.textContent = \u6700\u7EC8\u7F51\u5740;
    \u7F51\u5740\u503C20190.style.display = "block";
    \u7F51\u5740\u503C20190.style.overflowWrap = "break-word";
    \u7F51\u5740\u503C20190.style.wordBreak = "break-all";
    \u7F51\u5740\u503C20190.style.overflowX = "auto";
    \u7F51\u5740\u503C20190.style.maxWidth = "100%";
    \u7F51\u5740\u503C20190.style.boxSizing = "border-box";
    if (\u5BA2\u6237\u7AEF\u7C7B\u578B === 'vg') {
      \u65B9\u6848\u7F51\u5740 = '${\u89E3\u780164("Y2xhc2g6Ly9pbnN0YWxsLWNvbmZpZz91cmw9")}' + encodeURIComponent(\u6700\u7EC8\u7F51\u5740);
    } else if (\u5BA2\u6237\u7AEF\u7C7B\u578B === atob('Y2xhc2g=')) {
      if (\u5BA2\u6237\u7AEF\u540D\u79F0 === 'STASH') {
        \u65B9\u6848\u7F51\u5740 = '${\u89E3\u780164("c3Rhc2g6Ly9pbnN0YWxsP3VybD0=")}' + encodeURIComponent(\u6700\u7EC8\u7F51\u5740);
        \u663E\u793A\u540D\u79F0 = 'STASH';
      } else {
        \u65B9\u6848\u7F51\u5740 = '${\u89E3\u780164("Y2xhc2g6Ly9pbnN0YWxsLWNvbmZpZz91cmw9")}' + encodeURIComponent(\u6700\u7EC8\u7F51\u5740);
        \u663E\u793A\u540D\u79F0 = 'CLASH';
      }
    } else if (\u5BA2\u6237\u7AEF\u7C7B\u578B === atob('c3VyZ2U=')) {
      \u65B9\u6848\u7F51\u5740 = '${\u89E3\u780164("c3VyZ2U6Ly8vaW5zdGFsbC1jb25maWc/dXJsPQ==")}' + encodeURIComponent(\u6700\u7EC8\u7F51\u5740);
      \u663E\u793A\u540D\u79F0 = 'SURGE';
    } else if (\u5BA2\u6237\u7AEF\u7C7B\u578B === atob('c2luZ2JveA==')) {
      \u65B9\u6848\u7F51\u5740 = '${\u89E3\u780164("c2luZy1ib3g6Ly9pbnN0YWxsLWNvbmZpZz91cmw9")}' + encodeURIComponent(\u6700\u7EC8\u7F51\u5740);
      \u663E\u793A\u540D\u79F0 = 'SING-BOX';
    } else if (\u5BA2\u6237\u7AEF\u7C7B\u578B === atob('bG9vbg==')) {
      \u65B9\u6848\u7F51\u5740 = '${\u89E3\u780164("bG9vbjovL2luc3RhbGw/dXJsPQ==")}' + encodeURIComponent(\u6700\u7EC8\u7F51\u5740);
      \u663E\u793A\u540D\u79F0 = 'LOON';
    } else if (\u5BA2\u6237\u7AEF\u7C7B\u578B === atob('cXVhbng=')) {
      \u65B9\u6848\u7F51\u5740 = '${\u89E3\u780164("cXVhbnR1bXVsdC14Oi8vaW5zdGFsbC1jb25maWc/dXJsPQ==")}' + encodeURIComponent(\u6700\u7EC8\u7F51\u5740);
      \u663E\u793A\u540D\u79F0 = 'QUANTUMULT X';
    }
    if (\u65B9\u6848\u7F51\u5740) {
      \u5C1D\u8BD5\u6253\u5F00\u5E94\u7528(\u65B9\u6848\u7F51\u5740, function () {
        navigator.clipboard.writeText(\u6700\u7EC8\u7F51\u5740).then(function () {
          \u663E\u793A\u63D0\u793A(\u663E\u793A\u540D\u79F0 + " " + \u7FFB\u8BD1\u503C20207.subscriptionCopied, 'success');
        });
      });
    } else {
      navigator.clipboard.writeText(\u6700\u7EC8\u7F51\u5740).then(function () {
        \u663E\u793A\u63D0\u793A(\u663E\u793A\u540D\u79F0 + " " + \u7FFB\u8BD1\u503C20207.subscriptionCopied, 'success');
      });
    }
  }
}

// \u9875\u9762\u7279\u6548\u56FE\u5F62\u5316\u5F00\u5173 (localStorage \u6301\u4E45\u5316)
window.\u5E94\u7528\u9875\u9762\u7279\u6548 = function () {
  var \u672C\u5730\u503C20189 = localStorage.getItem('cp-fx-off') === '1';
  document.body.classList.toggle('fx-off', \u672C\u5730\u503C20189);
  var \u672C\u5730\u503C20188 = document.getElementById('cpFxLabel');
  if (\u672C\u5730\u503C20188) \u672C\u5730\u503C20188.textContent = \u672C\u5730\u503C20189 ? 'FX: OFF' : 'FX: ON';
  if (\u672C\u5730\u503C20189) {
    var \u672C\u5730\u503C20187 = document.getElementById('matrixCodeRain');
    if (\u672C\u5730\u503C20187) \u672C\u5730\u503C20187.innerHTML = '';
  } else if (typeof \u521B\u5EFA\u77E9\u9635\u96E8 === 'function') {
    var \u7ED3\u679C\u503C = document.getElementById('matrixCodeRain');
    if (\u7ED3\u679C\u503C && !\u7ED3\u679C\u503C.firstChild) \u521B\u5EFA\u77E9\u9635\u96E8();
  }
};
window.\u5207\u6362\u9875\u9762\u7279\u6548 = function () {
  var \u672C\u5730\u503C20186 = localStorage.getItem('cp-fx-off') === '1';
  localStorage.setItem('cp-fx-off', \u672C\u5730\u503C20186 ? '0' : '1');
  window.\u5E94\u7528\u9875\u9762\u7279\u6548();
};
(function () {
  if (localStorage.getItem('cp-fx-off') === '1') {
    document.addEventListener('DOMContentLoaded', function () {
      document.body.classList.add('fx-off');
      var \u672C\u5730\u503C20185 = document.getElementById('cpFxLabel');
      if (\u672C\u5730\u503C20185) \u672C\u5730\u503C20185.textContent = 'FX: OFF';
    });
  }
})();
function \u521B\u5EFA\u77E9\u9635\u96E8() {
  if (document.body && document.body.classList.contains('fx-off')) return;
  const \u77E9\u9635\u503C = document.getElementById('matrixCodeRain');
  if (!\u77E9\u9635\u503C) return;
  const \u8D5B\u535A\u5B57\u7B26\u5217\u8868 = '01\u30A2\u30A4\u30A6\u30A8\u30AA\u30AB\u30AD\u30AF\u30B1\u30B3\u30B5\u30B7\u30B9\u30BB\u30BD\u30BF\u30C1\u30C4\u30C6\u30C8\u30CA\u30CB\u30CC\u30CD\u30CE$%#@!?<>+=ABCDEF';
  const \u8C03\u8272\u677F = ['var(--accent)', '#ff2bd6', '#a347ff', 'var(--ok)'];
  const \u5217\u6570 = Math.floor(window.innerWidth / 20);
  for (let \u7D22\u5F15\u503C20184 = 0; \u7D22\u5F15\u503C20184 < \u5217\u6570; \u7D22\u5F15\u503C20184++) {
    const \u521720183 = document.createElement('div');
    \u521720183.className = 'matrix-column';
    \u521720183.style.left = \u7D22\u5F15\u503C20184 * 20 + 'px';
    \u521720183.style.animationDelay = -Math.random() * 15 + 's';
    \u521720183.style.animationDuration = Math.random() * 14 + 8 + 's';
    \u521720183.style.fontSize = Math.random() * 4 + 12 + 'px';
    \u521720183.style.opacity = (Math.random() * 0.7 + 0.3).toFixed(2);
    let \u6587\u672C20182 = '';
    const \u5B57\u7B26\u6570\u91CF = Math.floor(Math.random() * 30 + 18);
    for (let \u6B21\u7D22\u5F15\u503C = 0; \u6B21\u7D22\u5F15\u503C < \u5B57\u7B26\u6570\u91CF; \u6B21\u7D22\u5F15\u503C++) {
      const \u5B57\u7B26 = \u8D5B\u535A\u5B57\u7B26\u5217\u8868[Math.floor(Math.random() * \u8D5B\u535A\u5B57\u7B26\u5217\u8868.length)];
      const \u503C\u5F3A\u8C03 = Math.random() > 0.85;
      const \u989C\u8272 = \u503C\u5F3A\u8C03 ? \u8C03\u8272\u677F[Math.floor(Math.random() * \u8C03\u8272\u677F.length)] : '';
      \u6587\u672C20182 += \u989C\u8272 ? '<span style="color:' + \u989C\u8272 + ';text-shadow:0 0 8px ' + \u989C\u8272 + ';">' + \u5B57\u7B26 + '</span><br>' : '<span>' + \u5B57\u7B26 + '</span><br>';
    }
    \u521720183.innerHTML = \u6587\u672C20182;
    \u77E9\u9635\u503C.appendChild(\u521720183);
  }
  setInterval(function () {
    const \u5217\u5217\u8868 = \u77E9\u9635\u503C.querySelectorAll('.matrix-column');
    \u5217\u5217\u8868.forEach(function (\u5217) {
      if (Math.random() > 0.94) {
        const \u5B57\u7B26\u5217\u8868 = \u5217.querySelectorAll('span');
        if (\u5B57\u7B26\u5217\u8868.length > 0) {
          const \u76EE\u680720181 = \u5B57\u7B26\u5217\u8868[Math.floor(Math.random() * \u5B57\u7B26\u5217\u8868.length)];
          const \u672C\u5730\u503C20180 = \u76EE\u680720181.style.color;
          \u76EE\u680720181.style.color = '#ffffff';
          \u76EE\u680720181.style.textShadow = '0 0 10px #ffffff, 0 0 18px var(--accent)';
          setTimeout(function () {
            \u76EE\u680720181.style.color = \u672C\u5730\u503C20180;
            \u76EE\u680720181.style.textShadow = '';
          }, 200);
        }
      }
    });
  }, 110);
}
async function \u68C0\u67E5\u7CFB\u7EDF\u72B6\u6001() {
  try {
    const \u4E91\u5899\u72B6\u6001 = document.getElementById('cfStatus');
    const \u5730\u533A\u72B6\u6001 = document.getElementById('regionStatus');
    const \u503C\u503C20179 = document.getElementById('geoInfo');
    const \u5907\u7528\u72B6\u6001 = document.getElementById('backupStatus');
    const \u5F53\u524D\u5730\u5740 = document.getElementById('currentIP');
    const \u5730\u533A\u503C = document.getElementById('regionMatch');

    // \u83B7\u53D6\u5F53\u524D\u8BED\u8A00\u8BBE\u7F6E\uFF08\u4F18\u5148\u4ECECookie/localStorage\u8BFB\u53D6\uFF09
    function \u83B7\u53D6\u51ED\u636E20178(\u540D\u79F020177) {
      const \u503C20176 = '; ' + document.cookie;
      const \u90E8\u5206\u5217\u886820175 = \u503C20176.split('; ' + \u540D\u79F020177 + '=');
      if (\u90E8\u5206\u5217\u886820175.length === 2) return \u90E8\u5206\u5217\u886820175.pop().split(';').shift();
      return null;
    }
    const \u6D4F\u89C8\u5668\u8BED\u8A0020174 = navigator.language || navigator.userLanguage || '';
    const \u5DF2\u4FDD\u5B58\u8BED\u8A0020173 = localStorage.getItem('preferredLanguage') || \u83B7\u53D6\u51ED\u636E20178('preferredLanguage');
    let \u662F\u5426\u503C20172 = false;
    if (\u5DF2\u4FDD\u5B58\u8BED\u8A0020173 === 'fa' || \u5DF2\u4FDD\u5B58\u8BED\u8A0020173 === 'fa-IR') {
      \u662F\u5426\u503C20172 = true;
    } else if (\u5DF2\u4FDD\u5B58\u8BED\u8A0020173 === 'zh' || \u5DF2\u4FDD\u5B58\u8BED\u8A0020173 === 'zh-CN') {
      \u662F\u5426\u503C20172 = false;
    } else {
      \u662F\u5426\u503C20172 = \u6D4F\u89C8\u5668\u8BED\u8A0020174.includes('fa') || \u6D4F\u89C8\u5668\u8BED\u8A0020174.includes('fa-IR');
    }
    const \u672C\u5730\u503C20171 = {
      zh: {
        workerRegion: 'Worker\u5730\u533A: ',
        detectionMethod: '\u68C0\u6D4B\u65B9\u5F0F: ',
        proxyIPStatus: '${\u89E3\u780164("UHJveHlJUOeKtuaAgTog")}',
        currentIP: '\u5F53\u524D\u4F7F\u7528IP: ',
        regionMatch: '\u5730\u533A\u5339\u914D: ',
        regionNames: {
          'CF': '${\u89E3\u780164("8J+MkCDlrpjmlrnnm7Tov54=")}',
          'HK': '\u{1F1F0} \u9999\u6E2F',
          'US': '\u{1F1F8} \u7F8E\u56FD',
          'SG': '\u{1F1EC} \u65B0\u52A0\u5761',
          'JP': '\u{1F1F5} \u65E5\u672C',
          'KR': '\u{1F1F7} \u97E9\u56FD',
          'DE': '\u{1F1EA} \u5FB7\u56FD',
          'SE': '\u{1F1EA} \u745E\u5178',
          'NL': '\u{1F1F1} \u8377\u5170',
          'FI': '\u{1F1EE} \u82AC\u5170',
          'GB': '\u{1F1E7} \u82F1\u56FD'
        },
        customIPMode: '${\u89E3\u780164("6Ieq5a6a5LmJUHJveHlJUOaooeW8jyAocOWPmOmHj+WQr+eUqCk=")}',
        customIPModeDesc: '\u81EA\u5B9A\u4E49IP\u6A21\u5F0F (\u5DF2\u7981\u7528\u5730\u533A\u5339\u914D)',
        usingCustomProxyIP: '${\u89E3\u780164("5L2/55So6Ieq5a6a5LmJUHJveHlJUDog")}',
        customIPConfig: ' (p\u53D8\u91CF\u914D\u7F6E)',
        customIPModeDisabled: '\u81EA\u5B9A\u4E49IP\u6A21\u5F0F\uFF0C\u5730\u533A\u9009\u62E9\u5DF2\u7981\u7528',
        manualRegion: '\u624B\u52A8\u6307\u5B9A\u5730\u533A',
        manualRegionDesc: ' (\u624B\u52A8\u6307\u5B9A)',
        proxyIPAvailable: '${\u89E3\u780164("MTAvMTAg5Y+v55SoIChQcm94eUlQ5Z+f5ZCN6aKE6K6+5Y+v55SoKQ==")}',
        smartSelection: '\u667A\u80FD\u5C31\u8FD1\u9009\u62E9\u4E2D',
        sameRegionIP: '\u540C\u5730\u533AIP\u53EF\u7528 (1\u4E2A)',
        cloudflareDetection: '${\u89E3\u780164("5a6Y5pa555u06L+e")}',
        detectionFailed: '\u68C0\u6D4B\u5931\u8D25',
        unknown: '\u672A\u77E5'
      },
      fa: {
        workerRegion: '\u0645\u0646\u0637\u0642\u0647 Worker: ',
        detectionMethod: '\u0631\u0648\u0634 \u062A\u0634\u062E\u06CC\u0635: ',
        proxyIPStatus: '${\u89E3\u780164("2YjYtti524zYqiBQcm94eUlQOiA=")}',
        currentIP: 'IP \u0641\u0639\u0644\u06CC: ',
        regionMatch: '\u062A\u0637\u0628\u06CC\u0642 \u0645\u0646\u0637\u0642\u0647: ',
        regionNames: {
          'CF': '\u0645\u0633\u062A\u0642\u06CC\u0645 \u0631\u0633\u0645\u06CC',
          'HK': '\u{1F1F0} \u0647\u0646\u06AF \u06A9\u0646\u06AF',
          'US': '\u{1F1F8} \u0622\u0645\u0631\u06CC\u06A9\u0627',
          'SG': '\u{1F1EC} \u0633\u0646\u06AF\u0627\u067E\u0648\u0631',
          'JP': '\u{1F1F5} \u0698\u0627\u067E\u0646',
          'KR': '\u{1F1F7} \u06A9\u0631\u0647 \u062C\u0646\u0648\u0628\u06CC',
          'DE': '\u{1F1EA} \u0622\u0644\u0645\u0627\u0646',
          'SE': '\u{1F1EA} \u0633\u0648\u0626\u062F',
          'NL': '\u{1F1F1} \u0647\u0644\u0646\u062F',
          'FI': '\u{1F1EE} \u0641\u0646\u0644\u0627\u0646\u062F',
          'GB': '\u{1F1E7} \u0628\u0631\u06CC\u062A\u0627\u0646\u06CC\u0627'
        },
        customIPMode: '${\u89E3\u780164("2K3Yp9mE2KogUHJveHlJUCDYs9mB2KfYsdi024wgKNmF2KrYutuM2LEgcCDZgdi52KfZhCDYp9iz2Kop")}',
        customIPModeDesc: '\u062D\u0627\u0644\u062A IP \u0633\u0641\u0627\u0631\u0634\u06CC (\u062A\u0637\u0628\u06CC\u0642 \u0645\u0646\u0637\u0642\u0647 \u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u0627\u0633\u062A)',
        usingCustomProxyIP: '${\u89E3\u780164("2KfYs9iq2YHYp9iv2Ycg2KfYsiBQcm94eUlQINiz2YHYp9ix2LTbjDog")}',
        customIPConfig: ' (\u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0645\u062A\u063A\u06CC\u0631 p)',
        customIPModeDisabled: '\u062D\u0627\u0644\u062A IP \u0633\u0641\u0627\u0631\u0634\u06CC\u060C \u0627\u0646\u062A\u062E\u0627\u0628 \u0645\u0646\u0637\u0642\u0647 \u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u0627\u0633\u062A',
        manualRegion: '\u062A\u0639\u06CC\u06CC\u0646 \u0645\u0646\u0637\u0642\u0647 \u062F\u0633\u062A\u06CC',
        manualRegionDesc: ' (\u062A\u0639\u06CC\u06CC\u0646 \u062F\u0633\u062A\u06CC)',
        proxyIPAvailable: '${\u89E3\u780164("MTAvMTAg2K/YsSDYr9iz2KrYsdizICjYr9in2YXZhtmHINm+24zYtOKAjNmB2LHYtiBQcm94eUlQINiv2LEg2K/Ys9iq2LHYsyDYp9iz2Kop")}',
        smartSelection: '\u0627\u0646\u062A\u062E\u0627\u0628 \u0647\u0648\u0634\u0645\u0646\u062F \u0646\u0632\u062F\u06CC\u06A9 \u062F\u0631 \u062D\u0627\u0644 \u0627\u0646\u062C\u0627\u0645 \u0627\u0633\u062A',
        sameRegionIP: 'IP \u0647\u0645\u200C\u0645\u0646\u0637\u0642\u0647 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0627\u0633\u062A (1)',
        cloudflareDetection: '\u0627\u062A\u0635\u0627\u0644 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0631\u0633\u0645\u06CC',
        detectionFailed: '\u062A\u0634\u062E\u06CC\u0635 \u0646\u0627\u0645\u0648\u0641\u0642',
        unknown: '\u0646\u0627\u0634\u0646\u0627\u062E\u062A\u0647'
      }
    };
    const \u7FFB\u8BD1\u503C20170 = \u672C\u5730\u503C20171[\u662F\u5426\u503C20172 ? 'fa' : 'zh'];
    let \u503C\u5730\u533A20169 = 'US'; // \u9ED8\u8BA4\u503C
    let \u662F\u5426\u81EA\u5B9A\u4E49\u5730\u5740\u503C = false;
    let \u662F\u5426\u624B\u52A8\u5730\u533A\u503C = false;
    try {
      const \u54CD\u5E9420168 = await fetch(window.CFNEW.apiBase + '/region');
      const \u6570\u636E20167 = await \u54CD\u5E9420168.json();
      if (\u6570\u636E20167.region === 'CUSTOM') {
        \u662F\u5426\u81EA\u5B9A\u4E49\u5730\u5740\u503C = true;
        \u503C\u5730\u533A20169 = 'CUSTOM';

        // \u83B7\u53D6\u81EA\u5B9A\u4E49IP\u7684\u8BE6\u7EC6\u4FE1\u606F
        const \u81EA\u5B9A\u4E49\u5730\u5740\u503C = \u6570\u636E20167.ci || \u7FFB\u8BD1\u503C20170.unknown;
        \u503C\u503C20179.innerHTML = \u7FFB\u8BD1\u503C20170.detectionMethod + '<span style="color: var(--warn);">' + \u7FFB\u8BD1\u503C20170.customIPMode + '</span>';
        \u5730\u533A\u72B6\u6001.innerHTML = \u7FFB\u8BD1\u503C20170.workerRegion + '<span style="color: var(--warn);">' + \u7FFB\u8BD1\u503C20170.customIPModeDesc + '</span>';

        // \u663E\u793A\u81EA\u5B9A\u4E49IP\u914D\u7F6E\u72B6\u6001\uFF0C\u5305\u542B\u5177\u4F53IP
        if (\u5907\u7528\u72B6\u6001) \u5907\u7528\u72B6\u6001.innerHTML = \u7FFB\u8BD1\u503C20170.proxyIPStatus + '<span style="color: var(--warn);">' + \u7FFB\u8BD1\u503C20170.usingCustomProxyIP + \u81EA\u5B9A\u4E49\u5730\u5740\u503C + '</span>';
        if (\u5F53\u524D\u5730\u5740) \u5F53\u524D\u5730\u5740.innerHTML = \u7FFB\u8BD1\u503C20170.currentIP + '<span style="color: var(--warn);">' + \u81EA\u5B9A\u4E49\u5730\u5740\u503C + \u7FFB\u8BD1\u503C20170.customIPConfig + '</span>';
        if (\u5730\u533A\u503C) \u5730\u533A\u503C.innerHTML = \u7FFB\u8BD1\u503C20170.regionMatch + '<span style="color: var(--warn);">' + \u7FFB\u8BD1\u503C20170.customIPModeDisabled + '</span>';
        return; // \u63D0\u524D\u8FD4\u56DE\uFF0C\u4E0D\u6267\u884C\u540E\u7EED\u7684\u5730\u533A\u5339\u914D\u903B\u8F91
      } else if (\u6570\u636E20167.detectionMethod === '\u624B\u52A8\u6307\u5B9A\u5730\u533A' || \u6570\u636E20167.detectionMethod === '\u062A\u0639\u06CC\u06CC\u0646 \u0645\u0646\u0637\u0642\u0647 \u062F\u0633\u062A\u06CC') {
        \u662F\u5426\u624B\u52A8\u5730\u533A\u503C = true;
        \u503C\u5730\u533A20169 = \u6570\u636E20167.region;
        \u503C\u503C20179.innerHTML = \u7FFB\u8BD1\u503C20170.detectionMethod + '<span style="color: var(--ok);">' + \u7FFB\u8BD1\u503C20170.manualRegion + '</span>';
        \u5730\u533A\u72B6\u6001.innerHTML = \u7FFB\u8BD1\u503C20170.workerRegion + '<span style="color: var(--ok);">' + \u7FFB\u8BD1\u503C20170.regionNames[\u503C\u5730\u533A20169] + \u7FFB\u8BD1\u503C20170.manualRegionDesc + '</span>';

        // \u663E\u793A\u914D\u7F6E\u72B6\u6001\u800C\u4E0D\u662F\u68C0\u6D4B\u72B6\u6001
        if (\u5907\u7528\u72B6\u6001) \u5907\u7528\u72B6\u6001.innerHTML = \u7FFB\u8BD1\u503C20170.proxyIPStatus + '<span style="color: var(--ok);">' + \u7FFB\u8BD1\u503C20170.proxyIPAvailable + '</span>';
        if (\u5F53\u524D\u5730\u5740) \u5F53\u524D\u5730\u5740.innerHTML = \u7FFB\u8BD1\u503C20170.currentIP + '<span style="color: var(--ok);">' + \u7FFB\u8BD1\u503C20170.smartSelection + '</span>';
        if (\u5730\u533A\u503C) \u5730\u533A\u503C.innerHTML = \u7FFB\u8BD1\u503C20170.regionMatch + '<span style="color: var(--ok);">' + \u7FFB\u8BD1\u503C20170.sameRegionIP + '</span>';
        return; // \u63D0\u524D\u8FD4\u56DE\uFF0C\u4E0D\u6267\u884C\u540E\u7EED\u7684\u5730\u533A\u5339\u914D\u903B\u8F91
      } else if (\u6570\u636E20167.region && \u7FFB\u8BD1\u503C20170.regionNames[\u6570\u636E20167.region]) {
        \u503C\u5730\u533A20169 = \u6570\u636E20167.region;
      }
      \u503C\u503C20179.innerHTML = \u7FFB\u8BD1\u503C20170.detectionMethod + '<span style="color: var(--ok);">' + \u7FFB\u8BD1\u503C20170.cloudflareDetection + '</span>';
    } catch (\u4E8B\u4EF6\u503C20166) {
      \u503C\u503C20179.innerHTML = \u7FFB\u8BD1\u503C20170.detectionMethod + '<span style="color: var(--danger);">' + \u7FFB\u8BD1\u503C20170.detectionFailed + '</span>';
    }
    \u5730\u533A\u72B6\u6001.innerHTML = \u7FFB\u8BD1\u503C20170.workerRegion + '<span style="color: var(--ok);">' + \u7FFB\u8BD1\u503C20170.regionNames[\u503C\u5730\u533A20169] + '</span>';

    // \u76F4\u63A5\u663E\u793A\u914D\u7F6E\u72B6\u6001\uFF0C\u4E0D\u518D\u8FDB\u884C\u68C0\u6D4B
    if (\u5907\u7528\u72B6\u6001) {
      \u5907\u7528\u72B6\u6001.innerHTML = \u7FFB\u8BD1\u503C20170.proxyIPStatus + '<span style="color: var(--ok);">' + \u7FFB\u8BD1\u503C20170.proxyIPAvailable + '</span>';
    }
    if (\u5F53\u524D\u5730\u5740) {
      \u5F53\u524D\u5730\u5740.innerHTML = \u7FFB\u8BD1\u503C20170.currentIP + '<span style="color: var(--ok);">' + \u7FFB\u8BD1\u503C20170.smartSelection + '</span>';
    }
    if (\u5730\u533A\u503C) {
      \u5730\u533A\u503C.innerHTML = \u7FFB\u8BD1\u503C20170.regionMatch + '<span style="color: var(--ok);">' + \u7FFB\u8BD1\u503C20170.sameRegionIP + '</span>';
    }
  } catch (\u9519\u8BEF20165) {
    function \u83B7\u53D6\u51ED\u636E20164(\u540D\u79F020163) {
      const \u503C20162 = '; ' + document.cookie;
      const \u90E8\u5206\u5217\u886820161 = \u503C20162.split('; ' + \u540D\u79F020163 + '=');
      if (\u90E8\u5206\u5217\u886820161.length === 2) return \u90E8\u5206\u5217\u886820161.pop().split(';').shift();
      return null;
    }
    const \u6D4F\u89C8\u5668\u8BED\u8A0020160 = navigator.language || navigator.userLanguage || '';
    const \u5DF2\u4FDD\u5B58\u8BED\u8A0020159 = localStorage.getItem('preferredLanguage') || \u83B7\u53D6\u51ED\u636E20164('preferredLanguage');
    let \u662F\u5426\u503C20158 = false;
    if (\u5DF2\u4FDD\u5B58\u8BED\u8A0020159 === 'fa' || \u5DF2\u4FDD\u5B58\u8BED\u8A0020159 === 'fa-IR') {
      \u662F\u5426\u503C20158 = true;
    } else {
      \u662F\u5426\u503C20158 = \u6D4F\u89C8\u5668\u8BED\u8A0020160.includes('fa') || \u6D4F\u89C8\u5668\u8BED\u8A0020160.includes('fa-IR');
    }
    const \u672C\u5730\u503C20157 = {
      zh: {
        workerRegion: 'Worker\u5730\u533A: ',
        detectionMethod: '\u68C0\u6D4B\u65B9\u5F0F: ',
        proxyIPStatus: '${\u89E3\u780164("UHJveHlJUOeKtuaAgTog")}',
        currentIP: '\u5F53\u524D\u4F7F\u7528IP: ',
        regionMatch: '\u5730\u533A\u5339\u914D: ',
        detectionFailed: '\u68C0\u6D4B\u5931\u8D25'
      },
      fa: {
        workerRegion: '\u0645\u0646\u0637\u0642\u0647 Worker: ',
        detectionMethod: '\u0631\u0648\u0634 \u062A\u0634\u062E\u06CC\u0635: ',
        proxyIPStatus: '${\u89E3\u780164("2YjYtti524zYqiBQcm94eUlQOiA=")}',
        currentIP: 'IP \u0641\u0639\u0644\u06CC: ',
        regionMatch: '\u062A\u0637\u0628\u06CC\u0642 \u0645\u0646\u0637\u0642\u0647: ',
        detectionFailed: '\u062A\u0634\u062E\u06CC\u0635 \u0646\u0627\u0645\u0648\u0641\u0642'
      }
    };
    const \u7FFB\u8BD1\u503C20156 = \u672C\u5730\u503C20157[\u662F\u5426\u503C20158 ? 'fa' : 'zh'];
    document.getElementById('regionStatus').innerHTML = \u7FFB\u8BD1\u503C20156.workerRegion + '<span style="color: var(--danger);">' + \u7FFB\u8BD1\u503C20156.detectionFailed + '</span>';
    document.getElementById('geoInfo').innerHTML = \u7FFB\u8BD1\u503C20156.detectionMethod + '<span style="color: var(--danger);">' + \u7FFB\u8BD1\u503C20156.detectionFailed + '</span>';
    document.getElementById('backupStatus').innerHTML = \u7FFB\u8BD1\u503C20156.proxyIPStatus + '<span style="color: var(--danger);">' + \u7FFB\u8BD1\u503C20156.detectionFailed + '</span>';
    document.getElementById('currentIP').innerHTML = \u7FFB\u8BD1\u503C20156.currentIP + '<span style="color: var(--danger);">' + \u7FFB\u8BD1\u503C20156.detectionFailed + '</span>';
    document.getElementById('regionMatch').innerHTML = \u7FFB\u8BD1\u503C20156.regionMatch + '<span style="color: var(--danger);">' + \u7FFB\u8BD1\u503C20156.detectionFailed + '</span>';
  }
}
async function \u6D4B\u8BD5\u63A5\u53E3() {
  try {
    function \u83B7\u53D6\u51ED\u636E20155(\u540D\u79F020154) {
      const \u503C20153 = '; ' + document.cookie;
      const \u90E8\u5206\u5217\u886820152 = \u503C20153.split('; ' + \u540D\u79F020154 + '=');
      if (\u90E8\u5206\u5217\u886820152.length === 2) return \u90E8\u5206\u5217\u886820152.pop().split(';').shift();
      return null;
    }
    const \u6D4F\u89C8\u5668\u8BED\u8A0020151 = navigator.language || navigator.userLanguage || '';
    const \u5DF2\u4FDD\u5B58\u8BED\u8A0020150 = localStorage.getItem('preferredLanguage') || \u83B7\u53D6\u51ED\u636E20155('preferredLanguage');
    let \u662F\u5426\u503C20149 = false;
    if (\u5DF2\u4FDD\u5B58\u8BED\u8A0020150 === 'fa' || \u5DF2\u4FDD\u5B58\u8BED\u8A0020150 === 'fa-IR') {
      \u662F\u5426\u503C20149 = true;
    } else {
      \u662F\u5426\u503C20149 = \u6D4F\u89C8\u5668\u8BED\u8A0020151.includes('fa') || \u6D4F\u89C8\u5668\u8BED\u8A0020151.includes('fa-IR');
    }
    const \u672C\u5730\u503C20148 = {
      zh: {
        apiTestResult: 'API\u68C0\u6D4B\u7ED3\u679C: ',
        apiTestTime: '\u68C0\u6D4B\u65F6\u95F4: ',
        apiTestFailed: 'API\u68C0\u6D4B\u5931\u8D25: ',
        unknownError: '\u672A\u77E5\u9519\u8BEF',
        apiTestError: 'API\u6D4B\u8BD5\u5931\u8D25: '
      },
      fa: {
        apiTestResult: '\u0646\u062A\u06CC\u062C\u0647 \u062A\u0634\u062E\u06CC\u0635 API: ',
        apiTestTime: '\u0632\u0645\u0627\u0646 \u062A\u0634\u062E\u06CC\u0635: ',
        apiTestFailed: '\u062A\u0634\u062E\u06CC\u0635 API \u0646\u0627\u0645\u0648\u0641\u0642: ',
        unknownError: '\u062E\u0637\u0627\u06CC \u0646\u0627\u0634\u0646\u0627\u062E\u062A\u0647',
        apiTestError: '\u062A\u0633\u062A API \u0646\u0627\u0645\u0648\u0641\u0642: '
      }
    };
    const \u7FFB\u8BD1\u503C20147 = \u672C\u5730\u503C20148[\u662F\u5426\u503C20149 ? 'fa' : 'zh'];
    const \u54CD\u5E9420146 = await fetch(window.CFNEW.apiBase + '/test-api');
    const \u6570\u636E20145 = await \u54CD\u5E9420146.json();
    if (\u6570\u636E20145.detectedRegion) {
      \u663E\u793A\u63D0\u793A(\u7FFB\u8BD1\u503C20147.apiTestResult + \u6570\u636E20145.detectedRegion + '\\n' + \u7FFB\u8BD1\u503C20147.apiTestTime + \u6570\u636E20145.timestamp, 'info', {
        duration: 5000
      });
    } else {
      \u663E\u793A\u63D0\u793A(\u7FFB\u8BD1\u503C20147.apiTestFailed + (\u6570\u636E20145.error || \u7FFB\u8BD1\u503C20147.unknownError), 'error', {
        duration: 4500
      });
    }
  } catch (\u9519\u8BEF20144) {
    function \u83B7\u53D6\u51ED\u636E20143(\u540D\u79F020142) {
      const \u503C20141 = '; ' + document.cookie;
      const \u90E8\u5206\u5217\u886820140 = \u503C20141.split('; ' + \u540D\u79F020142 + '=');
      if (\u90E8\u5206\u5217\u886820140.length === 2) return \u90E8\u5206\u5217\u886820140.pop().split(';').shift();
      return null;
    }
    const \u6D4F\u89C8\u5668\u8BED\u8A0020139 = navigator.language || navigator.userLanguage || '';
    const \u5DF2\u4FDD\u5B58\u8BED\u8A0020138 = localStorage.getItem('preferredLanguage') || \u83B7\u53D6\u51ED\u636E20143('preferredLanguage');
    let \u662F\u5426\u503C20137 = false;
    if (\u5DF2\u4FDD\u5B58\u8BED\u8A0020138 === 'fa' || \u5DF2\u4FDD\u5B58\u8BED\u8A0020138 === 'fa-IR') {
      \u662F\u5426\u503C20137 = true;
    } else {
      \u662F\u5426\u503C20137 = \u6D4F\u89C8\u5668\u8BED\u8A0020139.includes('fa') || \u6D4F\u89C8\u5668\u8BED\u8A0020139.includes('fa-IR');
    }
    const \u672C\u5730\u503C20136 = {
      zh: {
        apiTestError: 'API\u6D4B\u8BD5\u5931\u8D25: '
      },
      fa: {
        apiTestError: '\u062A\u0633\u062A API \u0646\u0627\u0645\u0648\u0641\u0642: '
      }
    };
    const \u7FFB\u8BD1\u503C20135 = \u672C\u5730\u503C20136[\u662F\u5426\u503C20137 ? 'fa' : 'zh'];
    \u663E\u793A\u63D0\u793A(\u7FFB\u8BD1\u503C20135.apiTestError + \u9519\u8BEF20144.message, 'error', {
      duration: 4500
    });
  }
}

// \u914D\u7F6E\u7BA1\u7406\u76F8\u5173\u51FD\u6570
async function \u68C0\u67E5\u952E\u503C\u72B6\u6001() {
  const \u63A5\u53E3\u7F51\u574020134 = window.CFNEW.apiBase + '/api/config';
  try {
    const \u54CD\u5E9420133 = await fetch(\u63A5\u53E3\u7F51\u574020134);
    function \u83B7\u53D6\u51ED\u636E20132(\u540D\u79F020131) {
      const \u503C20130 = '; ' + document.cookie;
      const \u90E8\u5206\u5217\u886820129 = \u503C20130.split('; ' + \u540D\u79F020131 + '=');
      if (\u90E8\u5206\u5217\u886820129.length === 2) return \u90E8\u5206\u5217\u886820129.pop().split(';').shift();
      return null;
    }
    const \u6D4F\u89C8\u5668\u8BED\u8A0020128 = navigator.language || navigator.userLanguage || '';
    const \u5DF2\u4FDD\u5B58\u8BED\u8A0020127 = localStorage.getItem('preferredLanguage') || \u83B7\u53D6\u51ED\u636E20132('preferredLanguage');
    let \u662F\u5426\u503C20126 = false;
    if (\u5DF2\u4FDD\u5B58\u8BED\u8A0020127 === 'fa' || \u5DF2\u4FDD\u5B58\u8BED\u8A0020127 === 'fa-IR') {
      \u662F\u5426\u503C20126 = true;
    } else {
      \u662F\u5426\u503C20126 = \u6D4F\u89C8\u5668\u8BED\u8A0020128.includes('fa') || \u6D4F\u89C8\u5668\u8BED\u8A0020128.includes('fa-IR');
    }
    const \u672C\u5730\u503C20125 = {
      zh: {
        kvDisabled: 'KV\u5B58\u50A8\u672A\u542F\u7528\u6216\u672A\u914D\u7F6E',
        kvNotConfigured: 'KV\u5B58\u50A8\u672A\u914D\u7F6E\uFF0C\u65E0\u6CD5\u4F7F\u7528\u914D\u7F6E\u7BA1\u7406\u529F\u80FD\u3002\\n\\n\u8BF7\u5728Cloudflare Workers\u4E2D:\\n1. \u521B\u5EFAKV\u547D\u540D\u7A7A\u95F4\\n2. \u7ED1\u5B9A\u73AF\u5883\u53D8\u91CF C\\n3. \u91CD\u65B0\u90E8\u7F72\u4EE3\u7801',
        kvNotEnabled: 'KV\u5B58\u50A8\u672A\u914D\u7F6E',
        kvEnabled: 'KV\u5B58\u50A8\u5DF2\u542F\u7528\uFF0C\u53EF\u4EE5\u4F7F\u7528\u914D\u7F6E\u7BA1\u7406\u529F\u80FD',
        kvCheckFailed: 'KV\u5B58\u50A8\u68C0\u6D4B\u5931\u8D25',
        kvCheckFailedFormat: 'KV\u5B58\u50A8\u68C0\u6D4B\u5931\u8D25: \u54CD\u5E94\u683C\u5F0F\u9519\u8BEF',
        kvCheckFailedStatus: 'KV\u5B58\u50A8\u68C0\u6D4B\u5931\u8D25 - \u72B6\u6001\u7801: ',
        kvCheckFailedError: 'KV\u5B58\u50A8\u68C0\u6D4B\u5931\u8D25 - \u9519\u8BEF: '
      },
      fa: {
        kvDisabled: '\u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u0641\u0639\u0627\u0644 \u0646\u06CC\u0633\u062A \u06CC\u0627 \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0646\u0634\u062F\u0647 \u0627\u0633\u062A',
        kvNotConfigured: '\u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0646\u0634\u062F\u0647 \u0627\u0633\u062A\u060C \u0646\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u06CC\u062F \u0627\u0632 \u0639\u0645\u0644\u06A9\u0631\u062F \u0645\u062F\u06CC\u0631\u06CC\u062A \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC\u062F.\\n\\n\u0644\u0637\u0641\u0627 \u062F\u0631 Cloudflare Workers:\\n1. \u0641\u0636\u0627\u06CC \u0646\u0627\u0645 KV \u0627\u06CC\u062C\u0627\u062F \u06A9\u0646\u06CC\u062F\\n2. \u0645\u062A\u063A\u06CC\u0631 \u0645\u062D\u06CC\u0637\u06CC C \u0631\u0627 \u067E\u06CC\u0648\u0646\u062F \u062F\u0647\u06CC\u062F\\n3. \u06A9\u062F \u0631\u0627 \u062F\u0648\u0628\u0627\u0631\u0647 \u0645\u0633\u062A\u0642\u0631 \u06A9\u0646\u06CC\u062F',
        kvNotEnabled: '\u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0646\u0634\u062F\u0647 \u0627\u0633\u062A',
        kvEnabled: '\u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u0641\u0639\u0627\u0644 \u0627\u0633\u062A\u060C \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u06CC\u062F \u0627\u0632 \u0645\u062F\u06CC\u0631\u06CC\u062A \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC\u062F',
        kvCheckFailed: '\u0628\u0631\u0631\u0633\u06CC \u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u0646\u0627\u0645\u0648\u0641\u0642',
        kvCheckFailedFormat: '\u0628\u0631\u0631\u0633\u06CC \u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u0646\u0627\u0645\u0648\u0641\u0642: \u062E\u0637\u0627\u06CC \u0641\u0631\u0645\u062A \u067E\u0627\u0633\u062E',
        kvCheckFailedStatus: '\u0628\u0631\u0631\u0633\u06CC \u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u0646\u0627\u0645\u0648\u0641\u0642 - \u06A9\u062F \u0648\u0636\u0639\u06CC\u062A: ',
        kvCheckFailedError: '\u0628\u0631\u0631\u0633\u06CC \u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u0646\u0627\u0645\u0648\u0641\u0642 - \u062E\u0637\u0627: '
      }
    };
    const \u7FFB\u8BD1\u503C20124 = \u672C\u5730\u503C20125[\u662F\u5426\u503C20126 ? 'fa' : 'zh'];
    if (\u54CD\u5E9420133.status === 503) {
      // KV\u672A\u914D\u7F6E
      document.getElementById('kvStatus').innerHTML = '<span style="color: var(--warn);">' + \u7FFB\u8BD1\u503C20124.kvDisabled + '</span>';
      document.getElementById('configCard').style.display = 'block';
      document.getElementById('currentConfig').textContent = \u7FFB\u8BD1\u503C20124.kvNotConfigured;
    } else if (\u54CD\u5E9420133.ok) {
      try {
        const \u6570\u636E20123 = await \u54CD\u5E9420133.json();

        // \u68C0\u67E5\u54CD\u5E94\u662F\u5426\u5305\u542BKV\u914D\u7F6E\u4FE1\u606F
        if (\u6570\u636E20123 && \u6570\u636E20123.kvEnabled === true) {
          document.getElementById('kvStatus').innerHTML = '<span style="color: var(--ok);">' + \u7FFB\u8BD1\u503C20124.kvEnabled + '</span>';
          document.getElementById('configContent').style.display = 'block';
          document.getElementById('configCard').style.display = 'block';
          await \u52A0\u8F7D\u5F53\u524D\u914D\u7F6E();
        } else {
          document.getElementById('kvStatus').innerHTML = '<span style="color: var(--warn);">' + \u7FFB\u8BD1\u503C20124.kvDisabled + '</span>';
          document.getElementById('configCard').style.display = 'block';
          document.getElementById('currentConfig').textContent = \u7FFB\u8BD1\u503C20124.kvNotEnabled;
        }
      } catch (\u6570\u636E\u5BF9\u8C61\u9519\u8BEF) {
        document.getElementById('kvStatus').innerHTML = '<span style="color: var(--warn);">' + \u7FFB\u8BD1\u503C20124.kvCheckFailed + '</span>';
        document.getElementById('configCard').style.display = 'block';
        document.getElementById('currentConfig').textContent = \u7FFB\u8BD1\u503C20124.kvCheckFailedFormat;
      }
    } else {
      document.getElementById('kvStatus').innerHTML = '<span style="color: var(--warn);">' + \u7FFB\u8BD1\u503C20124.kvDisabled + '</span>';
      document.getElementById('configCard').style.display = 'block';
      document.getElementById('currentConfig').textContent = \u7FFB\u8BD1\u503C20124.kvCheckFailedStatus + \u54CD\u5E9420133.status;
    }
  } catch (\u9519\u8BEF20122) {
    function \u83B7\u53D6\u51ED\u636E(\u540D\u79F0) {
      const \u503C20121 = '; ' + document.cookie;
      const \u90E8\u5206\u5217\u886820120 = \u503C20121.split('; ' + \u540D\u79F0 + '=');
      if (\u90E8\u5206\u5217\u886820120.length === 2) return \u90E8\u5206\u5217\u886820120.pop().split(';').shift();
      return null;
    }
    const \u6D4F\u89C8\u5668\u8BED\u8A00 = navigator.language || navigator.userLanguage || '';
    const \u5DF2\u4FDD\u5B58\u8BED\u8A00 = localStorage.getItem('preferredLanguage') || \u83B7\u53D6\u51ED\u636E('preferredLanguage');
    let \u662F\u5426\u503C = false;
    if (\u5DF2\u4FDD\u5B58\u8BED\u8A00 === 'fa' || \u5DF2\u4FDD\u5B58\u8BED\u8A00 === 'fa-IR') {
      \u662F\u5426\u503C = true;
    } else {
      \u662F\u5426\u503C = \u6D4F\u89C8\u5668\u8BED\u8A00.includes('fa') || \u6D4F\u89C8\u5668\u8BED\u8A00.includes('fa-IR');
    }
    const \u672C\u5730\u503C20119 = {
      zh: {
        kvDisabled: 'KV\u5B58\u50A8\u672A\u542F\u7528\u6216\u672A\u914D\u7F6E',
        kvCheckFailedError: 'KV\u5B58\u50A8\u68C0\u6D4B\u5931\u8D25 - \u9519\u8BEF: '
      },
      fa: {
        kvDisabled: '\u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u0641\u0639\u0627\u0644 \u0646\u06CC\u0633\u062A \u06CC\u0627 \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0646\u0634\u062F\u0647 \u0627\u0633\u062A',
        kvCheckFailedError: '\u0628\u0631\u0631\u0633\u06CC \u0630\u062E\u06CC\u0631\u0647\u200C\u0633\u0627\u0632\u06CC KV \u0646\u0627\u0645\u0648\u0641\u0642 - \u062E\u0637\u0627: '
      }
    };
    const \u7FFB\u8BD1\u503C20118 = \u672C\u5730\u503C20119[\u662F\u5426\u503C ? 'fa' : 'zh'];
    document.getElementById('kvStatus').innerHTML = '<span style="color: var(--warn);">' + \u7FFB\u8BD1\u503C20118.kvDisabled + '</span>';
    document.getElementById('configCard').style.display = 'block';
    document.getElementById('currentConfig').textContent = \u7FFB\u8BD1\u503C20118.kvCheckFailedError + \u9519\u8BEF20122.message;
  }
}
function \u8BFB\u53D6\u5B57\u6BB5\u503C(\u6807\u8BC6) {
  const \u5143\u7D20 = document.getElementById(\u6807\u8BC6);
  return \u5143\u7D20 ? \u5143\u7D20.value : '';
}

function \u5199\u5165\u5B57\u6BB5\u503C(\u6807\u8BC6, \u503C = '') {
  const \u5143\u7D20 = document.getElementById(\u6807\u8BC6);
  if (\u5143\u7D20) \u5143\u7D20.value = \u503C || '';
}

function \u662F\u5426\u5F00\u5173\u542F\u7528(\u503C, \u9ED8\u8BA4\u542F\u7528 = false) {
  if (\u503C === undefined || \u503C === null || \u503C === '') return \u9ED8\u8BA4\u542F\u7528;
  if (\u503C === true || \u503C === false) return \u503C;
  const \u6587\u672C = String(\u503C).trim().toLowerCase();
  if (\u6587\u672C === 'yes' || \u6587\u672C === 'true' || \u6587\u672C === '1' || \u6587\u672C === 'on') return true;
  if (\u6587\u672C === 'no' || \u6587\u672C === 'false' || \u6587\u672C === '0' || \u6587\u672C === 'off') return false;
  return \u9ED8\u8BA4\u542F\u7528;
}

function \u5199\u5165\u5F00\u5173\u503C(\u6807\u8BC6, \u503C, \u9ED8\u8BA4\u542F\u7528 = false) {
  const \u5143\u7D20 = document.getElementById(\u6807\u8BC6);
  if (\u5143\u7D20) \u5143\u7D20.checked = \u662F\u5426\u5F00\u5173\u542F\u7528(\u503C, \u9ED8\u8BA4\u542F\u7528);
}

function \u8BFB\u53D6\u5F00\u5173\u503C(\u6807\u8BC6, \u9ED8\u8BA4\u542F\u7528 = false) {
  const \u5143\u7D20 = document.getElementById(\u6807\u8BC6);
  if (!\u5143\u7D20) return \u9ED8\u8BA4\u542F\u7528 ? 'yes' : 'no';
  return \u5143\u7D20.checked ? 'yes' : 'no';
}

function \u540C\u6B65\u534F\u8BAE\u754C\u9762\u72B6\u6001() {
  const \u660E\u6587\u5F00\u5173 = document.getElementById('ev');
  const \u6728\u9A6C\u5F00\u5173 = document.getElementById('et');
  const \u6269\u5C55\u5F00\u5173 = document.getElementById('ex');
  if (\u660E\u6587\u5F00\u5173 && \u6728\u9A6C\u5F00\u5173 && \u6269\u5C55\u5F00\u5173 && !\u660E\u6587\u5F00\u5173.checked && !\u6728\u9A6C\u5F00\u5173.checked && !\u6269\u5C55\u5F00\u5173.checked) {
    \u660E\u6587\u5F00\u5173.checked = true;
  }
}

function \u540C\u6B65\u8054\u52A8\u754C\u9762\u72B6\u6001() {
  \u540C\u6B65\u534F\u8BAE\u754C\u9762\u72B6\u6001();
  const \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u590D\u9009\u6846 = document.getElementById('ech');
  const \u7AEF\u53E3\u63A7\u5236 = document.getElementById('portControl');
  if (\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u590D\u9009\u6846 && \u7AEF\u53E3\u63A7\u5236 && \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u590D\u9009\u6846.checked) {
    \u7AEF\u53E3\u63A7\u5236.value = 'yes';
  }
  \u66F4\u65B0\u8DEF\u5F84\u7C7B\u578B\u72B6\u6001(\u8BFB\u53D6\u5B57\u6BB5\u503C('customPath'));
  \u66F4\u65B0\u5DE5\u4F5C\u5668\u5730\u533A\u72B6\u6001();
}

const readPreferredSelection = ${parsePreferredSelection.toString()};
const writePreferredSelection = ${formatPreferredSelection.toString()};
const preferredCounts = ${JSON.stringify(preferredLimits)};

function \u8BFB\u53D6\u4F18\u9009\u6765\u6E90\u914D\u7F6E() {
  return writePreferredSelection(\u8BFB\u53D6\u5B57\u6BB5\u503C('preferredIpLimit'), \u8BFB\u53D6\u5B57\u6BB5\u503C('preferredDomainLimit'), \u8BFB\u53D6\u5B57\u6BB5\u503C('yxURL'));
}

function \u5E94\u7528\u914D\u7F6E\u5230\u754C\u9762(\u914D\u7F6E) {
  \u5199\u5165\u5B57\u6BB5\u503C('wkRegion', \u914D\u7F6E.wk);
  \u5199\u5165\u5F00\u5173\u503C('freeCpu', \u914D\u7F6E.freeCpu, false);
  \u5199\u5165\u5F00\u5173\u503C('ev', \u914D\u7F6E.ev, true);
  \u5199\u5165\u5F00\u5173\u503C('et', \u914D\u7F6E.et, false);
  \u5199\u5165\u5F00\u5173\u503C('ex', \u914D\u7F6E.ex, false);
  \u5199\u5165\u5F00\u5173\u503C('ech', \u914D\u7F6E.ech, false);
  \u5199\u5165\u5B57\u6BB5\u503C('tp', \u914D\u7F6E.tp);
  \u5199\u5165\u5B57\u6BB5\u503C('customDNS', \u914D\u7F6E.customDNS);
  \u5199\u5165\u5B57\u6BB5\u503C('customECHDomain', \u914D\u7F6E.customECHDomain);
  \u5199\u5165\u5B57\u6BB5\u503C('alpn', \u914D\u7F6E.alpn);
  \u5199\u5165\u5B57\u6BB5\u503C('scu', \u914D\u7F6E.scu);
  \u5199\u5165\u5F00\u5173\u503C('ena', \u914D\u7F6E.ena, false);
  \u5199\u5165\u5F00\u5173\u503C('jk', \u914D\u7F6E.jk, false);
  const \u5BB6\u5BBD\u6309\u94AE = document.getElementById('jkClientBtn');
  if (\u5BB6\u5BBD\u6309\u94AE) \u5BB6\u5BBD\u6309\u94AE.style.display = \u662F\u5426\u5F00\u5173\u542F\u7528(\u914D\u7F6E.jk, false) ? '' : 'none';
  \u5199\u5165\u5F00\u5173\u503C('epd', \u914D\u7F6E.epd, true);
  \u5199\u5165\u5F00\u5173\u503C('epi', \u914D\u7F6E.epi, true);
  \u5199\u5165\u5F00\u5173\u503C('egi', \u914D\u7F6E.egi, true);
  \u5199\u5165\u5F00\u5173\u503C('ipv4Enabled', \u914D\u7F6E.ipv4, true);
  \u5199\u5165\u5F00\u5173\u503C('ipv6Enabled', \u914D\u7F6E.ipv6, true);
  \u5199\u5165\u5F00\u5173\u503C('ispMobile', \u914D\u7F6E.ispMobile, true);
  \u5199\u5165\u5F00\u5173\u503C('ispUnicom', \u914D\u7F6E.ispUnicom, true);
  \u5199\u5165\u5F00\u5173\u503C('ispTelecom', \u914D\u7F6E.ispTelecom, true);
  \u5199\u5165\u5B57\u6BB5\u503C('customPath', \u914D\u7F6E.d);
  \u5199\u5165\u5B57\u6BB5\u503C('customIP', \u914D\u7F6E.p);
  \u5199\u5165\u5B57\u6BB5\u503C('yx', (\u914D\u7F6E.yx || '').split(/[,\\r\\n]+/).map(\u503C => \u503C.trim()).filter(Boolean).join('\\n'));
  const \u6765\u6E90 = readPreferredSelection(\u914D\u7F6E.yxURL, preferredCounts);
  \u5199\u5165\u5B57\u6BB5\u503C('preferredIpLimit', \u6765\u6E90.ip);
  \u5199\u5165\u5B57\u6BB5\u503C('preferredDomainLimit', \u6765\u6E90.domain);
  \u5199\u5165\u5B57\u6BB5\u503C('yxURL', \u6765\u6E90.urls);
  \u5199\u5165\u5B57\u6BB5\u503C('socksConfig', \u914D\u7F6E.s);
  \u5199\u5165\u5B57\u6BB5\u503C('customHomepage', \u914D\u7F6E.homepage);
  \u5199\u5165\u5B57\u6BB5\u503C('apiEnabled', \u914D\u7F6E.ae);
  \u5199\u5165\u5B57\u6BB5\u503C('regionMatching', \u914D\u7F6E.rm);
  \u5199\u5165\u5B57\u6BB5\u503C('downgradeControl', \u914D\u7F6E.qj);
  \u5199\u5165\u5B57\u6BB5\u503C('portControl', \u914D\u7F6E.dkby);
  \u5199\u5165\u5B57\u6BB5\u503C('preferredControl', \u914D\u7F6E.yxby);
  \u540C\u6B65\u8054\u52A8\u754C\u9762\u72B6\u6001();
}

function \u6536\u96C6\u754C\u9762\u914D\u7F6E() {
  const \u914D\u7F6E = {
    wk: \u8BFB\u53D6\u5B57\u6BB5\u503C('wkRegion'),
    freeCpu: \u8BFB\u53D6\u5F00\u5173\u503C('freeCpu', false),
    ev: \u8BFB\u53D6\u5F00\u5173\u503C('ev', true),
    et: \u8BFB\u53D6\u5F00\u5173\u503C('et', false),
    ex: \u8BFB\u53D6\u5F00\u5173\u503C('ex', false),
    ech: \u8BFB\u53D6\u5F00\u5173\u503C('ech', false),
    tp: \u8BFB\u53D6\u5B57\u6BB5\u503C('tp'),
    customDNS: \u8BFB\u53D6\u5B57\u6BB5\u503C('customDNS'),
    customECHDomain: \u8BFB\u53D6\u5B57\u6BB5\u503C('customECHDomain'),
    alpn: \u8BFB\u53D6\u5B57\u6BB5\u503C('alpn'),
    d: \u8BFB\u53D6\u5B57\u6BB5\u503C('customPath'),
    p: \u8BFB\u53D6\u5B57\u6BB5\u503C('customIP'),
    yx: \u8BFB\u53D6\u5B57\u6BB5\u503C('yx'),
    yxURL: \u8BFB\u53D6\u4F18\u9009\u6765\u6E90\u914D\u7F6E(),
    s: \u8BFB\u53D6\u5B57\u6BB5\u503C('socksConfig'),
    homepage: \u8BFB\u53D6\u5B57\u6BB5\u503C('customHomepage'),
    scu: \u8BFB\u53D6\u5B57\u6BB5\u503C('scu'),
    ena: \u8BFB\u53D6\u5F00\u5173\u503C('ena', false),
    jk: \u8BFB\u53D6\u5F00\u5173\u503C('jk', false),
    epd: \u8BFB\u53D6\u5F00\u5173\u503C('epd', true),
    epi: \u8BFB\u53D6\u5F00\u5173\u503C('epi', true),
    egi: \u8BFB\u53D6\u5F00\u5173\u503C('egi', true),
    ae: \u8BFB\u53D6\u5B57\u6BB5\u503C('apiEnabled'),
    rm: \u8BFB\u53D6\u5B57\u6BB5\u503C('regionMatching'),
    qj: \u8BFB\u53D6\u5B57\u6BB5\u503C('downgradeControl'),
    dkby: \u8BFB\u53D6\u5B57\u6BB5\u503C('portControl'),
    yxby: \u8BFB\u53D6\u5B57\u6BB5\u503C('preferredControl'),
    ipv4: \u8BFB\u53D6\u5F00\u5173\u503C('ipv4Enabled', true),
    ipv6: \u8BFB\u53D6\u5F00\u5173\u503C('ipv6Enabled', true),
    ispMobile: \u8BFB\u53D6\u5F00\u5173\u503C('ispMobile', true),
    ispUnicom: \u8BFB\u53D6\u5F00\u5173\u503C('ispUnicom', true),
    ispTelecom: \u8BFB\u53D6\u5F00\u5173\u503C('ispTelecom', true)
  };
  if (document.getElementById('freeCpu')?.disabled) delete \u914D\u7F6E.freeCpu;
  if (\u914D\u7F6E.ev === 'no' && \u914D\u7F6E.et === 'no' && \u914D\u7F6E.ex === 'no') {
    \u914D\u7F6E.ev = 'yes';
    \u5199\u5165\u5F00\u5173\u503C('ev', 'yes', true);
  }
  if (\u914D\u7F6E.ech === 'yes') {
    \u914D\u7F6E.dkby = 'yes';
    \u5199\u5165\u5B57\u6BB5\u503C('portControl', 'yes');
  }
  return \u914D\u7F6E;
}

async function \u52A0\u8F7D\u5F53\u524D\u914D\u7F6E() {
  const \u63A5\u53E3\u7F51\u574020117 = window.CFNEW.apiBase + '/api/config';
  try {
    const \u54CD\u5E9420116 = await fetch(\u63A5\u53E3\u7F51\u574020117);
    if (\u54CD\u5E9420116.status === 503) {
      document.getElementById('currentConfig').textContent = 'KV\u5B58\u50A8\u672A\u914D\u7F6E\uFF0C\u65E0\u6CD5\u52A0\u8F7D\u914D\u7F6E';
      return;
    }
    if (!\u54CD\u5E9420116.ok) {
      const \u9519\u8BEF\u6587\u672C20115 = await \u54CD\u5E9420116.text();
      document.getElementById('currentConfig').textContent = '\u52A0\u8F7D\u914D\u7F6E\u5931\u8D25: ' + \u9519\u8BEF\u6587\u672C20115;
      return;
    }
    const \u914D\u7F6E = await \u54CD\u5E9420116.json();

    // \u8FC7\u6EE4\u6389\u5165\u53E3\u9274\u6743\u4E0E KV \u72B6\u6001\u5B57\u6BB5\u3002
    const \u663E\u793A\u914D\u7F6E = {};
    for (const [\u952E20114, \u503C20113] of Object.entries(\u914D\u7F6E)) {
      if (\u952E20114 !== 'kvEnabled' && \u952E20114 !== 'uuid' && \u952E20114 !== 'coreVersion') {
        \u663E\u793A\u914D\u7F6E[\u952E20114] = \u503C20113;
      }
    }
    let \u914D\u7F6E\u6587\u672C = '\u5F53\u524D\u914D\u7F6E:\\n';
    if (Object.keys(\u663E\u793A\u914D\u7F6E).length === 0) {
      \u914D\u7F6E\u6587\u672C += '(\u6682\u65E0\u914D\u7F6E)';
    } else {
      for (const [\u952E, \u503C20112] of Object.entries(\u663E\u793A\u914D\u7F6E)) {
        \u914D\u7F6E\u6587\u672C += \u952E + ': ' + (\u503C20112 || '(\u672A\u8BBE\u7F6E)') + '\\n';
      }
    }
    document.getElementById('currentConfig').textContent = \u914D\u7F6E\u6587\u672C;

    \u5E94\u7528\u914D\u7F6E\u5230\u754C\u9762(\u914D\u7F6E);
  } catch (\u9519\u8BEF20111) {
    document.getElementById('currentConfig').textContent = '\u52A0\u8F7D\u914D\u7F6E\u5931\u8D25: ' + \u9519\u8BEF20111.message;
  }
}

// \u66F4\u65B0\u8DEF\u5F84\u7C7B\u578B\u663E\u793A
function \u66F4\u65B0\u8DEF\u5F84\u7C7B\u578B\u72B6\u6001(customPath) {
  const element = document.getElementById('pathTypeStatus');
  if (!element) return;
  element.replaceChildren();
  const configPath = document.createElement('div');
  configPath.textContent = '\u914D\u7F6E\u8DEF\u5F84\uFF1A' + (customPath || '/' + window.CFNEW.uuid);
  const label = document.createElement('div');
  label.textContent = '\u8BA2\u9605\u5730\u5740\uFF1A';
  const link = document.createElement('a');
  link.href = window.CFNEW.subUrl;
  link.textContent = window.CFNEW.subUrl;
  link.style.cssText = 'color:var(--accent);overflow-wrap:anywhere';
  label.append(link);
  element.append(configPath, label);
}
function \u66F4\u65B0\u5DE5\u4F5C\u5668\u5730\u533A\u72B6\u6001() {
  const \u81EA\u5B9A\u4E49\u5730\u5740\u8F93\u516520108 = document.getElementById('customIP');
  const \u503C\u5730\u533A = document.getElementById('wkRegion');
  const \u503C\u5730\u533A\u503C = document.getElementById('wkRegionHint');
  if (\u81EA\u5B9A\u4E49\u5730\u5740\u8F93\u516520108 && \u503C\u5730\u533A) {
    const \u662F\u5426\u6709\u81EA\u5B9A\u4E49\u5730\u5740 = \u81EA\u5B9A\u4E49\u5730\u5740\u8F93\u516520108.value.trim() !== '';
    \u503C\u5730\u533A.disabled = \u662F\u5426\u6709\u81EA\u5B9A\u4E49\u5730\u5740;

    // \u6DFB\u52A0\u89C6\u89C9\u53CD\u9988
    if (\u662F\u5426\u6709\u81EA\u5B9A\u4E49\u5730\u5740) {
      \u503C\u5730\u533A.style.opacity = '0.5';
      \u503C\u5730\u533A.style.cursor = 'not-allowed';
      \u503C\u5730\u533A.style.backgroundColor = 'var(--surface-2)';
      // \u663E\u793A\u63D0\u793A\u4FE1\u606F
      if (\u503C\u5730\u533A\u503C) {
        \u503C\u5730\u533A\u503C.style.display = 'block';
        \u503C\u5730\u533A\u503C.style.color = 'var(--warn)';
      }
    } else {
      \u503C\u5730\u533A.style.opacity = '1';
      \u503C\u5730\u533A.style.cursor = 'pointer';
      \u503C\u5730\u533A.style.backgroundColor = 'var(--field)';
      // \u9690\u85CF\u63D0\u793A\u4FE1\u606F
      if (\u503C\u5730\u533A\u503C) {
        \u503C\u5730\u533A\u503C.style.display = 'none';
      }
    }
  }
}
async function \u4FDD\u5B58\u914D\u7F6E(\u914D\u7F6E\u6570\u636E20107) {
  try {
    if (typeof \u914D\u7F6E\u6570\u636E20107.yx === 'string') \u914D\u7F6E\u6570\u636E20107 = { ...\u914D\u7F6E\u6570\u636E20107, yx: \u914D\u7F6E\u6570\u636E20107.yx.split(/[,\\r\\n]+/).map(\u503C => \u503C.trim()).filter(Boolean).join(',') };
    const \u54CD\u5E94 = await fetch(window.CFNEW.apiBase + '/api/config', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(\u914D\u7F6E\u6570\u636E20107)
    });
    let \u7ED3\u679C;
    try { \u7ED3\u679C = await \u54CD\u5E94.json(); } catch {
      throw new Error(\u54CD\u5E94.status === 413 ? '\u914D\u7F6E\u8FC7\u5927\uFF0C\u8BF7\u51CF\u5C11\u4F18\u9009\u6761\u76EE\u6216\u6539\u7528\u5217\u8868 URL' : '\u670D\u52A1\u5668\u54CD\u5E94\u683C\u5F0F\u5F02\u5E38\uFF08HTTP ' + \u54CD\u5E94.status + '\uFF09\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5');
    }
    if (!\u54CD\u5E94.ok || !\u7ED3\u679C || \u7ED3\u679C.success !== true) throw new Error(\u7ED3\u679C?.message || \u7ED3\u679C?.error || '\u4FDD\u5B58\u5931\u8D25\uFF08HTTP ' + \u54CD\u5E94.status + '\uFF09');
    await \u52A0\u8F7D\u5F53\u524D\u914D\u7F6E();
    \u66F4\u65B0\u5DE5\u4F5C\u5668\u5730\u533A\u72B6\u6001();
    setTimeout(function () { window.location.reload(); }, 1500);
  } catch (\u9519\u8BEF) {
    \u663E\u793A\u72B6\u6001('\u4FDD\u5B58\u5931\u8D25: ' + \u9519\u8BEF.message, 'error');
    throw \u9519\u8BEF;
  }
}

function \u663E\u793A\u72B6\u6001(\u6D88\u606F20100, \u7C7B\u578B20099) {
  const \u72B6\u6001\u503C = document.getElementById('statusMessage');
  if (\u72B6\u6001\u503C) {
    \u72B6\u6001\u503C.textContent = \u6D88\u606F20100;
    \u72B6\u6001\u503C.style.display = 'block';
    \u72B6\u6001\u503C.style.color = \u7C7B\u578B20099 === 'success' ? 'var(--accent)' : 'var(--danger)';
    \u72B6\u6001\u503C.style.borderColor = \u7C7B\u578B20099 === 'success' ? 'var(--accent)' : 'var(--danger)';
    setTimeout(function () {
      \u72B6\u6001\u503C.style.display = 'none';
    }, 3000);
  }
  // \u540C\u6B65\u5728\u5E95\u90E8\u64CD\u4F5C\u6761\u4E0A\u65B9\u5F39\u51FA\u9713\u8679\u53CD\u9988
  if (typeof window.\u663E\u793A\u64CD\u4F5C\u72B6\u6001 === 'function') {
    window.\u663E\u793A\u64CD\u4F5C\u72B6\u6001(\u6D88\u606F20100, \u7C7B\u578B20099 === 'success' ? 'ok' : 'err');
  }
}
async function \u91CD\u7F6E\u5168\u90E8\u914D\u7F6E() {
  if (confirm('\u786E\u5B9A\u8981\u91CD\u7F6E\u6240\u6709\u914D\u7F6E\u5417\uFF1F\u8FD9\u5C06\u6E05\u7A7A\u6240\u6709KV\u914D\u7F6E\uFF0C\u6062\u590D\u4E3A\u73AF\u5883\u53D8\u91CF\u8BBE\u7F6E\u3002')) {
    try {
      const \u54CD\u5E9420098 = await fetch(window.CFNEW.apiBase + '/api/config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...(document.getElementById('freeCpu')?.disabled ? {} : { freeCpu: '' }),
          wk: '',
          d: '',
          p: '',
          yx: '',
          yxURL: '',
          s: '',
          ae: '',
          rm: '',
          qj: '',
          dkby: '',
          yxby: '',
          ev: '',
          et: '',
          ex: '',
          ech: '',
          tp: '',
          customDNS: '',
          customECHDomain: '',
          scu: '',
          epd: '',
          epi: '',
          egi: '',
          ipv4: '',
          ipv6: '',
          ispMobile: '',
          ispUnicom: '',
          ispTelecom: '',
          homepage: '',
          alpn: ''
        })
      });
      if (\u54CD\u5E9420098.status === 503) {
        \u663E\u793A\u72B6\u6001('KV\u5B58\u50A8\u672A\u914D\u7F6E\uFF0C\u65E0\u6CD5\u91CD\u7F6E\u914D\u7F6E\u3002', 'error');
        return;
      }
      if (!\u54CD\u5E9420098.ok) {
        const \u9519\u8BEF\u6587\u672C = await \u54CD\u5E9420098.text();

        // \u5C1D\u8BD5\u89E3\u6790 JSON \u9519\u8BEF\u4FE1\u606F
        try {
          const \u9519\u8BEF\u6570\u636E = JSON.parse(\u9519\u8BEF\u6587\u672C);
          \u663E\u793A\u72B6\u6001(\u9519\u8BEF\u6570\u636E.message || '\u91CD\u7F6E\u5931\u8D25', 'error');
        } catch (\u89E3\u6790\u9519\u8BEF) {
          // \u5982\u679C\u4E0D\u662F JSON\uFF0C\u76F4\u63A5\u663E\u793A\u6587\u672C
          \u663E\u793A\u72B6\u6001('\u91CD\u7F6E\u5931\u8D25: ' + \u9519\u8BEF\u6587\u672C, 'error');
        }
        return;
      }
      const \u7ED3\u679C20097 = await \u54CD\u5E9420098.json();
      \u663E\u793A\u72B6\u6001(\u7ED3\u679C20097.message || '\u914D\u7F6E\u5DF2\u91CD\u7F6E', \u7ED3\u679C20097.success ? 'success' : 'error');
      if (\u7ED3\u679C20097.success) {
        await \u52A0\u8F7D\u5F53\u524D\u914D\u7F6E();
        // \u66F4\u65B0wk\u5730\u533A\u9009\u62E9\u72B6\u6001
        \u66F4\u65B0\u5DE5\u4F5C\u5668\u5730\u533A\u72B6\u6001();
        // \u5237\u65B0\u9875\u9762\u4EE5\u66F4\u65B0\u7CFB\u7EDF\u72B6\u6001
        setTimeout(function () {
          window.location.reload();
        }, 1500);
      }
    } catch (\u9519\u8BEF20096) {
      \u663E\u793A\u72B6\u6001('\u91CD\u7F6E\u5931\u8D25: ' + \u9519\u8BEF20096.message, 'error');
    }
  }
}
async function \u68C0\u67E5\u52A0\u5BC6\u95EE\u5019\u72B6\u6001() {
  const \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u72B6\u6001\u503C = document.getElementById('echStatus');
  if (!\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u72B6\u6001\u503C) return;
  try {
    const \u5F53\u524D\u7F51\u5740 = window.location.href;
    const \u8BA2\u9605\u7F51\u5740 = window.CFNEW.subUrl;
    \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u72B6\u6001\u503C.innerHTML = 'ECH\u72B6\u6001: <span style="color: var(--warn);">\u68C0\u6D4B\u4E2D...</span>';
    const \u54CD\u5E9420095 = await fetch(\u8BA2\u9605\u7F51\u5740, {
      method: 'GET',
      headers: {
        'Accept': 'text/plain'
      }
    });
    const \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u72B6\u6001\u5934\u90E8 = \u54CD\u5E9420095.headers.get('X-ECH-Status');
    const \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E\u957F\u5EA6 = \u54CD\u5E9420095.headers.get('X-ECH-Config-Length');
    if (\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u72B6\u6001\u5934\u90E8 === 'ENABLED') {
      \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u72B6\u6001\u503C.innerHTML = 'ECH\u72B6\u6001: <span style="color: var(--ok);">\u5DF2\u542F\u7528' + (\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E\u957F\u5EA6 ? ' (\u914D\u7F6E\u957F\u5EA6: ' + \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E\u957F\u5EA6 + ')' : '') + '</span>';
    } else {
      \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u72B6\u6001\u503C.innerHTML = 'ECH\u72B6\u6001: <span style="color: var(--warn);">\u672A\u542F\u7528</span>';
    }
  } catch (\u9519\u8BEF20094) {
    \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u72B6\u6001\u503C.innerHTML = 'ECH\u72B6\u6001: <span style="color: var(--danger);">\u68C0\u6D4B\u5931\u8D25: ' + \u9519\u8BEF20094.message + '</span>';
  }
}
document.addEventListener('DOMContentLoaded', function () {
  \u521B\u5EFA\u77E9\u9635\u96E8();
  \u68C0\u67E5\u7CFB\u7EDF\u72B6\u6001();
  \u68C0\u67E5\u952E\u503C\u72B6\u6001();
  \u68C0\u67E5\u52A0\u5BC6\u95EE\u5019\u72B6\u6001();

  // ECH \u5F00\u542F\u65F6\u81EA\u52A8\u8054\u52A8\u5F00\u542F\u4EC5TLS
  const \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u590D\u9009\u6846 = document.getElementById('ech');
  const \u7AEF\u53E3\u63A7\u5236 = document.getElementById('portControl');
  if (\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u590D\u9009\u6846 && \u7AEF\u53E3\u63A7\u5236) {
    \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u590D\u9009\u6846.addEventListener('change', function () {
      if (this.checked) {
        // ECH \u5F00\u542F\u65F6\uFF0C\u81EA\u52A8\u8BBE\u7F6E\u4EC5TLS\u4E3A yes
        \u7AEF\u53E3\u63A7\u5236.value = 'yes';
      }
      \u540C\u6B65\u8054\u52A8\u754C\u9762\u72B6\u6001();
    });

    // \u9875\u9762\u52A0\u8F7D\u65F6\uFF0C\u5982\u679C ECH \u5DF2\u52FE\u9009\uFF0C\u4E5F\u81EA\u52A8\u8BBE\u7F6E\u4EC5TLS
    if (\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u590D\u9009\u6846.checked) {
      \u7AEF\u53E3\u63A7\u5236.value = 'yes';
    }
  }

  // \u76D1\u542CcustomIP\u8F93\u5165\u6846\u53D8\u5316\uFF0C\u5B9E\u65F6\u66F4\u65B0wk\u5730\u533A\u9009\u62E9\u72B6\u6001
  const \u81EA\u5B9A\u4E49\u5730\u5740\u8F93\u5165 = document.getElementById('customIP');
  if (\u81EA\u5B9A\u4E49\u5730\u5740\u8F93\u5165) {
    \u81EA\u5B9A\u4E49\u5730\u5740\u8F93\u5165.addEventListener('input', function () {
      \u540C\u6B65\u8054\u52A8\u754C\u9762\u72B6\u6001();
    });
  }


  const \u81EA\u5B9A\u4E49\u8DEF\u5F84\u8F93\u5165 = document.getElementById('customPath');
  if (\u81EA\u5B9A\u4E49\u8DEF\u5F84\u8F93\u5165) {
    \u81EA\u5B9A\u4E49\u8DEF\u5F84\u8F93\u5165.addEventListener('input', function () {
      \u540C\u6B65\u8054\u52A8\u754C\u9762\u72B6\u6001();
    });
  }

  ['ev', 'et', 'ex'].forEach(function (\u534F\u8BAE\u6807\u8BC6) {
    const \u534F\u8BAE\u5F00\u5173 = document.getElementById(\u534F\u8BAE\u6807\u8BC6);
    if (\u534F\u8BAE\u5F00\u5173) {
      \u534F\u8BAE\u5F00\u5173.addEventListener('change', function () {
        \u540C\u6B65\u8054\u52A8\u754C\u9762\u72B6\u6001();
      });
    }
  });

  // \u963B\u6B62\u8868\u5355\u9ED8\u8BA4\u63D0\u4EA4\uFF08\u4FDD\u5B58\u6309\u94AE\u5DF2\u7EDF\u4E00\u5230\u5E95\u90E8\u64CD\u4F5C\u6761\uFF09
  ['regionForm', 'otherConfigForm', 'advancedConfigForm'].forEach(function (\u672C\u5730\u503C20093) {
    const \u8868\u5355\u503C = document.getElementById(\u672C\u5730\u503C20093);
    if (\u8868\u5355\u503C) \u8868\u5355\u503C.addEventListener('submit', function (\u4E8B\u4EF6\u503C20092) {
      \u4E8B\u4EF6\u503C20092.preventDefault();
    });
  });

  // \u5728\u4EFB\u610F\u8F93\u5165\u6846\u6309\u4E0B\u56DE\u8F66\uFF0C\u89E6\u53D1\u7EDF\u4E00\u4FDD\u5B58
  document.querySelectorAll('#configContent input[type="text"], #configContent input[type="number"]').forEach(function (\u672C\u5730\u503C20091) {
    \u672C\u5730\u503C20091.addEventListener('keydown', function (\u4E8B\u4EF6\u503C20090) {
      if (\u4E8B\u4EF6\u503C20090.key === 'Enter') {
        \u4E8B\u4EF6\u503C20090.preventDefault();
        \u4FDD\u5B58\u5168\u90E8\u914D\u7F6E();
      }
    });
  });

  // \u7EDF\u4E00\u4FDD\u5B58\uFF1A\u4E00\u6B21\u6027\u6536\u9F50\u6240\u6709\u5B57\u6BB5
  function \u6536\u96C6\u5168\u90E8\u914D\u7F6E() {
    return \u6536\u96C6\u754C\u9762\u914D\u7F6E();
  }
  async function \u4FDD\u5B58\u5168\u90E8\u914D\u7F6E() {
    // \u81F3\u5C11\u542F\u7528\u4E00\u4E2A\u901A\u9053
    const \u503C\u503C20085 = document.getElementById('ev'),
      \u503C\u503C20084 = document.getElementById('et'),
      \u503C\u503C20083 = document.getElementById('ex');
    if (\u503C\u503C20085 && \u503C\u503C20084 && \u503C\u503C20083 && !\u503C\u503C20085.checked && !\u503C\u503C20084.checked && !\u503C\u503C20083.checked) {
      \u663E\u793A\u64CD\u4F5C\u72B6\u6001('${\u662F\u5426\u503C236 ? \u89E3\u780164("2K3Yr9in2YLZhCDbjNqpINm+2LHZiNiq2qnZhCDYsdinINmB2LnYp9mEINqp2YbbjNivIQ==") : \u89E3\u780164("6Iez5bCR6ZyA6KaB5ZCv55So5LiA5Liq5Y2P6K6u77yB")}', 'err');
      \u663E\u793A\u63D0\u793A('${\u662F\u5426\u503C236 ? \u89E3\u780164("2K3Yr9in2YLZhCDbjNqpINm+2LHZiNiq2qnZhCDYsdinINmB2LnYp9mEINqp2YbbjNivIQ==") : \u89E3\u780164("6Iez5bCR6ZyA6KaB5ZCv55So5LiA5Liq5Y2P6K6u77yB")}', 'warn');
      return;
    }
    const \u672C\u5730\u503C20082 = document.getElementById('cpBtnSaveAll');
    if (\u672C\u5730\u503C20082) {
      \u672C\u5730\u503C20082.classList.add('cp-action-btn-saving');
      \u672C\u5730\u503C20082.disabled = true;
    }
    try {
      await \u4FDD\u5B58\u914D\u7F6E(\u6536\u96C6\u5168\u90E8\u914D\u7F6E());
    } finally {
      if (\u672C\u5730\u503C20082) {
        \u672C\u5730\u503C20082.classList.remove('cp-action-btn-saving');
        \u672C\u5730\u503C20082.disabled = false;
      }
    }
  }
  window.\u4FDD\u5B58\u5168\u90E8\u914D\u7F6E = \u4FDD\u5B58\u5168\u90E8\u914D\u7F6E;
  function \u663E\u793A\u64CD\u4F5C\u72B6\u6001(\u6D88\u606F, \u7C7B\u578B) {
    const \u672C\u5730\u503C20081 = document.getElementById('cpActionStatus');
    if (!\u672C\u5730\u503C20081) return;
    \u672C\u5730\u503C20081.textContent = \u6D88\u606F;
    \u672C\u5730\u503C20081.classList.toggle('cp-err', \u7C7B\u578B === 'err');
    \u672C\u5730\u503C20081.classList.add('cp-show');
    clearTimeout(\u663E\u793A\u64CD\u4F5C\u72B6\u6001._t);
    \u663E\u793A\u64CD\u4F5C\u72B6\u6001._t = setTimeout(function () {
      \u672C\u5730\u503C20081.classList.remove('cp-show');
    }, 2400);
  }
  window.\u663E\u793A\u64CD\u4F5C\u72B6\u6001 = \u663E\u793A\u64CD\u4F5C\u72B6\u6001;

  // \u7ED1\u5B9A\u5E95\u90E8\u7EDF\u4E00\u64CD\u4F5C\u6761
  const \u503C\u64CD\u4F5C\u503C = document.getElementById('cpActionBar');
  const \u503C\u503C\u4FDD\u5B58\u503C = document.getElementById('cpBtnSaveAll');
  if (\u503C\u503C\u4FDD\u5B58\u503C) \u503C\u503C\u4FDD\u5B58\u503C.addEventListener('click', async function () {
    \u503C\u503C\u4FDD\u5B58\u503C.classList.add('cp-action-btn-saving');
    try {
      await \u4FDD\u5B58\u5168\u90E8\u914D\u7F6E();
      if (\u503C\u64CD\u4F5C\u503C) \u503C\u64CD\u4F5C\u503C.classList.remove('cp-dirty');
    } finally {
      \u503C\u503C\u4FDD\u5B58\u503C.classList.remove('cp-action-btn-saving');
    }
  });
  const \u503C\u503C\u503C20080 = document.getElementById('cpBtnRefresh');
  if (\u503C\u503C\u503C20080) \u503C\u503C\u503C20080.addEventListener('click', async function () {
    \u503C\u503C\u503C20080.classList.add('cp-action-btn-saving');
    try {
      await \u52A0\u8F7D\u5F53\u524D\u914D\u7F6E();
      if (\u503C\u64CD\u4F5C\u503C) \u503C\u64CD\u4F5C\u503C.classList.remove('cp-dirty');
      \u663E\u793A\u64CD\u4F5C\u72B6\u6001('${\u662F\u5426\u503C236 ? "\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u062A\u0627\u0632\u0647\u200C\u0633\u0627\u0632\u06CC \u0634\u062F" : "\u914D\u7F6E\u5DF2\u5237\u65B0"}');
    } finally {
      \u503C\u503C\u503C20080.classList.remove('cp-action-btn-saving');
    }
  });
  const \u503C\u503C\u91CD\u7F6E = document.getElementById('cpBtnReset');
  if (\u503C\u503C\u91CD\u7F6E) \u503C\u503C\u91CD\u7F6E.addEventListener('click', \u91CD\u7F6E\u5168\u90E8\u914D\u7F6E);

  // \u4FEE\u6539\u5B57\u6BB5\u65F6\u628A FAB \u6807\u8BB0\u4E3A "\u672A\u4FDD\u5B58"
  function \u6807\u8BB0\u5DF2\u4FEE\u6539() {
    if (\u503C\u64CD\u4F5C\u503C) \u503C\u64CD\u4F5C\u503C.classList.add('cp-dirty');
  }
  const \u5DF2\u4FEE\u6539\u8303\u56F4 = document.getElementById('configContent') || document;
  ['input', 'change'].forEach(function (\u672C\u5730\u503C20079) {
    \u5DF2\u4FEE\u6539\u8303\u56F4.addEventListener(\u672C\u5730\u503C20079, function (\u4E8B\u4EF6\u503C20078) {
      const \u672C\u5730\u503C20077 = \u4E8B\u4EF6\u503C20078.target;
      if (!\u672C\u5730\u503C20077 || !\u672C\u5730\u503C20077.tagName) return;
      const \u672C\u5730\u503C20076 = \u672C\u5730\u503C20077.tagName.toLowerCase();
      if (\u672C\u5730\u503C20076 === 'input' || \u672C\u5730\u503C20076 === 'select' || \u672C\u5730\u503C20076 === 'textarea') {
        // \u8DF3\u8FC7\u5EF6\u8FDF\u6D4B\u8BD5\u76F8\u5173\u8F93\u5165\uFF0C\u907F\u514D\u8BEF\u89E6
        if (\u672C\u5730\u503C20077.id && /^(latencyTestInput|fetchURLInput|latencyTestPort|randomIPCount|testThreads|ipSourceSelect)$/.test(\u672C\u5730\u503C20077.id)) return;
        \u6807\u8BB0\u5DF2\u4FEE\u6539();
      }
    });
  });

  // Ctrl+S / Cmd+S \u89E6\u53D1\u4FDD\u5B58
  window.addEventListener('keydown', function (\u4E8B\u4EF6\u503C20075) {
    if ((\u4E8B\u4EF6\u503C20075.ctrlKey || \u4E8B\u4EF6\u503C20075.metaKey) && (\u4E8B\u4EF6\u503C20075.key === 's' || \u4E8B\u4EF6\u503C20075.key === 'S')) {
      \u4E8B\u4EF6\u503C20075.preventDefault();
      if (\u503C\u503C\u4FDD\u5B58\u503C && !\u503C\u503C\u4FDD\u5B58\u503C.classList.contains('cp-action-btn-saving')) {
        \u503C\u503C\u4FDD\u5B58\u503C.click();
      }
    }
  });
  let \u6D4B\u8BD5\u503C\u63A7\u5236\u5668 = null;
  let \u6D4B\u8BD5\u7ED3\u679C\u5217\u8868 = [];
  const \u5F00\u59CB\u6D4B\u8BD5\u503C = document.getElementById('startLatencyTest');
  const \u503C\u6D4B\u8BD5\u503C = document.getElementById('stopLatencyTest');
  const \u6D4B\u8BD5\u72B6\u6001 = document.getElementById('latencyTestStatus');
  const \u6D4B\u8BD5\u7ED3\u679C\u5217\u8868\u503C = document.getElementById('latencyTestResults');
  const \u7ED3\u679C\u5217\u8868\u5217\u8868 = document.getElementById('latencyResultsList');
  const \u8986\u76D6\u5DF2\u9009\u503C = document.getElementById('overwriteSelectedToYx');
  const \u8FFD\u52A0\u5DF2\u9009\u503C = document.getElementById('appendSelectedToYx');
  const \u9009\u62E9\u503C\u503C = document.getElementById('selectAllResults');
  const \u503C\u503C\u503C = document.getElementById('deselectAllResults');
  const \u5730\u5740\u6E90\u9009\u62E9 = document.getElementById('ipSourceSelect');
  const \u624B\u52A8\u8F93\u5165\u503C = document.getElementById('manualInputDiv');
  const \u7F51\u5740\u83B7\u53D6\u503C = document.getElementById('urlFetchDiv');
  const \u5EF6\u8FDF\u6D4B\u8BD5\u8F93\u5165 = document.getElementById('latencyTestInput');
  const \u83B7\u53D6\u7F51\u5740\u8F93\u5165 = document.getElementById('fetchURLInput');
  const \u5EF6\u8FDF\u6D4B\u8BD5\u7AEF\u53E3 = document.getElementById('latencyTestPort');
  const \u968F\u673A\u5730\u5740\u6570\u91CF = document.getElementById('randomIPCount');
  const \u4E91\u5899\u968F\u673A\u503C = document.getElementById('cfRandomDiv');
  const \u968F\u673A\u6570\u91CF\u503C = document.getElementById('randomCountDiv');
  const \u751F\u6210\u4E91\u5899\u5730\u5740\u503C = document.getElementById('generateCFIPBtn');
  const \u83B7\u53D6\u5730\u5740\u503C = document.getElementById('fetchIPBtn');
  if (\u5EF6\u8FDF\u6D4B\u8BD5\u8F93\u5165) {
    const \u5DF2\u4FDD\u5B58\u6D4B\u8BD5\u8F93\u5165 = localStorage.getItem('latencyTestInput');
    if (\u5DF2\u4FDD\u5B58\u6D4B\u8BD5\u8F93\u5165) \u5EF6\u8FDF\u6D4B\u8BD5\u8F93\u5165.value = \u5DF2\u4FDD\u5B58\u6D4B\u8BD5\u8F93\u5165;
    \u5EF6\u8FDF\u6D4B\u8BD5\u8F93\u5165.addEventListener('input', function () {
      localStorage.setItem('latencyTestInput', this.value);
    });
  }
  if (\u83B7\u53D6\u7F51\u5740\u8F93\u5165) {
    const \u5DF2\u4FDD\u5B58\u83B7\u53D6\u7F51\u5740 = localStorage.getItem('fetchURLInput');
    if (\u5DF2\u4FDD\u5B58\u83B7\u53D6\u7F51\u5740) \u83B7\u53D6\u7F51\u5740\u8F93\u5165.value = \u5DF2\u4FDD\u5B58\u83B7\u53D6\u7F51\u5740;
    \u83B7\u53D6\u7F51\u5740\u8F93\u5165.addEventListener('input', function () {
      localStorage.setItem('fetchURLInput', this.value);
    });
  }
  if (\u5EF6\u8FDF\u6D4B\u8BD5\u7AEF\u53E3) {
    const \u5DF2\u4FDD\u5B58\u7AEF\u53E3 = localStorage.getItem('latencyTestPort');
    if (\u5DF2\u4FDD\u5B58\u7AEF\u53E3) \u5EF6\u8FDF\u6D4B\u8BD5\u7AEF\u53E3.value = \u5DF2\u4FDD\u5B58\u7AEF\u53E3;
    \u5EF6\u8FDF\u6D4B\u8BD5\u7AEF\u53E3.addEventListener('input', function () {
      localStorage.setItem('latencyTestPort', this.value);
    });
  }
  if (\u968F\u673A\u5730\u5740\u6570\u91CF) {
    const \u5DF2\u4FDD\u5B58\u6570\u91CF = localStorage.getItem('randomIPCount');
    if (\u5DF2\u4FDD\u5B58\u6570\u91CF) \u968F\u673A\u5730\u5740\u6570\u91CF.value = \u5DF2\u4FDD\u5B58\u6570\u91CF;
    \u968F\u673A\u5730\u5740\u6570\u91CF.addEventListener('input', function () {
      localStorage.setItem('randomIPCount', this.value);
    });
    // \u521D\u59CB\u5316\u65F6\uFF0C\u5982\u679C\u9ED8\u8BA4\u662F\u9690\u85CF\u7684\uFF0C\u5219\u7981\u7528\u8F93\u5165\u6846
    if (\u968F\u673A\u6570\u91CF\u503C && \u968F\u673A\u6570\u91CF\u503C.style.display === 'none') {
      \u968F\u673A\u5730\u5740\u6570\u91CF.disabled = true;
    }
  }
  const \u6D4B\u8BD5\u7EBF\u7A0B\u6570\u8F93\u5165 = document.getElementById('testThreads');
  if (\u6D4B\u8BD5\u7EBF\u7A0B\u6570\u8F93\u5165) {
    const \u5DF2\u4FDD\u5B58\u7EBF\u7A0B\u6570 = localStorage.getItem('testThreads');
    if (\u5DF2\u4FDD\u5B58\u7EBF\u7A0B\u6570) \u6D4B\u8BD5\u7EBF\u7A0B\u6570\u8F93\u5165.value = \u5DF2\u4FDD\u5B58\u7EBF\u7A0B\u6570;
    \u6D4B\u8BD5\u7EBF\u7A0B\u6570\u8F93\u5165.addEventListener('input', function () {
      localStorage.setItem('testThreads', this.value);
    });
  }
  if (\u5730\u5740\u6E90\u9009\u62E9) {
    const \u5DF2\u4FDD\u5B58\u6E90 = localStorage.getItem('ipSourceSelect');
    const \u5F53\u524D\u6E90 = \u5DF2\u4FDD\u5B58\u6E90 || \u5730\u5740\u6E90\u9009\u62E9.value || 'manual';
    if (\u5DF2\u4FDD\u5B58\u6E90) {
      \u5730\u5740\u6E90\u9009\u62E9.value = \u5DF2\u4FDD\u5B58\u6E90;
    }
    \u624B\u52A8\u8F93\u5165\u503C.style.display = \u5F53\u524D\u6E90 === 'manual' ? 'block' : 'none';
    \u7F51\u5740\u83B7\u53D6\u503C.style.display = \u5F53\u524D\u6E90 === 'urlFetch' ? 'block' : 'none';
    \u4E91\u5899\u968F\u673A\u503C.style.display = \u5F53\u524D\u6E90 === 'cfRandom' ? 'block' : 'none';
    \u968F\u673A\u6570\u91CF\u503C.style.display = \u5F53\u524D\u6E90 === 'cfRandom' ? 'block' : 'none';
    // \u5F53\u9690\u85CF\u65F6\u7981\u7528\u8F93\u5165\u6846\uFF0C\u907F\u514D\u8868\u5355\u9A8C\u8BC1\u9519\u8BEF
    if (\u968F\u673A\u5730\u5740\u6570\u91CF) {
      \u968F\u673A\u5730\u5740\u6570\u91CF.disabled = \u5F53\u524D\u6E90 !== 'cfRandom';
    }
  }
  const \u4E91\u5899\u7F51\u6BB5\u5217\u8868 = ['173.245.48.0/20', '103.21.244.0/22', '103.22.200.0/22', '103.31.4.0/22', '141.101.64.0/18', '108.162.192.0/18', '190.93.240.0/20', '188.114.96.0/20', '197.234.240.0/22', '198.41.128.0/17', '162.158.0.0/15', '104.16.0.0/13', '104.24.0.0/14', '172.64.0.0/13', '131.0.72.0/22'];
  function \u4ECE\u7F51\u6BB5\u751F\u6210\u968F\u673A\u5730\u5740(\u7F51\u6BB520074) {
    const [\u57FA\u7840\u5730\u5740, \u524D\u7F00\u957F\u5EA6] = \u7F51\u6BB520074.split('/');
    const \u524D\u7F00 = parseInt(\u524D\u7F00\u957F\u5EA6);
    const \u4E3B\u673A\u503C = 32 - \u524D\u7F00;
    const \u5730\u5740\u90E8\u5206\u5217\u8868 = \u57FA\u7840\u5730\u5740.split('.').map(\u53C2\u6570\u503C20073 => parseInt(\u53C2\u6570\u503C20073));
    const \u5730\u5740\u503C = \u5730\u5740\u90E8\u5206\u5217\u8868[0] << 24 | \u5730\u5740\u90E8\u5206\u5217\u8868[1] << 16 | \u5730\u5740\u90E8\u5206\u5217\u8868[2] << 8 | \u5730\u5740\u90E8\u5206\u5217\u8868[3];
    const \u968F\u673A\u504F\u79FB = Math.floor(Math.random() * Math.pow(2, \u4E3B\u673A\u503C));
    const \u63A9\u7801 = 0xFFFFFFFF << \u4E3B\u673A\u503C >>> 0;
    const \u968F\u673A\u5730\u5740 = ((\u5730\u5740\u503C & \u63A9\u7801) >>> 0) + \u968F\u673A\u504F\u79FB >>> 0;
    return [\u968F\u673A\u5730\u5740 >>> 24 & 0xFF, \u968F\u673A\u5730\u5740 >>> 16 & 0xFF, \u968F\u673A\u5730\u5740 >>> 8 & 0xFF, \u968F\u673A\u5730\u5740 & 0xFF].join('.');
  }
  function \u751F\u6210\u4E91\u5899\u968F\u673A\u5730\u5740(\u6570\u91CF20072, \u7AEF\u53E320071) {
    const \u5730\u5740\u5217\u886820070 = [];
    for (let \u7D22\u5F15\u503C20069 = 0; \u7D22\u5F15\u503C20069 < \u6570\u91CF20072; \u7D22\u5F15\u503C20069++) {
      const \u7F51\u6BB5 = \u4E91\u5899\u7F51\u6BB5\u5217\u8868[Math.floor(Math.random() * \u4E91\u5899\u7F51\u6BB5\u5217\u8868.length)];
      const \u5730\u574020068 = \u4ECE\u7F51\u6BB5\u751F\u6210\u968F\u673A\u5730\u5740(\u7F51\u6BB5);
      \u5730\u5740\u5217\u886820070.push(\u5730\u574020068 + ':' + \u7AEF\u53E320071);
    }
    return \u5730\u5740\u5217\u886820070;
  }
  if (\u5730\u5740\u6E90\u9009\u62E9) {
    \u5730\u5740\u6E90\u9009\u62E9.addEventListener('change', function () {
      const \u503C = this.value;
      localStorage.setItem('ipSourceSelect', \u503C);
      \u624B\u52A8\u8F93\u5165\u503C.style.display = \u503C === 'manual' ? 'block' : 'none';
      \u7F51\u5740\u83B7\u53D6\u503C.style.display = \u503C === 'urlFetch' ? 'block' : 'none';
      \u4E91\u5899\u968F\u673A\u503C.style.display = \u503C === 'cfRandom' ? 'block' : 'none';
      \u968F\u673A\u6570\u91CF\u503C.style.display = \u503C === 'cfRandom' ? 'block' : 'none';
      // \u5F53\u9690\u85CF\u65F6\u7981\u7528\u8F93\u5165\u6846\uFF0C\u907F\u514D\u8868\u5355\u9A8C\u8BC1\u9519\u8BEF
      if (\u968F\u673A\u5730\u5740\u6570\u91CF) {
        \u968F\u673A\u5730\u5740\u6570\u91CF.disabled = \u503C !== 'cfRandom';
      }
    });
  }
  if (\u751F\u6210\u4E91\u5899\u5730\u5740\u503C) {
    \u751F\u6210\u4E91\u5899\u5730\u5740\u503C.addEventListener('click', function () {
      const \u6570\u91CF = parseInt(document.getElementById('randomIPCount').value) || 20;
      const \u7AEF\u53E320067 = document.getElementById('latencyTestPort').value || '443';
      const \u5730\u5740\u5217\u8868 = \u751F\u6210\u4E91\u5899\u968F\u673A\u5730\u5740(\u6570\u91CF, \u7AEF\u53E320067);
      document.getElementById('latencyTestInput').value = \u5730\u5740\u5217\u8868.join(',');
      \u624B\u52A8\u8F93\u5165\u503C.style.display = 'block';
      \u663E\u793A\u72B6\u6001('${\u662F\u5426\u503C236 ? "\u062A\u0648\u0644\u06CC\u062F \u0634\u062F" : "\u5DF2\u751F\u6210"} ' + \u6570\u91CF + ' ${\u662F\u5426\u503C236 ? "IP \u062A\u0635\u0627\u062F\u0641\u06CC CF" : "\u4E2ACF\u968F\u673AIP"}', 'success');
    });
  }
  if (\u83B7\u53D6\u5730\u5740\u503C) {
    \u83B7\u53D6\u5730\u5740\u503C.addEventListener('click', async function () {
      const \u7F51\u5740\u8F93\u5165 = document.getElementById('fetchURLInput');
      const \u83B7\u53D6\u7F51\u5740 = \u7F51\u5740\u8F93\u5165.value.trim();
      if (!\u83B7\u53D6\u7F51\u5740) {
        \u663E\u793A\u63D0\u793A('${\u662F\u5426\u503C236 ? "\u0644\u0637\u0641\u0627 URL \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F" : "\u8BF7\u8F93\u5165URL"}', 'warn');
        return;
      }
      \u83B7\u53D6\u5730\u5740\u503C.disabled = true;
      \u83B7\u53D6\u5730\u5740\u503C.textContent = '${\u662F\u5426\u503C236 ? "\u062F\u0631 \u062D\u0627\u0644 \u062F\u0631\u06CC\u0627\u0641\u062A..." : "\u83B7\u53D6\u4E2D..."}';
      try {
        // \u652F\u6301\u591A\u4E2A URL\uFF08\u9017\u53F7\u5206\u9694\uFF09\u4EE5\u53CA\u8FD4\u56DE\u5185\u5BB9\u4E2D\u9017\u53F7\u5206\u9694\u7684\u591A\u4E2A IP/\u8282\u70B9
        const \u7F51\u5740\u5217\u8868 = Array.from(new Set(\u83B7\u53D6\u7F51\u5740.split(',').map(\u7F51\u5740\u503C20066 => \u7F51\u5740\u503C20066.trim()).filter(\u7F51\u5740\u503C20065 => \u7F51\u5740\u503C20065)));
        const \u503C\u9879\u76EE\u5217\u8868 = [];
        for (const \u7F51\u5740\u503C of \u7F51\u5740\u5217\u8868) {
          const \u54CD\u5E94 = await \u8BF7\u6C42\u4F18\u9009\u64CD\u4F5C('list', { url: \u7F51\u5740\u503C });
          if (!\u54CD\u5E94.ok) {
            throw new Error('HTTP ' + \u54CD\u5E94.status + ' @ ' + \u7F51\u5740\u503C);
          }
          const \u6587\u672C20064 = await \u54CD\u5E94.text();

          // \u5148\u6309\u884C\u5206\u5272\uFF0C\u518D\u5728\u6BCF\u884C\u5185\u6309\u9017\u53F7\u5206\u5272\uFF0C\u517C\u5BB9\u201C\u591A\u884C + \u9017\u53F7\u5206\u9694\u201D\u4E24\u79CD\u683C\u5F0F
          const \u503C\u7F51\u5740\u9879\u76EE\u5217\u8868 = \u6587\u672C20064.split(/\\r?\\n/).map(\u884C\u503C20063 => \u884C\u503C20063.trim()).filter(\u884C\u503C20062 => \u884C\u503C20062 && !\u884C\u503C20062.startsWith('#')).flatMap(\u884C\u503C => \u884C\u503C.split(',').map(\u53C2\u6570\u503C20061 => \u53C2\u6570\u503C20061.trim()).filter(\u53C2\u6570\u503C => \u53C2\u6570\u503C));
          \u503C\u9879\u76EE\u5217\u8868.push(...\u503C\u7F51\u5740\u9879\u76EE\u5217\u8868);
        }
        if (\u503C\u9879\u76EE\u5217\u8868.length > 0) {
          document.getElementById('latencyTestInput').value = \u503C\u9879\u76EE\u5217\u8868.join(',');
          \u624B\u52A8\u8F93\u5165\u503C.style.display = 'block';
          \u663E\u793A\u72B6\u6001('${\u662F\u5426\u503C236 ? "\u062F\u0631\u06CC\u0627\u0641\u062A \u0634\u062F" : "\u5DF2\u83B7\u53D6"} ' + \u503C\u9879\u76EE\u5217\u8868.length + ' ${\u662F\u5426\u503C236 ? "IP" : "\u4E2AIP"}', 'success');
        } else {
          \u663E\u793A\u72B6\u6001('${\u662F\u5426\u503C236 ? "\u062F\u0627\u062F\u0647\u200C\u0627\u06CC \u06CC\u0627\u0641\u062A \u0646\u0634\u062F" : "\u672A\u83B7\u53D6\u5230\u6570\u636E"}', 'error');
        }
      } catch (\u9519\u8BEF20060) {
        \u663E\u793A\u72B6\u6001('${\u662F\u5426\u503C236 ? "\u062E\u0637\u0627 \u062F\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A" : "\u83B7\u53D6\u5931\u8D25"}: ' + \u9519\u8BEF20060.message, 'error');
      } finally {
        \u83B7\u53D6\u5730\u5740\u503C.disabled = false;
        \u83B7\u53D6\u5730\u5740\u503C.textContent = '${\u662F\u5426\u503C236 ? "\u062F\u0631\u06CC\u0627\u0641\u062A IP" : "\u83B7\u53D6IP"}';
      }
    });
  }
  if (\u5F00\u59CB\u6D4B\u8BD5\u503C) {
    \u5F00\u59CB\u6D4B\u8BD5\u503C.addEventListener('click', async function () {
      const \u8F93\u5165\u503C20059 = document.getElementById('latencyTestInput');
      const \u7AEF\u53E3\u503C = document.getElementById('latencyTestPort');
      const \u7EBF\u7A0B\u6570\u503C = document.getElementById('testThreads');
      const \u8F93\u5165\u503C = \u8F93\u5165\u503C20059.value.trim();
      const \u9ED8\u8BA4\u7AEF\u53E3 = \u7AEF\u53E3\u503C.value || '443';
      const \u7EBF\u7A0B\u6570 = parseInt(\u7EBF\u7A0B\u6570\u503C.value) || 5;
      if (!\u8F93\u5165\u503C) {
        \u663E\u793A\u72B6\u6001('${\u662F\u5426\u503C236 ? "\u0644\u0637\u0641\u0627 IP \u06CC\u0627 \u062F\u0627\u0645\u0646\u0647 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F" : "\u8BF7\u8F93\u5165IP\u6216\u57DF\u540D"}', 'error');
        return;
      }
      const \u672C\u5730\u503C20058 = \u8F93\u5165\u503C.split(',').map(\u7FFB\u8BD1\u503C20057 => \u7FFB\u8BD1\u503C20057.trim()).filter(\u7FFB\u8BD1\u503C20056 => \u7FFB\u8BD1\u503C20056);
      if (\u672C\u5730\u503C20058.length === 0) return;
      \u5F00\u59CB\u6D4B\u8BD5\u503C.style.display = 'none';
      \u503C\u6D4B\u8BD5\u503C.style.display = 'inline-block';
      \u6D4B\u8BD5\u72B6\u6001.style.display = 'block';
      \u6D4B\u8BD5\u7ED3\u679C\u5217\u8868\u503C.style.display = 'block';
      \u7ED3\u679C\u5217\u8868\u5217\u8868.innerHTML = '';
      \u6D4B\u8BD5\u7ED3\u679C\u5217\u8868 = [];
      if (\u57CE\u5E02\u7B5B\u9009\u503C) {
        \u57CE\u5E02\u7B5B\u9009\u503C.style.display = 'none';
      }
      \u6D4B\u8BD5\u503C\u63A7\u5236\u5668 = new AbortController();
      let \u672C\u5730\u503C20055 = 0;
      const \u672C\u5730\u503C20054 = \u672C\u5730\u503C20058.length;
      function \u89E3\u6790\u76EE\u6807(\u76EE\u680720053) {
        let \u4E3B\u673A20052 = \u76EE\u680720053;
        let \u7AEF\u53E320051 = \u9ED8\u8BA4\u7AEF\u53E3;
        let \u8282\u70B9\u540D\u79F020050 = '';
        if (\u76EE\u680720053.includes('#')) {
          const \u90E8\u5206\u5217\u886820049 = \u76EE\u680720053.split('#');
          \u8282\u70B9\u540D\u79F020050 = \u90E8\u5206\u5217\u886820049[1] || '';
          \u4E3B\u673A20052 = \u90E8\u5206\u5217\u886820049[0];
        }
        if (\u4E3B\u673A20052.split(':').length === 2 && !\u4E3B\u673A20052.startsWith('[')) {
          const \u503C\u503C20048 = \u4E3B\u673A20052.lastIndexOf(':');
          const \u503C\u7AEF\u53E3 = \u4E3B\u673A20052.substring(\u503C\u503C20048 + 1);
          if (/^[0-9]+$/.test(\u503C\u7AEF\u53E3)) {
            \u7AEF\u53E320051 = \u503C\u7AEF\u53E3;
            \u4E3B\u673A20052 = \u4E3B\u673A20052.substring(0, \u503C\u503C20048);
          }
        } else if (\u4E3B\u673A20052.includes(']:')) {
          const \u90E8\u5206\u5217\u886820047 = \u4E3B\u673A20052.split(']:');
          \u4E3B\u673A20052 = \u90E8\u5206\u5217\u886820047[0] + ']';
          \u7AEF\u53E320051 = \u90E8\u5206\u5217\u886820047[1];
        }
        return {
          host: \u4E3B\u673A20052,
          port: \u7AEF\u53E320051,
          nodeName: \u8282\u70B9\u540D\u79F020050
        };
      }
      function \u6E32\u67D3\u7ED3\u679C(\u7ED3\u679C20046, \u7D22\u5F1520045, \u503C\u503C20044 = true) {
        // \u53EA\u5C55\u793A\u5728\u7EBF\u4F18\u9009\u6210\u529F\u7684\u7ED3\u679C\uFF0C\u5931\u8D25/\u8D85\u65F6\u7684\u4E0D\u518D\u663E\u793A
        if (!\u7ED3\u679C20046.success) {
          return null;
        }
        const \u7ED3\u679C\u9879\u76EE = document.createElement('div');
        \u7ED3\u679C\u9879\u76EE.style.cssText = 'display: flex; align-items: center; padding: 8px; border-bottom: 1px solid var(--line); gap: 10px;';
        \u7ED3\u679C\u9879\u76EE.dataset.index = \u7D22\u5F1520045;
        \u7ED3\u679C\u9879\u76EE.dataset.colo = \u7ED3\u679C20046.colo || '';
        if (!\u503C\u503C20044) {
          \u7ED3\u679C\u9879\u76EE.style.display = 'none';
        }
        const \u590D\u9009\u684620043 = document.createElement('input');
        \u590D\u9009\u684620043.type = 'checkbox';
        \u590D\u9009\u684620043.checked = true;
        \u590D\u9009\u684620043.disabled = false;
        \u590D\u9009\u684620043.dataset.index = \u7D22\u5F1520045;
        \u590D\u9009\u684620043.style.cssText = 'width: 18px; height: 18px; cursor: pointer;';
        const \u672C\u5730\u503C20042 = document.createElement('div');
        \u672C\u5730\u503C20042.style.cssText = 'flex: 1; font-family: monospace; font-size: 13px;';
        const \u673A\u623F\u540D\u79F020041 = \u7ED3\u679C20046.colo ? \u83B7\u53D6\u673A\u623F\u540D\u79F0(\u7ED3\u679C20046.colo) : '';
        const \u673A\u623F\u663E\u793A = \u673A\u623F\u540D\u79F020041 ? ' <span style="color: var(--muted);">[' + \u673A\u623F\u540D\u79F020041 + ']</span>' : '';
        \u672C\u5730\u503C20042.innerHTML = '<span style="color: var(--accent);">' + \u7ED3\u679C20046.host + ':' + \u7ED3\u679C20046.port + '</span>' + \u673A\u623F\u663E\u793A + ' <span style="color: var(--text-2);">' + \u7ED3\u679C20046.latency + 'ms</span>';
        \u7ED3\u679C\u9879\u76EE.appendChild(\u590D\u9009\u684620043);
        \u7ED3\u679C\u9879\u76EE.appendChild(\u672C\u5730\u503C20042);
        \u7ED3\u679C\u5217\u8868\u5217\u8868.appendChild(\u7ED3\u679C\u9879\u76EE);
        return \u7ED3\u679C\u9879\u76EE;
      }
      async function \u6D4B\u8BD5\u5355\u9879(\u76EE\u6807) {
        if (\u6D4B\u8BD5\u503C\u63A7\u5236\u5668.signal.aborted) return null;
        const {
          host: \u4E3B\u673A20040,
          port: \u7AEF\u53E320039,
          nodeName: \u8282\u70B9\u540D\u79F0
        } = \u89E3\u6790\u76EE\u6807(\u76EE\u6807);
        const \u7ED3\u679C20038 = await \u6D4B\u8BD5\u5EF6\u8FDF(\u4E3B\u673A20040, \u7AEF\u53E320039, \u6D4B\u8BD5\u503C\u63A7\u5236\u5668.signal);
        \u7ED3\u679C20038.host = \u4E3B\u673A20040;
        \u7ED3\u679C20038.port = \u7AEF\u53E320039;
        \u7ED3\u679C20038.customNodeName = \u8282\u70B9\u540D\u79F0;
        \u7ED3\u679C20038.nodeName = \u7ED3\u679C20038.success && \u7ED3\u679C20038.colo ? \u8282\u70B9\u540D\u79F0 || 'CF-' + \u7ED3\u679C20038.colo : \u8282\u70B9\u540D\u79F0 || \u4E3B\u673A20040;
        return \u7ED3\u679C20038;
      }
      for (let \u7D22\u5F15\u503C20037 = 0; \u7D22\u5F15\u503C20037 < \u672C\u5730\u503C20054; \u7D22\u5F15\u503C20037 += \u7EBF\u7A0B\u6570) {
        if (\u6D4B\u8BD5\u503C\u63A7\u5236\u5668.signal.aborted) break;
        const \u672C\u5730\u503C20036 = \u672C\u5730\u503C20058.slice(\u7D22\u5F15\u503C20037, Math.min(\u7D22\u5F15\u503C20037 + \u7EBF\u7A0B\u6570, \u672C\u5730\u503C20054));
        \u6D4B\u8BD5\u72B6\u6001.textContent = '${\u662F\u5426\u503C236 ? "\u062F\u0631 \u062D\u0627\u0644 \u062A\u0633\u062A" : "\u6D4B\u8BD5\u4E2D"}: ' + (\u7D22\u5F15\u503C20037 + 1) + '-' + Math.min(\u7D22\u5F15\u503C20037 + \u7EBF\u7A0B\u6570, \u672C\u5730\u503C20054) + '/' + \u672C\u5730\u503C20054 + ' (${\u662F\u5426\u503C236 ? "\u0631\u0634\u062A\u0647\u200C\u0647\u0627" : "\u7EBF\u7A0B"}: ' + \u7EBF\u7A0B\u6570 + ')';
        const \u7ED3\u679C\u5217\u8868 = await Promise.all(\u672C\u5730\u503C20036.map(\u7FFB\u8BD1\u503C => \u6D4B\u8BD5\u5355\u9879(\u7FFB\u8BD1\u503C)));
        for (const \u7ED3\u679C20035 of \u7ED3\u679C\u5217\u8868) {
          if (\u7ED3\u679C20035) {
            const \u7D22\u5F1520034 = \u6D4B\u8BD5\u7ED3\u679C\u5217\u8868.length;
            \u6D4B\u8BD5\u7ED3\u679C\u5217\u8868.push(\u7ED3\u679C20035);
            \u6E32\u67D3\u7ED3\u679C(\u7ED3\u679C20035, \u7D22\u5F1520034);
            \u672C\u5730\u503C20055++;
          }
        }
      }
      \u6D4B\u8BD5\u72B6\u6001.textContent = '${\u662F\u5426\u503C236 ? "\u062A\u0633\u062A \u06A9\u0627\u0645\u0644 \u0634\u062F" : "\u6D4B\u8BD5\u5B8C\u6210"}: ' + \u672C\u5730\u503C20055 + '/' + \u672C\u5730\u503C20054;
      \u5F00\u59CB\u6D4B\u8BD5\u503C.style.display = 'inline-block';
      \u503C\u6D4B\u8BD5\u503C.style.display = 'none';

      // \u66F4\u65B0\u57CE\u5E02\u9009\u62E9\u5668
      \u66F4\u65B0\u57CE\u5E02\u7B5B\u9009();
    });
  }
  if (\u503C\u6D4B\u8BD5\u503C) {
    \u503C\u6D4B\u8BD5\u503C.addEventListener('click', function () {
      if (\u6D4B\u8BD5\u503C\u63A7\u5236\u5668) {
        \u6D4B\u8BD5\u503C\u63A7\u5236\u5668.abort();
      }
      \u5F00\u59CB\u6D4B\u8BD5\u503C.style.display = 'inline-block';
      \u503C\u6D4B\u8BD5\u503C.style.display = 'none';
      \u6D4B\u8BD5\u72B6\u6001.textContent = '${\u662F\u5426\u503C236 ? "\u062A\u0633\u062A \u0645\u062A\u0648\u0642\u0641 \u0634\u062F" : "\u6D4B\u8BD5\u5DF2\u505C\u6B62"}';
    });
  }
  if (\u9009\u62E9\u503C\u503C) {
    \u9009\u62E9\u503C\u503C.addEventListener('click', function () {
      const \u672C\u5730\u503C20033 = \u7ED3\u679C\u5217\u8868\u5217\u8868.querySelectorAll('input[type="checkbox"]:not(:disabled)');
      \u672C\u5730\u503C20033.forEach(\u672C\u5730\u503C20032 => \u672C\u5730\u503C20032.checked = true);
    });
  }
  if (\u503C\u503C\u503C) {
    \u503C\u503C\u503C.addEventListener('click', function () {
      const \u672C\u5730\u503C20031 = \u7ED3\u679C\u5217\u8868\u5217\u8868.querySelectorAll('input[type="checkbox"]');
      \u672C\u5730\u503C20031.forEach(\u672C\u5730\u503C20030 => \u672C\u5730\u503C20030.checked = false);
    });
  }

  // \u83B7\u53D6\u9009\u4E2D\u9879\u7684\u901A\u7528\u51FD\u6570
  function \u83B7\u53D6\u5DF2\u9009\u9879\u76EE() {
    const \u672C\u5730\u503C20029 = \u7ED3\u679C\u5217\u8868\u5217\u8868.querySelectorAll('input[type="checkbox"]:checked');
    if (\u672C\u5730\u503C20029.length === 0) {
      \u663E\u793A\u72B6\u6001('${\u662F\u5426\u503C236 ? "\u0644\u0637\u0641\u0627 \u062D\u062F\u0627\u0642\u0644 \u06CC\u06A9 \u0645\u0648\u0631\u062F \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F" : "\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u9879"}', 'error');
      return null;
    }
    const \u5DF2\u9009\u9879\u76EE\u5217\u886820028 = [];
    \u672C\u5730\u503C20029.forEach(\u672C\u5730\u503C20027 => {
      const \u7D22\u5F1520026 = parseInt(\u672C\u5730\u503C20027.dataset.index);
      const \u7ED3\u679C20025 = \u6D4B\u8BD5\u7ED3\u679C\u5217\u8868[\u7D22\u5F1520026];
      if (\u7ED3\u679C20025 && \u7ED3\u679C20025.success) {
        const \u673A\u623F\u540D\u79F0 = \u7ED3\u679C20025.customNodeName || (\u7ED3\u679C20025.colo ? \u83B7\u53D6\u673A\u623F\u540D\u79F0(\u7ED3\u679C20025.colo) : \u7ED3\u679C20025.nodeName);
        const \u5B89\u5168\u4E3B\u673A = \u7ED3\u679C20025.host.includes(':') && !\u7ED3\u679C20025.host.startsWith('[') ? '[' + \u7ED3\u679C20025.host + ']' : \u7ED3\u679C20025.host;
        const \u9879\u76EE\u5B57\u7B26\u4E32 = \u5B89\u5168\u4E3B\u673A + ':' + \u7ED3\u679C20025.port + '#' + \u673A\u623F\u540D\u79F0;
        \u5DF2\u9009\u9879\u76EE\u5217\u886820028.push(\u9879\u76EE\u5B57\u7B26\u4E32);
      }
    });
    return \u5DF2\u9009\u9879\u76EE\u5217\u886820028;
  }

  // \u8986\u76D6\u6DFB\u52A0
  if (\u8986\u76D6\u5DF2\u9009\u503C) {
    \u8986\u76D6\u5DF2\u9009\u503C.addEventListener('click', async function () {
      const \u5DF2\u9009\u9879\u76EE\u5217\u886820024 = \u83B7\u53D6\u5DF2\u9009\u9879\u76EE();
      if (!\u5DF2\u9009\u9879\u76EE\u5217\u886820024 || \u5DF2\u9009\u9879\u76EE\u5217\u886820024.length === 0) return;
      const \u503C\u8F93\u516520023 = document.getElementById('yx');
      const \u65B0\u503C20022 = \u5DF2\u9009\u9879\u76EE\u5217\u886820024.join('\\n');
      \u503C\u8F93\u516520023.value = \u65B0\u503C20022;
      \u8986\u76D6\u5DF2\u9009\u503C.disabled = true;
      \u8FFD\u52A0\u5DF2\u9009\u503C.disabled = true;
      \u8986\u76D6\u5DF2\u9009\u503C.textContent = '${\u662F\u5426\u503C236 ? "\u062F\u0631 \u062D\u0627\u0644 \u0630\u062E\u06CC\u0631\u0647..." : "\u4FDD\u5B58\u4E2D..."}';
      try {
        const \u914D\u7F6E\u6570\u636E20021 = {
          p: document.getElementById('customIP').value,
          yx: \u65B0\u503C20022,
          yxURL: \u8BFB\u53D6\u4F18\u9009\u6765\u6E90\u914D\u7F6E(),
          s: document.getElementById('socksConfig').value
        };
        await \u4FDD\u5B58\u914D\u7F6E(\u914D\u7F6E\u6570\u636E20021);
        \u663E\u793A\u72B6\u6001('${\u662F\u5426\u503C236 ? "\u0645\u0648\u0641\u0642\u06CC\u062A\u200C\u0622\u0645\u06CC\u0632 \u0628\u0648\u062F" : "\u5DF2\u8986\u76D6"} ' + \u5DF2\u9009\u9879\u76EE\u5217\u886820024.length + ' ${\u662F\u5426\u503C236 ? "\u0645\u0648\u0631\u062F \u0648 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F" : "\u9879\u5E76\u5DF2\u4FDD\u5B58"}', 'success');
      } catch (\u9519\u8BEF20020) {
        \u663E\u793A\u72B6\u6001('${\u662F\u5426\u503C236 ? "\u062E\u0637\u0627 \u062F\u0631 \u0630\u062E\u06CC\u0631\u0647" : "\u4FDD\u5B58\u5931\u8D25"}: ' + \u9519\u8BEF20020.message, 'error');
      } finally {
        \u8986\u76D6\u5DF2\u9009\u503C.disabled = false;
        \u8FFD\u52A0\u5DF2\u9009\u503C.disabled = false;
        \u8986\u76D6\u5DF2\u9009\u503C.textContent = '${\u662F\u5426\u503C236 ? "\u8986\u76D6\u6DFB\u52A0" : "\u8986\u76D6\u6DFB\u52A0"}';
      }
    });
  }

  // \u8FFD\u52A0\u6DFB\u52A0
  if (\u8FFD\u52A0\u5DF2\u9009\u503C) {
    \u8FFD\u52A0\u5DF2\u9009\u503C.addEventListener('click', async function () {
      const \u5DF2\u9009\u9879\u76EE\u5217\u8868 = \u83B7\u53D6\u5DF2\u9009\u9879\u76EE();
      if (!\u5DF2\u9009\u9879\u76EE\u5217\u8868 || \u5DF2\u9009\u9879\u76EE\u5217\u8868.length === 0) return;
      const \u503C\u8F93\u5165 = document.getElementById('yx');
      const \u5F53\u524D\u503C = \u503C\u8F93\u5165.value.trim();
      const \u65B0\u9879\u76EE\u5217\u8868 = \u5DF2\u9009\u9879\u76EE\u5217\u8868.join('\\n');
      const \u65B0\u503C = \u5F53\u524D\u503C ? \u5F53\u524D\u503C + '\\n' + \u65B0\u9879\u76EE\u5217\u8868 : \u65B0\u9879\u76EE\u5217\u8868;
      \u503C\u8F93\u5165.value = \u65B0\u503C;
      \u8986\u76D6\u5DF2\u9009\u503C.disabled = true;
      \u8FFD\u52A0\u5DF2\u9009\u503C.disabled = true;
      \u8FFD\u52A0\u5DF2\u9009\u503C.textContent = '${\u662F\u5426\u503C236 ? "\u062F\u0631 \u062D\u0627\u0644 \u0630\u062E\u06CC\u0631\u0647..." : "\u4FDD\u5B58\u4E2D..."}';
      try {
        const \u914D\u7F6E\u6570\u636E = {
          p: document.getElementById('customIP').value,
          yx: \u65B0\u503C,
          yxURL: \u8BFB\u53D6\u4F18\u9009\u6765\u6E90\u914D\u7F6E(),
          s: document.getElementById('socksConfig').value
        };
        await \u4FDD\u5B58\u914D\u7F6E(\u914D\u7F6E\u6570\u636E);
        \u663E\u793A\u72B6\u6001('${\u662F\u5426\u503C236 ? "\u0645\u0648\u0641\u0642\u06CC\u062A\u200C\u0622\u0645\u06CC\u0632 \u0628\u0648\u062F" : "\u5DF2\u8FFD\u52A0"} ' + \u5DF2\u9009\u9879\u76EE\u5217\u8868.length + ' ${\u662F\u5426\u503C236 ? "\u0645\u0648\u0631\u062F \u0648 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F" : "\u9879\u5E76\u5DF2\u4FDD\u5B58"}', 'success');
      } catch (\u9519\u8BEF20019) {
        \u663E\u793A\u72B6\u6001('${\u662F\u5426\u503C236 ? "\u062E\u0637\u0627 \u062F\u0631 \u0630\u062E\u06CC\u0631\u0647" : "\u4FDD\u5B58\u5931\u8D25"}: ' + \u9519\u8BEF20019.message, 'error');
      } finally {
        \u8986\u76D6\u5DF2\u9009\u503C.disabled = false;
        \u8FFD\u52A0\u5DF2\u9009\u503C.disabled = false;
        \u8FFD\u52A0\u5DF2\u9009\u503C.textContent = '${\u662F\u5426\u503C236 ? "\u8FFD\u52A0\u6DFB\u52A0" : "\u8FFD\u52A0\u6DFB\u52A0"}';
      }
    });
  }
  function \u5730\u5740\u8F6C\u5341\u516D\u8FDB\u5236(\u5730\u5740) {
    const \u90E8\u5206\u5217\u8868 = \u5730\u5740.split('.');
    if (\u90E8\u5206\u5217\u8868.length !== 4) return null;
    let \u5341\u516D\u8FDB\u5236 = '';
    for (let \u7D22\u5F15\u503C = 0; \u7D22\u5F15\u503C < 4; \u7D22\u5F15\u503C++) {
      const \u6570\u5B57 = parseInt(\u90E8\u5206\u5217\u8868[\u7D22\u5F15\u503C]);
      if (isNaN(\u6570\u5B57) || \u6570\u5B57 < 0 || \u6570\u5B57 > 255) return null;
      \u5341\u516D\u8FDB\u5236 += \u6570\u5B57.toString(16).padStart(2, '0');
    }
    return \u5341\u516D\u8FDB\u5236;
  }
  const \u673A\u623F\u6620\u5C04 = {
    'SJC': '\u{1F1F8} \u5723\u4F55\u585E',
    'LAX': '\u{1F1F8} \u6D1B\u6749\u77F6',
    'SEA': '\u{1F1F8} \u897F\u96C5\u56FE',
    'SFO': '\u{1F1F8} \u65E7\u91D1\u5C71',
    'DFW': '\u{1F1F8} \u8FBE\u62C9\u65AF',
    'ORD': '\u{1F1F8} \u829D\u52A0\u54E5',
    'IAD': '\u{1F1F8} \u534E\u76DB\u987F',
    'ATL': '\u{1F1F8} \u4E9A\u7279\u5170\u5927',
    'MIA': '\u{1F1F8} \u8FC8\u963F\u5BC6',
    'DEN': '\u{1F1F8} \u4E39\u4F5B',
    'PHX': '\u{1F1F8} \u51E4\u51F0\u57CE',
    'BOS': '\u{1F1F8} \u6CE2\u58EB\u987F',
    'EWR': '\u{1F1F8} \u7EBD\u74E6\u514B',
    'JFK': '\u{1F1F8} \u7EBD\u7EA6',
    'LAS': '\u{1F1F8} \u62C9\u65AF\u7EF4\u52A0\u65AF',
    'MSP': '\u{1F1F8} \u660E\u5C3C\u963F\u6CE2\u5229\u65AF',
    'DTW': '\u{1F1F8} \u5E95\u7279\u5F8B',
    'PHL': '\u{1F1F8} \u8D39\u57CE',
    'CLT': '\u{1F1F8} \u590F\u6D1B\u7279',
    'SLC': '\u{1F1F8} \u76D0\u6E56\u57CE',
    'PDX': '\u{1F1F8} \u6CE2\u7279\u5170',
    'SAN': '\u{1F1F8} \u5723\u5730\u4E9A\u54E5',
    'TPA': '\u{1F1F8} \u5766\u5E15',
    'IAH': '\u{1F1F8} \u4F11\u65AF\u987F',
    'MCO': '\u{1F1F8} \u5965\u5170\u591A',
    'AUS': '\u{1F1F8} \u5965\u65AF\u6C40',
    'BNA': '\u{1F1F8} \u7EB3\u4EC0\u7EF4\u5C14',
    'RDU': '\u{1F1F8} \u7F57\u5229',
    'IND': '\u{1F1F8} \u5370\u7B2C\u5B89\u7EB3\u6CE2\u5229\u65AF',
    'CMH': '\u{1F1F8} \u54E5\u4F26\u5E03',
    'MCI': '\u{1F1F8} \u582A\u8428\u65AF\u57CE',
    'OMA': '\u{1F1F8} \u5965\u9A6C\u54C8',
    'ABQ': '\u{1F1F8} \u963F\u5C14\u4F2F\u514B\u57FA',
    'OKC': '\u{1F1F8} \u4FC4\u514B\u62C9\u8377\u9A6C\u57CE',
    'MEM': '\u{1F1F8} \u5B5F\u83F2\u65AF',
    'JAX': '\u{1F1F8} \u6770\u514B\u900A\u7EF4\u5C14',
    'RIC': '\u{1F1F8} \u91CC\u58EB\u6EE1',
    'BUF': '\u{1F1F8} \u5E03\u6CD5\u7F57',
    'PIT': '\u{1F1F8} \u5339\u5179\u5821',
    'CLE': '\u{1F1F8} \u514B\u5229\u592B\u5170',
    'CVG': '\u{1F1F8} \u8F9B\u8F9B\u90A3\u63D0',
    'MKE': '\u{1F1F8} \u5BC6\u5C14\u6C83\u57FA',
    'STL': '\u{1F1F8} \u5723\u8DEF\u6613\u65AF',
    'SAT': '\u{1F1F8} \u5723\u5B89\u4E1C\u5C3C\u5965',
    'HNL': '\u{1F1F8} \u6A80\u9999\u5C71',
    'ANC': '\u{1F1F8} \u5B89\u514B\u96F7\u5947',
    'SMF': '\u{1F1F8} \u8428\u514B\u62C9\u95E8\u6258',
    'ONT': '\u{1F1F8} \u5B89\u5927\u7565',
    'OAK': '\u{1F1F8} \u5965\u514B\u5170',
    'HKG': '\u{1F1F0} \u9999\u6E2F',
    'TPE': '\u{1F1FC} \u53F0\u5317',
    'TSA': '\u{1F1FC} \u53F0\u5317\u677E\u5C71',
    'KHH': '\u{1F1FC} \u9AD8\u96C4',
    'NRT': '\u{1F1F5} \u4E1C\u4EAC\u6210\u7530',
    'HND': '\u{1F1F5} \u4E1C\u4EAC\u7FBD\u7530',
    'KIX': '\u{1F1F5} \u5927\u962A\u5173\u897F',
    'ITM': '\u{1F1F5} \u5927\u962A\u4F0A\u4E39',
    'NGO': '\u{1F1F5} \u540D\u53E4\u5C4B',
    'FUK': '\u{1F1F5} \u798F\u5188',
    'CTS': '\u{1F1F5} \u672D\u5E4C',
    'OKA': '\u{1F1F5} \u51B2\u7EF3',
    'ICN': '\u{1F1F7} \u9996\u5C14\u4EC1\u5DDD',
    'GMP': '\u{1F1F7} \u9996\u5C14\u91D1\u6D66',
    'PUS': '\u{1F1F7} \u91DC\u5C71',
    'SIN': '\u{1F1EC} \u65B0\u52A0\u5761',
    'BKK': '\u{1F1ED} \u66FC\u8C37',
    'DMK': '\u{1F1ED} \u66FC\u8C37\u5ECA\u66FC',
    'KUL': '\u{1F1FE} \u5409\u9686\u5761',
    'CGK': '\u{1F1E9} \u96C5\u52A0\u8FBE',
    'MNL': '\u{1F1ED} \u9A6C\u5C3C\u62C9',
    'CEB': '\u{1F1ED} \u5BBF\u52A1',
    'HAN': '\u{1F1F3} \u6CB3\u5185',
    'SGN': '\u{1F1F3} \u80E1\u5FD7\u660E',
    'DAD': '\u{1F1F3} \u5C98\u6E2F',
    'RGN': '\u{1F1F2} \u4EF0\u5149',
    'PNH': '\u{1F1ED} \u91D1\u8FB9',
    'REP': '\u{1F1ED} \u66B9\u7C92',
    'VTE': '\u{1F1E6} \u4E07\u8C61',
    'BOM': '\u{1F1F3} \u5B5F\u4E70',
    'DEL': '\u{1F1F3} \u65B0\u5FB7\u91CC',
    'MAA': '\u{1F1F3} \u91D1\u5948',
    'BLR': '\u{1F1F3} \u73ED\u52A0\u7F57\u5C14',
    'CCU': '\u{1F1F3} \u52A0\u5C14\u5404\u7B54',
    'HYD': '\u{1F1F3} \u6D77\u5F97\u62C9\u5DF4',
    'AMD': '\u{1F1F3} \u827E\u54C8\u8FC8\u8FBE\u5DF4\u5FB7',
    'COK': '\u{1F1F3} \u79D1\u94A6',
    'PNQ': '\u{1F1F3} \u6D66\u90A3',
    'GOI': '\u{1F1F3} \u679C\u963F',
    'CMB': '\u{1F1F0} \u79D1\u4F26\u5761',
    'DAC': '\u{1F1E9} \u8FBE\u5361',
    'KTM': '\u{1F1F5} \u52A0\u5FB7\u6EE1\u90FD',
    'ISB': '\u{1F1F0} \u4F0A\u65AF\u5170\u5821',
    'KHI': '\u{1F1F0} \u5361\u62C9\u5947',
    'LHE': '\u{1F1F0} \u62C9\u5408\u5C14',
    'LHR': '\u{1F1E7} \u4F26\u6566\u5E0C\u601D\u7F57',
    'LGW': '\u{1F1E7} \u4F26\u6566\u76D6\u7279\u5A01\u514B',
    'STN': '\u{1F1E7} \u4F26\u6566\u65AF\u5766\u65AF\u7279\u5FB7',
    'LTN': '\u{1F1E7} \u4F26\u6566\u5362\u987F',
    'MAN': '\u{1F1E7} \u66FC\u5F7B\u65AF\u7279',
    'EDI': '\u{1F1E7} \u7231\u4E01\u5821',
    'BHX': '\u{1F1E7} \u4F2F\u660E\u7FF0',
    'CDG': '\u{1F1F7} \u5DF4\u9ECE\u6234\u9AD8\u4E50',
    'ORY': '\u{1F1F7} \u5DF4\u9ECE\u5965\u5229',
    'MRS': '\u{1F1F7} \u9A6C\u8D5B',
    'LYS': '\u{1F1F7} \u91CC\u6602',
    'NCE': '\u{1F1F7} \u5C3C\u65AF',
    'FRA': '\u{1F1EA} \u6CD5\u5170\u514B\u798F',
    'MUC': '\u{1F1EA} \u6155\u5C3C\u9ED1',
    'TXL': '\u{1F1EA} \u67CF\u6797',
    'BER': '\u{1F1EA} \u67CF\u6797\u52C3\u5170\u767B\u5821',
    'HAM': '\u{1F1EA} \u6C49\u5821',
    'DUS': '\u{1F1EA} \u675C\u585E\u5C14\u591A\u592B',
    'CGN': '\u{1F1EA} \u79D1\u9686',
    'STR': '\u{1F1EA} \u65AF\u56FE\u52A0\u7279',
    'AMS': '\u{1F1F1} \u963F\u59C6\u65AF\u7279\u4E39',
    'BRU': '\u{1F1EA} \u5E03\u9C81\u585E\u5C14',
    'LUX': '\u{1F1FA} \u5362\u68EE\u5821',
    'ZRH': '\u{1F1ED} \u82CF\u9ECE\u4E16',
    'GVA': '\u{1F1ED} \u65E5\u5185\u74E6',
    'BSL': '\u{1F1ED} \u5DF4\u585E\u5C14',
    'VIE': '\u{1F1F9} \u7EF4\u4E5F\u7EB3',
    'PRG': '\u{1F1FF} \u5E03\u62C9\u683C',
    'BUD': '\u{1F1FA} \u5E03\u8FBE\u4F69\u65AF',
    'WAW': '\u{1F1F1} \u534E\u6C99',
    'KRK': '\u{1F1F1} \u514B\u62C9\u79D1\u592B',
    'MXP': '\u{1F1F9} \u7C73\u5170\u9A6C\u5C14\u5F6D\u8428',
    'LIN': '\u{1F1F9} \u7C73\u5170\u5229\u7EB3\u7279',
    'FCO': '\u{1F1F9} \u7F57\u9A6C',
    'VCE': '\u{1F1F9} \u5A01\u5C3C\u65AF',
    'NAP': '\u{1F1F9} \u90A3\u4E0D\u52D2\u65AF',
    'FLR': '\u{1F1F9} \u4F5B\u7F57\u4F26\u8428',
    'BGY': '\u{1F1F9} \u8D1D\u52A0\u83AB',
    'MAD': '\u{1F1F8} \u9A6C\u5FB7\u91CC',
    'BCN': '\u{1F1F8} \u5DF4\u585E\u7F57\u90A3',
    'PMI': '\u{1F1F8} \u5E15\u5C14\u9A6C',
    'AGP': '\u{1F1F8} \u9A6C\u62C9\u52A0',
    'VLC': '\u{1F1F8} \u74E6\u4F26\u897F\u4E9A',
    'SVQ': '\u{1F1F8} \u585E\u7EF4\u5229\u4E9A',
    'BIO': '\u{1F1F8} \u6BD5\u5C14\u5DF4\u9102',
    'LIS': '\u{1F1F9} \u91CC\u65AF\u672C',
    'OPO': '\u{1F1F9} \u6CE2\u5C14\u56FE',
    'FAO': '\u{1F1F9} \u6CD5\u9C81',
    'DUB': '\u{1F1EA} \u90FD\u67CF\u6797',
    'CPH': '\u{1F1F0} \u54E5\u672C\u54C8\u6839',
    'ARN': '\u{1F1EA} \u65AF\u5FB7\u54E5\u5C14\u6469',
    'GOT': '\u{1F1EA} \u54E5\u5FB7\u5821',
    'OSL': '\u{1F1F4} \u5965\u65AF\u9646',
    'BGO': '\u{1F1F4} \u5351\u5C14\u6839',
    'HEL': '\u{1F1EE} \u8D6B\u5C14\u8F9B\u57FA',
    'RIX': '\u{1F1FB} \u91CC\u52A0',
    'TLL': '\u{1F1EA} \u5854\u6797',
    'VNO': '\u{1F1F9} \u7EF4\u5C14\u7EBD\u65AF',
    'ATH': '\u{1F1F7} \u96C5\u5178',
    'SKG': '\u{1F1F7} \u585E\u8428\u6D1B\u5C3C\u57FA',
    'SOF': '\u{1F1EC} \u7D22\u975E\u4E9A',
    'OTP': '\u{1F1F4} \u5E03\u52A0\u52D2\u65AF\u7279',
    'BEG': '\u{1F1F8} \u8D1D\u5C14\u683C\u83B1\u5FB7',
    'ZAG': '\u{1F1F7} \u8428\u683C\u52D2\u5E03',
    'LJU': '\u{1F1EE} \u5362\u5E03\u5C14\u96C5\u90A3',
    'KBP': '\u{1F1E6} \u57FA\u8F85',
    'IEV': '\u{1F1E6} \u57FA\u8F85\u8339\u826F\u5C3C',
    'ODS': '\u{1F1E6} \u6556\u5FB7\u8428',
    'SVO': '\u{1F1FA} \u83AB\u65AF\u79D1\u8C22\u5217\u6885\u6377\u6C83',
    'DME': '\u{1F1FA} \u83AB\u65AF\u79D1\u591A\u83AB\u6770\u591A\u6C83',
    'VKO': '\u{1F1FA} \u83AB\u65AF\u79D1\u4F0F\u52AA\u79D1\u6C83',
    'LED': '\u{1F1FA} \u5723\u5F7C\u5F97\u5821',
    'IST': '\u{1F1F7} \u4F0A\u65AF\u5766\u5E03\u5C14',
    'SAW': '\u{1F1F7} \u4F0A\u65AF\u5766\u5E03\u5C14\u8428\u6BD4\u54C8',
    'ESB': '\u{1F1F7} \u5B89\u5361\u62C9',
    'AYT': '\u{1F1F7} \u5B89\u5854\u5229\u4E9A',
    'ADB': '\u{1F1F7} \u4F0A\u5179\u5BC6\u5C14',
    'TLV': '\u{1F1F1} \u7279\u62C9\u7EF4\u592B',
    'AMM': '\u{1F1F4} \u5B89\u66FC',
    'BEY': '\u{1F1E7} \u8D1D\u9C81\u7279',
    'BAH': '\u{1F1ED} \u5DF4\u6797',
    'KWI': '\u{1F1FC} \u79D1\u5A01\u7279',
    'DXB': '\u{1F1EA} \u8FEA\u62DC',
    'AUH': '\u{1F1EA} \u963F\u5E03\u624E\u6BD4',
    'SHJ': '\u{1F1EA} \u6C99\u8FE6',
    'DOH': '\u{1F1E6} \u591A\u54C8',
    'MCT': '\u{1F1F2} \u9A6C\u65AF\u5580\u7279',
    'RUH': '\u{1F1E6} \u5229\u96C5\u5F97',
    'JED': '\u{1F1E6} \u5409\u8FBE',
    'DMM': '\u{1F1E6} \u8FBE\u66FC',
    'CAI': '\u{1F1EC} \u5F00\u7F57',
    'HBE': '\u{1F1EC} \u4E9A\u5386\u5C71\u5927',
    'SSH': '\u{1F1EC} \u6C99\u59C6\u6C99\u4F0A\u8D6B',
    'CMN': '\u{1F1E6} \u5361\u8428\u5E03\u5170\u5361',
    'RAK': '\u{1F1E6} \u9A6C\u62C9\u5580\u4EC0',
    'TUN': '\u{1F1F3} \u7A81\u5C3C\u65AF',
    'ALG': '\u{1F1FF} \u963F\u5C14\u53CA\u5C14',
    'LOS': '\u{1F1EC} \u62C9\u5404\u65AF',
    'ABV': '\u{1F1EC} \u963F\u5E03\u8D3E',
    'ACC': '\u{1F1ED} \u963F\u514B\u62C9',
    'NBO': '\u{1F1EA} \u5185\u7F57\u6BD5',
    'MBA': '\u{1F1EA} \u8499\u5DF4\u8428',
    'ADD': '\u{1F1F9} \u4E9A\u7684\u65AF\u4E9A\u8D1D\u5DF4',
    'DAR': '\u{1F1FF} \u8FBE\u7D2F\u65AF\u8428\u62C9\u59C6',
    'JNB': '\u{1F1E6} \u7EA6\u7FF0\u5185\u65AF\u5821',
    'CPT': '\u{1F1E6} \u5F00\u666E\u6566',
    'DUR': '\u{1F1E6} \u5FB7\u73ED',
    'HRE': '\u{1F1FC} \u54C8\u62C9\u96F7',
    'LUN': '\u{1F1F2} \u5362\u8428\u5361',
    'MRU': '\u{1F1FA} \u6BDB\u91CC\u6C42\u65AF',
    'SEZ': '\u{1F1E8} \u585E\u820C\u5C14',
    'SYD': '\u{1F1FA} \u6089\u5C3C',
    'MEL': '\u{1F1FA} \u58A8\u5C14\u672C',
    'BNE': '\u{1F1FA} \u5E03\u91CC\u65AF\u73ED',
    'PER': '\u{1F1FA} \u73C0\u65AF',
    'ADL': '\u{1F1FA} \u963F\u5FB7\u83B1\u5FB7',
    'CBR': '\u{1F1FA} \u582A\u57F9\u62C9',
    'OOL': '\u{1F1FA} \u9EC4\u91D1\u6D77\u5CB8',
    'CNS': '\u{1F1FA} \u51EF\u6069\u65AF',
    'AKL': '\u{1F1FF} \u5965\u514B\u5170',
    'WLG': '\u{1F1FF} \u60E0\u7075\u987F',
    'CHC': '\u{1F1FF} \u57FA\u7763\u57CE',
    'ZQN': '\u{1F1FF} \u7687\u540E\u9547',
    'NAN': '\u{1F1EF} \u6960\u8FEA',
    'PPT': '\u{1F1EB} \u5E15\u76AE\u63D0',
    'GUM': '\u{1F1FA} \u5173\u5C9B',
    'GRU': '\u{1F1F7} \u5723\u4FDD\u7F57\u74DC\u9C81\u67F3\u65AF',
    'CGH': '\u{1F1F7} \u5723\u4FDD\u7F57\u5B54\u6208\u5C3C\u4E9A\u65AF',
    'GIG': '\u{1F1F7} \u91CC\u7EA6\u70ED\u5185\u5362',
    'BSB': '\u{1F1F7} \u5DF4\u897F\u5229\u4E9A',
    'CNF': '\u{1F1F7} \u8D1D\u6D1B\u5965\u91CC\u85CF\u7279',
    'POA': '\u{1F1F7} \u963F\u96F7\u683C\u91CC\u6E2F',
    'CWB': '\u{1F1F7} \u5E93\u91CC\u8482\u5DF4',
    'FOR': '\u{1F1F7} \u798F\u5854\u83B1\u8428',
    'REC': '\u{1F1F7} \u7D2F\u897F\u8153',
    'SSA': '\u{1F1F7} \u8428\u5C14\u74E6\u591A',
    'EZE': '\u{1F1F7} \u5E03\u5B9C\u8BFA\u65AF\u827E\u5229\u65AF',
    'AEP': '\u{1F1F7} \u5E03\u5B9C\u8BFA\u65AF\u827E\u5229\u65AF\u57CE',
    'COR': '\u{1F1F7} \u79D1\u5C14\u591A\u74E6',
    'MDZ': '\u{1F1F7} \u95E8\u591A\u8428',
    'SCL': '\u{1F1F1} \u5723\u5730\u4E9A\u54E5',
    'LIM': '\u{1F1EA} \u5229\u9A6C',
    'BOG': '\u{1F1F4} \u6CE2\u54E5\u5927',
    'MDE': '\u{1F1F4} \u9EA6\u5FB7\u6797',
    'CLO': '\u{1F1F4} \u5361\u5229',
    'UIO': '\u{1F1E8} \u57FA\u591A',
    'GYE': '\u{1F1E8} \u74DC\u4E9A\u57FA\u5C14',
    'CCS': '\u{1F1EA} \u52A0\u62C9\u52A0\u65AF',
    'MVD': '\u{1F1FE} \u8499\u5F97\u7EF4\u7684\u4E9A',
    'ASU': '\u{1F1FE} \u4E9A\u677E\u68EE',
    'PTY': '\u{1F1E6} \u5DF4\u62FF\u9A6C\u57CE',
    'SJO': '\u{1F1F7} \u5723\u4F55\u585E',
    'GUA': '\u{1F1F9} \u5371\u5730\u9A6C\u62C9\u57CE',
    'SAL': '\u{1F1FB} \u5723\u8428\u5C14\u74E6\u591A',
    'TGU': '\u{1F1F3} \u7279\u53E4\u897F\u52A0\u5C14\u5DF4',
    'MGA': '\u{1F1EE} \u9A6C\u90A3\u74DC',
    'BZE': '\u{1F1FF} \u4F2F\u5229\u5179\u57CE',
    'MEX': '\u{1F1FD} \u58A8\u897F\u54E5\u57CE',
    'GDL': '\u{1F1FD} \u74DC\u8FBE\u62C9\u54C8\u62C9',
    'MTY': '\u{1F1FD} \u8499\u7279\u96F7',
    'CUN': '\u{1F1FD} \u574E\u6606',
    'TIJ': '\u{1F1FD} \u8482\u534E\u7EB3',
    'SJD': '\u{1F1FD} \u5723\u4F55\u585E\u5FB7\u5C14\u5361\u6C83',
    'YYZ': '\u{1F1E6} \u591A\u4F26\u591A',
    'YVR': '\u{1F1E6} \u6E29\u54E5\u534E',
    'YUL': '\u{1F1E6} \u8499\u7279\u5229\u5C14',
    'YYC': '\u{1F1E6} \u5361\u5C14\u52A0\u91CC',
    'YEG': '\u{1F1E6} \u57C3\u5FB7\u8499\u987F',
    'YOW': '\u{1F1E6} \u6E25\u592A\u534E',
    'YWG': '\u{1F1E6} \u6E29\u5C3C\u4F2F',
    'YHZ': '\u{1F1E6} \u54C8\u5229\u6CD5\u514B\u65AF',
    'HAV': '\u{1F1FA} \u54C8\u74E6\u90A3',
    'SJU': '\u{1F1F7} \u5723\u80E1\u5B89',
    'SDQ': '\u{1F1F4} \u5723\u591A\u660E\u5404',
    'PAP': '\u{1F1F9} \u592A\u5B50\u6E2F',
    'KIN': '\u{1F1F2} \u91D1\u65AF\u987F',
    'NAS': '\u{1F1F8} \u62FF\u9A9A',
    'MBJ': '\u{1F1F2} \u8499\u7279\u54E5\u8D1D'
  };
  function \u83B7\u53D6\u673A\u623F\u540D\u79F0(\u673A\u623F20018) {
    return \u673A\u623F\u6620\u5C04[\u673A\u623F20018] || \u673A\u623F20018;
  }

  // \u57CE\u5E02\u7B5B\u9009\u76F8\u5173\u51FD\u6570
  const \u57CE\u5E02\u7B5B\u9009\u503C = document.getElementById('cityFilterContainer');
  const \u57CE\u5E02\u503C\u503C = document.getElementById('cityCheckboxesContainer');
  function \u66F4\u65B0\u57CE\u5E02\u7B5B\u9009() {
    if (!\u57CE\u5E02\u7B5B\u9009\u503C || !\u57CE\u5E02\u503C\u503C) return;

    // \u4ECE\u6D4B\u8BD5\u7ED3\u679C\u4E2D\u63D0\u53D6\u6240\u6709\u53EF\u7528\u7684\u57CE\u5E02
    const \u57CE\u5E02\u6620\u5C04 = new Map();
    \u6D4B\u8BD5\u7ED3\u679C\u5217\u8868.forEach((\u7ED3\u679C20017, \u7D22\u5F1520016) => {
      if (\u7ED3\u679C20017.success && \u7ED3\u679C20017.colo) {
        const \u673A\u623F20015 = \u7ED3\u679C20017.colo;
        if (!\u57CE\u5E02\u6620\u5C04.has(\u673A\u623F20015)) {
          \u57CE\u5E02\u6620\u5C04.set(\u673A\u623F20015, {
            colo: \u673A\u623F20015,
            name: \u83B7\u53D6\u673A\u623F\u540D\u79F0(\u673A\u623F20015),
            count: 0
          });
        }
        \u57CE\u5E02\u6620\u5C04.get(\u673A\u623F20015).count++;
      }
    });
    if (\u57CE\u5E02\u6620\u5C04.size === 0) {
      \u57CE\u5E02\u7B5B\u9009\u503C.style.display = 'none';
      return;
    }
    \u57CE\u5E02\u7B5B\u9009\u503C.style.display = 'block';
    \u57CE\u5E02\u503C\u503C.innerHTML = '';

    // \u6309\u57CE\u5E02\u540D\u79F0\u6392\u5E8F
    const \u57CE\u5E02\u5217\u8868 = Array.from(\u57CE\u5E02\u6620\u5C04.values()).sort((\u7532\u503C20014, \u4E59\u503C20013) => \u7532\u503C20014.name.localeCompare(\u4E59\u503C20013.name));
    \u57CE\u5E02\u5217\u8868.forEach(\u57CE\u5E02 => {
      const \u6807\u7B7E = document.createElement('label');
      \u6807\u7B7E.style.cssText = 'display: inline-flex; align-items: center; cursor: pointer; color: var(--accent); font-size: 0.85rem; padding: 4px 8px; background: var(--surface-2); border: 1px solid var(--line-strong); border-radius: 4px;';
      const \u590D\u9009\u684620012 = document.createElement('input');
      \u590D\u9009\u684620012.type = 'checkbox';
      \u590D\u9009\u684620012.value = \u57CE\u5E02.colo;
      \u590D\u9009\u684620012.checked = true;
      \u590D\u9009\u684620012.dataset.colo = \u57CE\u5E02.colo;
      \u590D\u9009\u684620012.style.cssText = 'margin-right: 6px; width: 16px; height: 16px; cursor: pointer;';
      const \u672C\u5730\u503C20011 = document.createElement('span');
      \u672C\u5730\u503C20011.textContent = \u57CE\u5E02.name + ' (' + \u57CE\u5E02.count + ')';
      \u6807\u7B7E.appendChild(\u590D\u9009\u684620012);
      \u6807\u7B7E.appendChild(\u672C\u5730\u503C20011);
      \u57CE\u5E02\u503C\u503C.appendChild(\u6807\u7B7E);
      \u590D\u9009\u684620012.addEventListener('change', \u6309\u57CE\u5E02\u7B5B\u9009\u7ED3\u679C);
    });

    // \u76D1\u542C\u7B5B\u9009\u6A21\u5F0F\u53D8\u5316
    const \u7B5B\u9009\u503C\u503C = document.querySelectorAll('input[name="cityFilterMode"]');
    \u7B5B\u9009\u503C\u503C.forEach(\u5355\u9009\u6846 => {
      \u5355\u9009\u6846.addEventListener('change', function () {
        if (this.value === 'all') {
          // \u5207\u6362\u5230"\u5168\u90E8\u57CE\u5E02"\u6A21\u5F0F\u65F6\uFF0C\u81EA\u52A8\u9009\u4E2D\u6240\u6709\u57CE\u5E02\u590D\u9009\u6846
          const \u57CE\u5E02\u503C20010 = \u57CE\u5E02\u503C\u503C.querySelectorAll('input[type="checkbox"]');
          \u57CE\u5E02\u503C20010.forEach(\u672C\u5730\u503C20009 => {
            \u672C\u5730\u503C20009.checked = true;
            \u672C\u5730\u503C20009.disabled = false;
          });
        }
        \u6309\u57CE\u5E02\u7B5B\u9009\u7ED3\u679C();
      });
    });
  }
  function \u6309\u57CE\u5E02\u7B5B\u9009\u7ED3\u679C() {
    if (!\u7ED3\u679C\u5217\u8868\u5217\u8868 || !\u57CE\u5E02\u503C\u503C) return;
    const \u7B5B\u9009\u503C = document.querySelector('input[name="cityFilterMode"]:checked')?.value || 'all';
    const \u7ED3\u679C\u9879\u76EE\u5217\u8868 = \u7ED3\u679C\u5217\u8868\u5217\u8868.querySelectorAll('[data-index]');
    const \u57CE\u5E02\u503C = \u57CE\u5E02\u503C\u503C.querySelectorAll('input[type="checkbox"]');
    if (\u7B5B\u9009\u503C === 'fastest10') {
      // \u53EA\u9009\u62E9\u6700\u5FEB\u768410\u4E2A
      const \u503C\u7ED3\u679C\u5217\u8868 = \u6D4B\u8BD5\u7ED3\u679C\u5217\u8868.map((\u7ED3\u679C, \u7D22\u5F1520008) => ({
        result: \u7ED3\u679C,
        index: \u7D22\u5F1520008
      })).filter(\u9879\u76EE20007 => \u9879\u76EE20007.result.success).sort((\u7532\u503C, \u4E59\u503C) => \u7532\u503C.result.latency - \u4E59\u503C.result.latency).slice(0, 10);
      const \u6700\u5FEB\u7D22\u5F15\u96C6\u5408 = new Set(\u503C\u7ED3\u679C\u5217\u8868.map(\u9879\u76EE20006 => \u9879\u76EE20006.index));
      \u7ED3\u679C\u9879\u76EE\u5217\u8868.forEach(\u9879\u76EE20005 => {
        const \u7D22\u5F15 = parseInt(\u9879\u76EE20005.dataset.index);
        const \u590D\u9009\u684620004 = \u9879\u76EE20005.querySelector('input[type="checkbox"]');
        if (\u6700\u5FEB\u7D22\u5F15\u96C6\u5408.has(\u7D22\u5F15)) {
          \u9879\u76EE20005.style.display = 'flex';
          if (\u590D\u9009\u684620004) \u590D\u9009\u684620004.checked = true;
        } else {
          \u9879\u76EE20005.style.display = 'none';
          if (\u590D\u9009\u684620004) \u590D\u9009\u684620004.checked = false;
        }
      });

      // \u7981\u7528\u57CE\u5E02\u590D\u9009\u6846
      \u57CE\u5E02\u503C.forEach(\u672C\u5730\u503C20003 => \u672C\u5730\u503C20003.disabled = true);
    } else {
      // \u6839\u636E\u9009\u4E2D\u7684\u57CE\u5E02\u7B5B\u9009
      const \u5DF2\u9009\u57CE\u5E02\u5217\u8868 = new Set();
      \u57CE\u5E02\u503C.forEach(\u672C\u5730\u503C20002 => {
        if (\u672C\u5730\u503C20002.checked) {
          \u5DF2\u9009\u57CE\u5E02\u5217\u8868.add(\u672C\u5730\u503C20002.value);
        }
      });

      // \u5982\u679C\u6240\u6709\u57CE\u5E02\u90FD\u88AB\u9009\u4E2D\uFF08\u6216\u6CA1\u6709\u9009\u4E2D\u4EFB\u4F55\u57CE\u5E02\uFF09\uFF0C\u663E\u793A\u6240\u6709\u7ED3\u679C
      const \u503C\u503C20001 = \u57CE\u5E02\u503C.length > 0 && \u5DF2\u9009\u57CE\u5E02\u5217\u8868.size === \u57CE\u5E02\u503C.length;
      const \u503C\u503C = \u5DF2\u9009\u57CE\u5E02\u5217\u8868.size === 0;
      \u7ED3\u679C\u9879\u76EE\u5217\u8868.forEach(\u9879\u76EE => {
        const \u673A\u623F20000 = \u9879\u76EE.dataset.colo || '';
        const \u590D\u9009\u6846 = \u9879\u76EE.querySelector('input[type="checkbox"]');
        if (\u503C\u503C20001 || \u503C\u503C || \u5DF2\u9009\u57CE\u5E02\u5217\u8868.has(\u673A\u623F20000)) {
          \u9879\u76EE.style.display = 'flex';
          // \u540C\u6B65\u66F4\u65B0\u7ED3\u679C\u9879\u590D\u9009\u6846\u7684\u9009\u4E2D\u72B6\u6001
          if (\u590D\u9009\u6846) {
            if (\u503C\u503C20001) {
              // \u6240\u6709\u57CE\u5E02\u90FD\u9009\u4E2D\u65F6\uFF0C\u6240\u6709\u7ED3\u679C\u9879\u590D\u9009\u6846\u90FD\u9009\u4E2D
              \u590D\u9009\u6846.checked = true;
            } else if (\u503C\u503C) {
              // \u6CA1\u6709\u9009\u4E2D\u4EFB\u4F55\u57CE\u5E02\u65F6\uFF0C\u6240\u6709\u7ED3\u679C\u9879\u590D\u9009\u6846\u90FD\u53D6\u6D88\u9009\u4E2D
              \u590D\u9009\u6846.checked = false;
            } else {
              // \u6839\u636E\u57CE\u5E02\u9009\u62E9\u72B6\u6001\u540C\u6B65\u590D\u9009\u6846
              \u590D\u9009\u6846.checked = \u5DF2\u9009\u57CE\u5E02\u5217\u8868.has(\u673A\u623F20000);
            }
          }
        } else {
          \u9879\u76EE.style.display = 'none';
          // \u53D6\u6D88\u9009\u4E2D\u9690\u85CF\u7684\u7ED3\u679C\u9879\u590D\u9009\u6846
          if (\u590D\u9009\u6846) {
            \u590D\u9009\u6846.checked = false;
          }
        }
      });

      // \u542F\u7528\u57CE\u5E02\u590D\u9009\u6846
      \u57CE\u5E02\u503C.forEach(\u672C\u5730\u503C => \u672C\u5730\u503C.disabled = false);
    }
  }
  async function \u6D4B\u8BD5\u5EF6\u8FDF(\u4E3B\u673A, \u7AEF\u53E3, \u4FE1\u53F7) {
    try {
      const \u54CD\u5E94 = await \u8BF7\u6C42\u4F18\u9009\u64CD\u4F5C('probe', { address: \u4E3B\u673A.replace(/^\\[|\\]$/g, ''), port: Number(\u7AEF\u53E3) }, \u4FE1\u53F7);
      const \u7ED3\u679C = await \u54CD\u5E94.json();
      if (!\u54CD\u5E94.ok) throw new Error(\u7ED3\u679C.message || '\u68C0\u6D4B\u5931\u8D25');
      return \u7ED3\u679C;
    } catch (\u9519\u8BEF) {
      return { success: false, latency: -1, error: \u9519\u8BEF.message, colo: '' };
    }
  }

});
</script>
    </body>
    </html>`;
    return new Response(\u503C\u9875\u9762, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8"
      }
    });
  }
  function \u83B7\u53D6\u53C9HTTP\u586B\u5145\u6807\u8BC6(\u6807\u8BC6\u4E32) {
    return { \u5934: \u6807\u8BC6\u4E32.slice(1, 7), \u952E: "_" + \u6807\u8BC6\u4E32.slice(25, 31) };
  }
  async function \u83B7\u53D6\u503C\u89E3\u6790\u65B0\u5730\u5740\u5217\u8868(\u7F51\u5740113) {
    try {
      const \u7F51\u5740\u5217\u8868112 = \u7F51\u5740113.includes(",") ? \u7F51\u5740113.split(",").map((\u7F51\u5740\u503C111) => \u7F51\u5740\u503C111.trim()).filter((\u7F51\u5740\u503C) => \u7F51\u5740\u503C) : [\u7F51\u5740113];
      const \u63A5\u53E3\u7ED3\u679C\u5217\u8868 = await \u83B7\u53D6\u4F18\u9009\u63A5\u53E3(\u7F51\u5740\u5217\u8868112, "443", 5e3);
      if (\u63A5\u53E3\u7ED3\u679C\u5217\u8868.length > 0) {
        const \u7ED3\u679C\u5217\u8868110 = [];
        const \u6B63\u5219 = /^(\[[\da-fA-F:]+\]|[\d.]+|[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)*)(?::(\d+))?(?:#(.+))?$/;
        for (const \u9879\u76EE109 of \u63A5\u53E3\u7ED3\u679C\u5217\u8868) {
          const \u672C\u5730\u503C108 = \u9879\u76EE109.match(\u6B63\u5219);
          if (\u672C\u5730\u503C108) {
            \u7ED3\u679C\u5217\u8868110.push({
              ip: \u89C4\u8303\u5316\u8282\u70B9\u4E3B\u673A(\u672C\u5730\u503C108[1]),
              port: parseInt(\u672C\u5730\u503C108[2] || "443", 10),
              name: \u672C\u5730\u503C108[3]?.trim() || \u672C\u5730\u503C108[1]
            });
          }
        }
        return \u7ED3\u679C\u5217\u8868110;
      }
      const \u54CD\u5E94107 = await fetch(\u7F51\u5740113);
      if (!\u54CD\u5E94107.ok) return [];
      const \u6587\u672C106 = await \u54CD\u5E94107.text();
      const \u7ED3\u679C\u5217\u8868105 = [];
      const \u884C\u5217\u8868104 = \u6587\u672C106.trim().replace(/\r/g, "").split("\n");
      const \u503C\u6B63\u5219 = /^([^:]+):(\d+)#(.*)$/;
      for (const \u884C103 of \u884C\u5217\u8868104) {
        const \u503C\u884C = \u884C103.trim();
        if (!\u503C\u884C) continue;
        const \u672C\u5730\u503C102 = \u503C\u884C.match(\u503C\u6B63\u5219);
        if (\u672C\u5730\u503C102) {
          \u7ED3\u679C\u5217\u8868105.push({
            ip: \u672C\u5730\u503C102[1],
            port: parseInt(\u672C\u5730\u503C102[2], 10),
            name: \u672C\u5730\u503C102[3].trim() || \u672C\u5730\u503C102[1]
          });
        }
      }
      return \u7ED3\u679C\u5217\u8868105;
    } catch (\u9519\u8BEF101) {
      return [];
    }
  }
  function \u751F\u6210\u94FE\u63A5\u5217\u8868\u6765\u6E90\u65B0\u5730\u5740\u5217\u8868(\u5217\u8868100, \u7528\u623799, \u5DE5\u4F5C\u5668\u57DF\u540D98, \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E97 = null, \u8DF3\u8FC7\u7F16\u53F796 = false, \u522B\u540D\u547D\u540D\u566895 = null) {
    const \u4E91\u5899\u8D85\u6587\u672C\u7AEF\u53E394 = [80, 8080, 8880, 2052, 2082, 2086, 2095];
    const \u4E91\u5899\u5B89\u5168\u8D85\u6587\u672C\u7AEF\u53E393 = [443, 2053, 2083, 2087, 2096, 8443];
    const \u94FE\u63A5\u5217\u886892 = [];
    const \u7F51\u9875\u5957\u63A5\u5B57\u8DEF\u5F8491 = "/?ed=2048";
    const \u534F\u8BAE = atob("dmxlc3M=");
    const \u5236\u4F5C\u8282\u70B9\u540D\u79F090 = \u522B\u540D\u547D\u540D\u566895 || \u521B\u5EFA\u503C\u8282\u70B9\u547D\u540D\u5668(\u8DF3\u8FC7\u7F16\u53F796);
    for (const \u9879\u76EE89 of \u5217\u8868100) {
      const \u7AEF\u53E388 = \u9879\u76EE89.port;
      const \u5B89\u5168\u5730\u574087 = \u9879\u76EE89.ip.includes(":") ? `[${\u9879\u76EE89.ip}]` : \u9879\u76EE89.ip;
      if (\u4E91\u5899\u5B89\u5168\u8D85\u6587\u672C\u7AEF\u53E393.includes(\u7AEF\u53E388)) {
        const \u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F086 = \u5236\u4F5C\u8282\u70B9\u540D\u79F090(\u9879\u76EE89);
        let \u94FE\u63A585 = `${\u534F\u8BAE}://${\u7528\u623799}@${\u5B89\u5168\u5730\u574087}:${\u7AEF\u53E388}?encryption=none&security=tls&sni=${\u5DE5\u4F5C\u5668\u57DF\u540D98}&fp=chrome&type=ws&host=${\u5DE5\u4F5C\u5668\u57DF\u540D98}&path=${\u7F51\u9875\u5957\u63A5\u5B57\u8DEF\u5F8491}`;
        if (\u81EA\u5B9A\u4E49\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546) \u94FE\u63A585 += `&alpn=${encodeURIComponent(\u81EA\u5B9A\u4E49\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546)}`;
        if (\u542F\u7528\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019) {
          const \u57DF\u540D\u7CFB\u7EDF\u503C84 = \u81EA\u5B9A\u4E49\u57DF\u540D\u7CFB\u7EDF || "https://223.5.5.5/dns-query";
          const \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D83 = \u81EA\u5B9A\u4E49\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D || "cloudflare-ech.com";
          \u94FE\u63A585 += `&ech=${encodeURIComponent(`${\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D83}+${\u57DF\u540D\u7CFB\u7EDF\u503C84}`)}`;
        }
        \u94FE\u63A585 += `#${encodeURIComponent(\u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F086)}`;
        \u94FE\u63A5\u5217\u886892.push(\u94FE\u63A585);
      } else if (\u4E91\u5899\u8D85\u6587\u672C\u7AEF\u53E394.includes(\u7AEF\u53E388)) {
        if (!\u7981\u7528\u975E\u4F20\u8F93\u5C42\u5B89\u5168) {
          const \u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F082 = \u5236\u4F5C\u8282\u70B9\u540D\u79F090(\u9879\u76EE89);
          const \u94FE\u63A581 = `${\u534F\u8BAE}://${\u7528\u623799}@${\u5B89\u5168\u5730\u574087}:${\u7AEF\u53E388}?encryption=none&security=none&type=ws&host=${\u5DE5\u4F5C\u5668\u57DF\u540D98}&path=${\u7F51\u9875\u5957\u63A5\u5B57\u8DEF\u5F8491}#${encodeURIComponent(\u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F082)}`;
          \u94FE\u63A5\u5217\u886892.push(\u94FE\u63A581);
        }
      } else {
        const \u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F080 = \u5236\u4F5C\u8282\u70B9\u540D\u79F090(\u9879\u76EE89);
        let \u94FE\u63A579 = `${\u534F\u8BAE}://${\u7528\u623799}@${\u5B89\u5168\u5730\u574087}:${\u7AEF\u53E388}?encryption=none&security=tls&sni=${\u5DE5\u4F5C\u5668\u57DF\u540D98}&fp=chrome&type=ws&host=${\u5DE5\u4F5C\u5668\u57DF\u540D98}&path=${\u7F51\u9875\u5957\u63A5\u5B57\u8DEF\u5F8491}`;
        if (\u81EA\u5B9A\u4E49\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546) \u94FE\u63A579 += `&alpn=${encodeURIComponent(\u81EA\u5B9A\u4E49\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546)}`;
        if (\u542F\u7528\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019) {
          const \u57DF\u540D\u7CFB\u7EDF\u503C78 = \u81EA\u5B9A\u4E49\u57DF\u540D\u7CFB\u7EDF || "https://223.5.5.5/dns-query";
          const \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D77 = \u81EA\u5B9A\u4E49\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D || "cloudflare-ech.com";
          \u94FE\u63A579 += `&ech=${encodeURIComponent(`${\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D77}+${\u57DF\u540D\u7CFB\u7EDF\u503C78}`)}`;
        }
        \u94FE\u63A579 += `#${encodeURIComponent(\u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F080)}`;
        \u94FE\u63A5\u5217\u886892.push(\u94FE\u63A579);
      }
    }
    return \u94FE\u63A5\u5217\u886892;
  }
  function \u751F\u6210\u6269\u5C55\u8D85\u6587\u672C\u94FE\u63A5\u5217\u8868\u6765\u6E90\u6E90(\u5217\u886876, \u7528\u623775, \u5DE5\u4F5C\u5668\u57DF\u540D74, \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E73 = null, \u8DF3\u8FC7\u7F16\u53F772 = false, \u522B\u540D\u547D\u540D\u566871 = null) {
    const \u94FE\u63A5\u5217\u886870 = [];
    const \u8282\u70B9\u8DEF\u5F84 = \u7528\u623775.substring(0, 8);
    const \u5236\u4F5C\u8282\u70B9\u540D\u79F069 = \u522B\u540D\u547D\u540D\u566871 || \u521B\u5EFA\u503C\u8282\u70B9\u547D\u540D\u5668(\u8DF3\u8FC7\u7F16\u53F772);
    for (const \u9879\u76EE68 of \u5217\u886876) {
      const \u5B89\u5168\u5730\u574067 = \u9879\u76EE68.ip.includes(":") ? `[${\u9879\u76EE68.ip}]` : \u9879\u76EE68.ip;
      const \u7AEF\u53E366 = \u9879\u76EE68.port || 443;
      const \u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F065 = \u5236\u4F5C\u8282\u70B9\u540D\u79F069(\u9879\u76EE68);
      const \u53C2\u6570 = new URLSearchParams({
        encryption: "none",
        security: "tls",
        sni: \u5DE5\u4F5C\u5668\u57DF\u540D74,
        fp: "chrome",
        type: "xhttp",
        host: \u5DE5\u4F5C\u5668\u57DF\u540D74,
        path: `/${\u8282\u70B9\u8DEF\u5F84}`,
        mode: "stream-one"
      });
      const { \u5934: \u53C9\u586B\u5145\u593465, \u952E: \u53C9\u586B\u5145\u952E65 } = \u83B7\u53D6\u53C9HTTP\u586B\u5145\u6807\u8BC6(\u7528\u623775);
      \u53C2\u6570.set("extra", JSON.stringify({
        xPaddingObfsMode: true,
        xPaddingMethod: "tokenish",
        xPaddingPlacement: "queryInHeader",
        xPaddingHeader: \u53C9\u586B\u5145\u593465,
        xPaddingKey: \u53C9\u586B\u5145\u952E65
      }));
      \u53C2\u6570.set("alpn", "h2");
      if (\u542F\u7528\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019) {
        const \u57DF\u540D\u7CFB\u7EDF\u503C64 = \u81EA\u5B9A\u4E49\u57DF\u540D\u7CFB\u7EDF || "https://223.5.5.5/dns-query";
        const \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D63 = \u81EA\u5B9A\u4E49\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D || "cloudflare-ech.com";
        \u53C2\u6570.set("ech", `${\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D63}+${\u57DF\u540D\u7CFB\u7EDF\u503C64}`);
      }
      \u94FE\u63A5\u5217\u886870.push(`${\u89E3\u780164("dmxlc3M6Ly8=")}${\u7528\u623775}@${\u5B89\u5168\u5730\u574067}:${\u7AEF\u53E366}?${\u53C2\u6570.toString()}#${encodeURIComponent(\u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F065)}`);
    }
    return \u94FE\u63A5\u5217\u886870;
  }
  async function \u751F\u6210\u6728\u9A6C\u94FE\u63A5\u5217\u8868\u6765\u6E90\u65B0\u5730\u5740\u5217\u8868(\u5217\u8868, \u7528\u6237, \u5DE5\u4F5C\u5668\u57DF\u540D, \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u914D\u7F6E = null, \u8DF3\u8FC7\u7F16\u53F7 = false, \u522B\u540D\u547D\u540D\u5668 = null) {
    const \u4E91\u5899\u8D85\u6587\u672C\u7AEF\u53E3 = [80, 8080, 8880, 2052, 2082, 2086, 2095];
    const \u4E91\u5899\u5B89\u5168\u8D85\u6587\u672C\u7AEF\u53E3 = [443, 2053, 2083, 2087, 2096, 8443];
    const \u94FE\u63A5\u5217\u8868 = [];
    const \u7F51\u9875\u5957\u63A5\u5B57\u8DEF\u5F84 = "/?ed=2048";
    const \u5BC6\u7801 = \u4F20\u8F93\u8DEF\u5F84 || \u7528\u6237;
    const \u5236\u4F5C\u8282\u70B9\u540D\u79F0 = \u522B\u540D\u547D\u540D\u5668 || \u521B\u5EFA\u503C\u8282\u70B9\u547D\u540D\u5668(\u8DF3\u8FC7\u7F16\u53F7);
    for (const \u9879\u76EE62 of \u5217\u8868) {
      const \u7AEF\u53E361 = \u9879\u76EE62.port;
      const \u5B89\u5168\u5730\u5740 = \u9879\u76EE62.ip.includes(":") ? `[${\u9879\u76EE62.ip}]` : \u9879\u76EE62.ip;
      if (\u4E91\u5899\u5B89\u5168\u8D85\u6587\u672C\u7AEF\u53E3.includes(\u7AEF\u53E361)) {
        const \u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F060 = \u5236\u4F5C\u8282\u70B9\u540D\u79F0(\u9879\u76EE62);
        let \u94FE\u63A559 = `${atob("dHJvamFuOi8v")}${\u5BC6\u7801}@${\u5B89\u5168\u5730\u5740}:${\u7AEF\u53E361}?security=tls&sni=${\u5DE5\u4F5C\u5668\u57DF\u540D}&fp=chrome&type=ws&host=${\u5DE5\u4F5C\u5668\u57DF\u540D}&path=${\u7F51\u9875\u5957\u63A5\u5B57\u8DEF\u5F84}`;
        if (\u81EA\u5B9A\u4E49\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546) \u94FE\u63A559 += `&alpn=${encodeURIComponent(\u81EA\u5B9A\u4E49\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546)}`;
        if (\u542F\u7528\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019) {
          const \u57DF\u540D\u7CFB\u7EDF\u503C58 = \u81EA\u5B9A\u4E49\u57DF\u540D\u7CFB\u7EDF || "https://223.5.5.5/dns-query";
          const \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D57 = \u81EA\u5B9A\u4E49\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D || "cloudflare-ech.com";
          \u94FE\u63A559 += `&ech=${encodeURIComponent(`${\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D57}+${\u57DF\u540D\u7CFB\u7EDF\u503C58}`)}`;
        }
        \u94FE\u63A559 += `#${encodeURIComponent(\u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F060)}`;
        \u94FE\u63A5\u5217\u8868.push(\u94FE\u63A559);
      } else if (\u4E91\u5899\u8D85\u6587\u672C\u7AEF\u53E3.includes(\u7AEF\u53E361)) {
        if (!\u7981\u7528\u975E\u4F20\u8F93\u5C42\u5B89\u5168) {
          const \u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F056 = \u5236\u4F5C\u8282\u70B9\u540D\u79F0(\u9879\u76EE62);
          const \u94FE\u63A555 = `${atob("dHJvamFuOi8v")}${\u5BC6\u7801}@${\u5B89\u5168\u5730\u5740}:${\u7AEF\u53E361}?security=none&type=ws&host=${\u5DE5\u4F5C\u5668\u57DF\u540D}&path=${\u7F51\u9875\u5957\u63A5\u5B57\u8DEF\u5F84}#${encodeURIComponent(\u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F056)}`;
          \u94FE\u63A5\u5217\u8868.push(\u94FE\u63A555);
        }
      } else {
        const \u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F0 = \u5236\u4F5C\u8282\u70B9\u540D\u79F0(\u9879\u76EE62);
        let \u94FE\u63A5 = `${atob("dHJvamFuOi8v")}${\u5BC6\u7801}@${\u5B89\u5168\u5730\u5740}:${\u7AEF\u53E361}?security=tls&sni=${\u5DE5\u4F5C\u5668\u57DF\u540D}&fp=chrome&type=ws&host=${\u5DE5\u4F5C\u5668\u57DF\u540D}&path=${\u7F51\u9875\u5957\u63A5\u5B57\u8DEF\u5F84}`;
        if (\u81EA\u5B9A\u4E49\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546) \u94FE\u63A5 += `&alpn=${encodeURIComponent(\u81EA\u5B9A\u4E49\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546)}`;
        if (\u542F\u7528\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019) {
          const \u57DF\u540D\u7CFB\u7EDF\u503C = \u81EA\u5B9A\u4E49\u57DF\u540D\u7CFB\u7EDF || "https://223.5.5.5/dns-query";
          const \u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D = \u81EA\u5B9A\u4E49\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D || "cloudflare-ech.com";
          \u94FE\u63A5 += `&ech=${encodeURIComponent(`${\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D}+${\u57DF\u540D\u7CFB\u7EDF\u503C}`)}`;
        }
        \u94FE\u63A5 += `#${encodeURIComponent(\u7F51\u9875\u5957\u63A5\u5B57\u8282\u70B9\u540D\u79F0)}`;
        \u94FE\u63A5\u5217\u8868.push(\u94FE\u63A5);
      }
    }
    return \u94FE\u63A5\u5217\u8868;
  }
  function \u66F4\u65B0\u914D\u7F6E\u503C() {
    const \u6709\u6548\u914D\u7F6E = \u83B7\u53D6\u6709\u6548\u914D\u7F6E\u5FEB\u7167();
    const \u624B\u52A8\u5730\u533A = \u6709\u6548\u914D\u7F6E.wk;
    if (\u624B\u52A8\u5730\u533A && \u624B\u52A8\u5730\u533A.trim()) {
      \u624B\u52A8\u5DE5\u4F5C\u5668\u5730\u533A = \u624B\u52A8\u5730\u533A.trim().toUpperCase();
      \u5F53\u524D\u5DE5\u4F5C\u5668\u5730\u533A = \u624B\u52A8\u5DE5\u4F5C\u5668\u5730\u533A;
    } else {
      const \u672C\u5730\u503C = \u6709\u6548\u914D\u7F6E.p;
      if (\u672C\u5730\u503C && \u672C\u5730\u503C.trim()) {
        \u5F53\u524D\u5DE5\u4F5C\u5668\u5730\u533A = "CUSTOM";
      } else {
        \u624B\u52A8\u5DE5\u4F5C\u5668\u5730\u533A = "";
        \u5F53\u524D\u5DE5\u4F5C\u5668\u5730\u533A = "";
      }
    }
    \u542F\u7528\u5730\u533A\u5339\u914D = !(\u6709\u6548\u914D\u7F6E.rm && \u6709\u6548\u914D\u7F6E.rm.toLowerCase() === "no");
    \u542F\u7528\u660E\u6587 = \u6709\u6548\u914D\u7F6E.ev === "yes";
    \u542F\u7528\u6728\u9A6C = \u6709\u6548\u914D\u7F6E.et === "yes";
    \u542F\u7528\u6269\u5C55\u4F20\u8F93 = \u6709\u6548\u914D\u7F6E.ex === "yes";
    \u4F20\u8F93\u8DEF\u5F84 = \u6709\u6548\u914D\u7F6E.tp || "";
    \u8BA2\u9605\u8F6C\u6362\u63A5\u53E3 = \u6709\u6548\u914D\u7F6E.scu || \u914D\u7F6E\u9ED8\u8BA4\u503C.scu;
    \u542F\u7528\u4F18\u9009\u57DF\u540D = \u6709\u6548\u914D\u7F6E.epd === "yes";
    \u542F\u7528\u4F18\u9009\u5730\u5740 = \u6709\u6548\u914D\u7F6E.epi === "yes";
    \u542F\u7528\u4ED3\u5E93\u4F18\u9009 = \u6709\u6548\u914D\u7F6E.egi === "yes";
    \u542F\u7528\u539F\u751F\u5730\u5740 = \u6709\u6548\u914D\u7F6E.ena === "yes";
    \u542F\u7528\u5BB6\u5BBD\u94FE\u5F0F = \u6709\u6548\u914D\u7F6E.jk === "yes";
    \u542F\u7528\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019 = \u6709\u6548\u914D\u7F6E.ech === "yes";
    \u81EA\u5B9A\u4E49\u57DF\u540D\u7CFB\u7EDF = \u6709\u6548\u914D\u7F6E.customDNS || \u914D\u7F6E\u9ED8\u8BA4\u503C.customDNS;
    \u81EA\u5B9A\u4E49\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019\u57DF\u540D = \u6709\u6548\u914D\u7F6E.customECHDomain || \u914D\u7F6E\u9ED8\u8BA4\u503C.customECHDomain;
    \u81EA\u5B9A\u4E49\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546 = \u89C4\u8303\u5316\u5E94\u7528\u5C42\u534F\u8BAE\u534F\u5546(\u6709\u6548\u914D\u7F6E.alpn || "");
    \u7981\u7528\u975E\u4F20\u8F93\u5C42\u5B89\u5168 = \u6709\u6548\u914D\u7F6E.dkby === "yes" || \u542F\u7528\u52A0\u5BC6\u5BA2\u6237\u7AEF\u95EE\u5019;
    const \u964D\u7EA7\u63A7\u5236\u503C = (\u6709\u6548\u914D\u7F6E.qj || "").toLowerCase();
    \u542F\u7528\u4EE3\u7406\u964D\u7EA7 = \u964D\u7EA7\u63A7\u5236\u503C === "no";
    \u4EC5\u8D70\u4EE3\u7406 = \u964D\u7EA7\u63A7\u5236\u503C === "only";
    \u81EA\u5B9A\u4E49\u8DEF\u5F84 = \u6709\u6548\u914D\u7F6E.d || "";
    \u4F18\u9009\u5730\u5740\u6E90 = \u6709\u6548\u914D\u7F6E.yxURL || "";
    \u56DE\u9000\u5730\u5740 = \u6709\u6548\u914D\u7F6E.p ? \u6709\u6548\u914D\u7F6E.p.trim() : "";
    \u4EE3\u74065\u914D\u7F6E = \u6709\u6548\u914D\u7F6E.s || "";
    if (\u4EE3\u74065\u914D\u7F6E) {
      try {
        \u5DF2\u89E3\u6790\u4EE3\u74065\u914D\u7F6E = \u89E3\u6790\u4EE3\u7406\u914D\u7F6E(\u4EE3\u74065\u914D\u7F6E);
        \u662F\u5426\u4EE3\u7406\u5DF2\u542F\u7528 = true;
      } catch (\u9519\u8BEF31) {
        \u662F\u5426\u4EE3\u7406\u5DF2\u542F\u7528 = false;
      }
    } else {
      \u5DF2\u89E3\u6790\u4EE3\u74065\u914D\u7F6E = {};
      \u662F\u5426\u4EE3\u7406\u5DF2\u542F\u7528 = false;
    }
    \u7981\u7528\u4F18\u9009 = !!(\u6709\u6548\u914D\u7F6E.yxby && \u6709\u6548\u914D\u7F6E.yxby.toLowerCase() === "yes");
  }
  function \u66F4\u65B0\u81EA\u5B9A\u4E49\u4F18\u9009\u6765\u6E90\u503C() {
    const \u503C\u503C30 = \u83B7\u53D6\u914D\u7F6E\u503C("yx", "");
    if (\u503C\u503C30) {
      try {
        const \u4F18\u9009\u5217\u8868 = \u503C\u503C30.split(/[,\r\n]+/).map((\u9879\u76EE29) => \u9879\u76EE29.trim()).filter((\u9879\u76EE28) => \u9879\u76EE28);
        \u81EA\u5B9A\u4E49\u4F18\u9009\u5730\u5740\u5217\u8868 = [];
        \u81EA\u5B9A\u4E49\u4F18\u9009\u57DF\u540D\u5217\u8868 = [];
        \u4F18\u9009\u5217\u8868.forEach((\u9879\u76EE27) => {
          let \u8282\u70B9\u540D\u79F026 = "";
          let \u5730\u5740\u90E8\u520625 = \u9879\u76EE27;
          if (\u9879\u76EE27.includes("#")) {
            const \u90E8\u5206\u5217\u886824 = \u9879\u76EE27.split("#");
            \u5730\u5740\u90E8\u520625 = \u90E8\u5206\u5217\u886824[0].trim();
            \u8282\u70B9\u540D\u79F026 = \u90E8\u5206\u5217\u886824[1].trim();
          }
          const {
            address: \u5730\u574023,
            port: \u7AEF\u53E322
          } = \u89E3\u6790\u5730\u5740\u503C\u7AEF\u53E3(\u5730\u5740\u90E8\u520625);
          if (!\u8282\u70B9\u540D\u79F026) {
            \u8282\u70B9\u540D\u79F026 = "\u81EA\u5B9A\u4E49\u4F18\u9009-" + \u5730\u574023 + (\u7AEF\u53E322 ? ":" + \u7AEF\u53E322 : "");
          }
          if (\u662F\u5426\u6709\u6548\u5730\u5740(\u5730\u574023)) {
            \u81EA\u5B9A\u4E49\u4F18\u9009\u5730\u5740\u5217\u8868.push({
              ip: \u5730\u574023,
              port: \u7AEF\u53E322,
              isp: \u8282\u70B9\u540D\u79F026
            });
          } else {
            \u81EA\u5B9A\u4E49\u4F18\u9009\u57DF\u540D\u5217\u8868.push({
              domain: \u5730\u574023,
              port: \u7AEF\u53E322,
              name: \u8282\u70B9\u540D\u79F026
            });
          }
        });
      } catch (\u9519\u8BEF) {
        \u81EA\u5B9A\u4E49\u4F18\u9009\u5730\u5740\u5217\u8868 = [];
        \u81EA\u5B9A\u4E49\u4F18\u9009\u57DF\u540D\u5217\u8868 = [];
      }
    } else {
      \u81EA\u5B9A\u4E49\u4F18\u9009\u5730\u5740\u5217\u8868 = [];
      \u81EA\u5B9A\u4E49\u4F18\u9009\u57DF\u540D\u5217\u8868 = [];
    }
  }
  async function \u83B7\u53D6\u4F18\u9009\u63A5\u53E3(\u7F51\u5740\u5217\u8868, \u9ED8\u8BA4\u7AEF\u53E3 = "443", \u8D85\u65F6 = 3e3) {
    if (!\u7F51\u5740\u5217\u8868?.length) return [];
    const \u7ED3\u679C\u5217\u8868 = /* @__PURE__ */ new Set();
    await Promise.allSettled(\u7F51\u5740\u5217\u8868.map(async (\u7F51\u5740) => {
      try {
        const \u63A7\u5236\u5668 = new AbortController();
        const \u8D85\u65F6\u6807\u8BC6 = setTimeout(() => \u63A7\u5236\u5668.abort(), \u8D85\u65F6);
        const \u54CD\u5E94 = await fetch(\u7F51\u5740, {
          signal: \u63A7\u5236\u5668.signal
        });
        clearTimeout(\u8D85\u65F6\u6807\u8BC6);
        let \u6587\u672C = "";
        try {
          const \u7F13\u51B2 = await \u54CD\u5E94.arrayBuffer();
          const \u5185\u5BB9\u7C7B\u578B = (\u54CD\u5E94.headers.get("content-type") || "").toLowerCase();
          const \u5B57\u7B26\u96C6 = \u5185\u5BB9\u7C7B\u578B.match(/charset=([^\s;]+)/i)?.[1]?.toLowerCase() || "";
          let \u89E3\u7801\u5668\u5217\u8868 = ["utf-8", "gb2312"];
          if (\u5B57\u7B26\u96C6.includes("gb") || \u5B57\u7B26\u96C6.includes("gbk") || \u5B57\u7B26\u96C6.includes("gb2312")) {
            \u89E3\u7801\u5668\u5217\u8868 = ["gb2312", "utf-8"];
          }
          let \u89E3\u7801\u6210\u529F = false;
          for (const \u89E3\u7801\u5668 of \u89E3\u7801\u5668\u5217\u8868) {
            try {
              const \u5DF2\u89E3\u7801 = new TextDecoder(\u89E3\u7801\u5668).decode(\u7F13\u51B2);
              if (\u5DF2\u89E3\u7801 && \u5DF2\u89E3\u7801.length > 0 && !\u5DF2\u89E3\u7801.includes("\uFFFD")) {
                \u6587\u672C = \u5DF2\u89E3\u7801;
                \u89E3\u7801\u6210\u529F = true;
                break;
              } else if (\u5DF2\u89E3\u7801 && \u5DF2\u89E3\u7801.length > 0) {
                continue;
              }
            } catch (\u4E8B\u4EF6\u503C16) {
              continue;
            }
          }
          if (!\u89E3\u7801\u6210\u529F) {
            \u6587\u672C = await \u54CD\u5E94.text();
          }
          if (!\u6587\u672C || \u6587\u672C.trim().length === 0) {
            return;
          }
        } catch (\u4E8B\u4EF6\u503C15) {
          return;
        }
        const \u884C\u5217\u8868 = \u6587\u672C.trim().split("\n").map((\u884C\u503C14) => \u884C\u503C14.trim()).filter((\u884C\u503C) => \u884C\u503C);
        const \u662F\u5426\u503C = \u884C\u5217\u8868.length > 1 && \u884C\u5217\u8868[0].includes(",");
        const \u516D\u7248\u5730\u5740\u6A21\u5F0F = /^[^\[\]]*:[^\[\]]*:[^\[\]]/;
        if (!\u662F\u5426\u503C) {
          \u884C\u5217\u8868.forEach((\u884C13) => {
            const \u4E95\u53F7\u7D22\u5F15 = \u884C13.indexOf("#");
            const [\u4E3B\u673A\u90E8\u5206, \u5907\u6CE8] = \u4E95\u53F7\u7D22\u5F15 > -1 ? [\u884C13.substring(0, \u4E95\u53F7\u7D22\u5F15), \u884C13.substring(\u4E95\u53F7\u7D22\u5F15)] : [\u884C13, ""];
            let \u662F\u5426\u6709\u7AEF\u53E3 = false;
            if (\u4E3B\u673A\u90E8\u5206.startsWith("[")) {
              \u662F\u5426\u6709\u7AEF\u53E3 = /\]:(\d+)$/.test(\u4E3B\u673A\u90E8\u5206);
            } else {
              const \u503C\u7D22\u5F15 = \u4E3B\u673A\u90E8\u5206.lastIndexOf(":");
              \u662F\u5426\u6709\u7AEF\u53E3 = \u503C\u7D22\u5F15 > -1 && /^\d+$/.test(\u4E3B\u673A\u90E8\u5206.substring(\u503C\u7D22\u5F15 + 1));
            }
            const \u7AEF\u53E312 = new URL(\u7F51\u5740).searchParams.get("port") || \u9ED8\u8BA4\u7AEF\u53E3;
            \u7ED3\u679C\u5217\u8868.add(\u662F\u5426\u6709\u7AEF\u53E3 ? \u884C13 : `${\u4E3B\u673A\u90E8\u5206}:${\u7AEF\u53E312}${\u5907\u6CE8}`);
          });
        } else {
          const \u5934\u90E8\u5217\u8868 = \u884C\u5217\u8868[0].split(",").map((\u5934\u503C11) => \u5934\u503C11.trim());
          const \u6570\u636E\u884C\u5217\u8868 = \u884C\u5217\u8868.slice(1);
          if (\u5934\u90E8\u5217\u8868.includes("IP\u5730\u5740") && \u5934\u90E8\u5217\u8868.includes("\u7AEF\u53E3") && \u5934\u90E8\u5217\u8868.includes("\u6570\u636E\u4E2D\u5FC3")) {
            const \u5730\u5740\u7D22\u5F1510 = \u5934\u90E8\u5217\u8868.indexOf("IP\u5730\u5740"), \u7AEF\u53E3\u7D22\u5F15 = \u5934\u90E8\u5217\u8868.indexOf("\u7AEF\u53E3");
            const \u5907\u6CE8\u7D22\u5F15 = \u5934\u90E8\u5217\u8868.indexOf("\u56FD\u5BB6") > -1 ? \u5934\u90E8\u5217\u8868.indexOf("\u56FD\u5BB6") : \u5934\u90E8\u5217\u8868.indexOf("\u57CE\u5E02") > -1 ? \u5934\u90E8\u5217\u8868.indexOf("\u57CE\u5E02") : \u5934\u90E8\u5217\u8868.indexOf("\u6570\u636E\u4E2D\u5FC3");
            const \u4F20\u8F93\u5C42\u5B89\u5168\u7D22\u5F15 = \u5934\u90E8\u5217\u8868.indexOf("TLS");
            \u6570\u636E\u884C\u5217\u8868.forEach((\u884C9) => {
              const \u5217\u5217\u88688 = \u884C9.split(",").map((\u4E19\u503C7) => \u4E19\u503C7.trim());
              if (\u4F20\u8F93\u5C42\u5B89\u5168\u7D22\u5F15 !== -1 && \u5217\u5217\u88688[\u4F20\u8F93\u5C42\u5B89\u5168\u7D22\u5F15]?.toLowerCase() !== "true") return;
              const \u5305\u88F9\u5730\u57406 = \u516D\u7248\u5730\u5740\u6A21\u5F0F.test(\u5217\u5217\u88688[\u5730\u5740\u7D22\u5F1510]) ? `[${\u5217\u5217\u88688[\u5730\u5740\u7D22\u5F1510]}]` : \u5217\u5217\u88688[\u5730\u5740\u7D22\u5F1510];
              \u7ED3\u679C\u5217\u8868.add(`${\u5305\u88F9\u5730\u57406}:${\u5217\u5217\u88688[\u7AEF\u53E3\u7D22\u5F15]}#${\u5217\u5217\u88688[\u5907\u6CE8\u7D22\u5F15]}`);
            });
          } else if (\u5934\u90E8\u5217\u8868.some((\u5934\u503C5) => \u5934\u503C5.includes("IP")) && \u5934\u90E8\u5217\u8868.some((\u5934\u503C4) => \u5934\u503C4.includes("\u5EF6\u8FDF")) && \u5934\u90E8\u5217\u8868.some((\u5934\u503C3) => \u5934\u503C3.includes("\u4E0B\u8F7D\u901F\u5EA6"))) {
            const \u5730\u5740\u7D22\u5F15 = \u5934\u90E8\u5217\u8868.findIndex((\u5934\u503C2) => \u5934\u503C2.includes("IP"));
            const \u5EF6\u8FDF\u7D22\u5F15 = \u5934\u90E8\u5217\u8868.findIndex((\u5934\u503C1) => \u5934\u503C1.includes("\u5EF6\u8FDF"));
            const \u901F\u5EA6\u7D22\u5F15 = \u5934\u90E8\u5217\u8868.findIndex((\u5934\u503C) => \u5934\u503C.includes("\u4E0B\u8F7D\u901F\u5EA6"));
            const \u7AEF\u53E3 = new URL(\u7F51\u5740).searchParams.get("port") || \u9ED8\u8BA4\u7AEF\u53E3;
            \u6570\u636E\u884C\u5217\u8868.forEach((\u884C) => {
              const \u5217\u5217\u8868 = \u884C.split(",").map((\u4E19\u503C) => \u4E19\u503C.trim());
              const \u5305\u88F9\u5730\u5740 = \u516D\u7248\u5730\u5740\u6A21\u5F0F.test(\u5217\u5217\u8868[\u5730\u5740\u7D22\u5F15]) ? `[${\u5217\u5217\u8868[\u5730\u5740\u7D22\u5F15]}]` : \u5217\u5217\u8868[\u5730\u5740\u7D22\u5F15];
              \u7ED3\u679C\u5217\u8868.add(`${\u5305\u88F9\u5730\u5740}:${\u7AEF\u53E3}#CF\u4F18\u9009 ${\u5217\u5217\u8868[\u5EF6\u8FDF\u7D22\u5F15]}ms ${\u5217\u5217\u8868[\u901F\u5EA6\u7D22\u5F15]}MB/s`);
            });
          }
        }
      } catch (\u4E8B\u4EF6\u503C) {
      }
    }));
    return Array.from(\u7ED3\u679C\u5217\u8868);
  }
  function createEngine(config2, uuid2) {
    \u8BA4\u8BC1\u4EE4\u724C = uuid2;
    \u952E\u503C\u914D\u7F6E = config2;
    \u66F4\u65B0\u914D\u7F6E\u503C();
    \u5F53\u524D\u5DE5\u4F5C\u5668\u5730\u533A ||= "CF";
    \u66F4\u65B0\u81EA\u5B9A\u4E49\u4F18\u9009\u6765\u6E90\u503C();
    return { render: (request) => \u5904\u7406\u8BA2\u9605\u503C(request, uuid2), subscribe: (request) => \u5904\u7406\u8BA2\u9605\u8BF7\u6C42(request, uuid2), defaults: \u914D\u7F6E\u9ED8\u8BA4\u503C };
  }
  return createEngine(config, uuid);
}

// src/preferred.mjs
import { isIP as isIP4 } from "node:net";
var privateTesting = process.env.CFNEW_ALLOW_PRIVATE === "yes";
function isPublicAddress(address) {
  const value = address.toLowerCase();
  if (isIP4(value) === 4) {
    const [a, b] = value.split(".").map(Number);
    return !(a === 0 || a === 10 || a === 127 || a >= 224 || a === 169 && b === 254 || a === 172 && b >= 16 && b <= 31 || a === 192 && b === 168 || a === 100 && b >= 64 && b <= 127 || a === 198 && (b === 18 || b === 19));
  }
  if (value.startsWith("::ffff:") && value.includes(".")) return isPublicAddress(value.slice(7));
  return isIP4(value) === 6 && /^[23][0-9a-f]{3}:/.test(value) && !value.startsWith("2001:db8:");
}
async function readPublic(url, { timeout = 8e3, limit = 1048576, signal } = {}) {
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) throw new Error("\u6765\u6E90\u987B\u4E3A HTTP \u6216 HTTPS \u5730\u5740");
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (isIP4(host) && !privateTesting && !isPublicAddress(host)) throw new Error("\u53EA\u80FD\u68C0\u6D4B\u516C\u7F51\u5730\u5740");
  const response = await fetch(url, {
    signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(timeout)]) : AbortSignal.timeout(timeout),
    redirect: "manual",
    headers: { "User-Agent": "Mozilla/5.0 (compatible; CFnewPanel)", "Accept": "*/*" }
  });
  const body = (await response.text()).slice(0, limit);
  const headers = {};
  response.headers.forEach((v, k) => {
    headers[k.toLowerCase()] = v;
  });
  return { status: response.status, headers, body };
}
function normalizePreferredList(text, defaultPort = "443") {
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter((line) => line && !line.startsWith("#"));
  if (!lines.length) return "";
  const headers = lines[0].split(",").map((value) => value.trim());
  const ipIndex = headers.findIndex((value) => /IP/i.test(value));
  if (lines.length > 1 && ipIndex >= 0 && headers.some((value) => ["\u7AEF\u53E3", "\u6570\u636E\u4E2D\u5FC3", "\u5E73\u5747\u5EF6\u8FDF", "\u4E0B\u8F7D\u901F\u5EA6"].some((label) => value.includes(label)))) {
    const portIndex = headers.indexOf("\u7AEF\u53E3"), tlsIndex = headers.indexOf("TLS");
    const nameIndex = ["\u56FD\u5BB6", "\u57CE\u5E02", "\u6570\u636E\u4E2D\u5FC3"].map((label) => headers.indexOf(label)).find((index) => index >= 0);
    return lines.slice(1).flatMap((line) => {
      const fields = line.split(",").map((value) => value.trim());
      if (tlsIndex >= 0 && fields[tlsIndex]?.toLowerCase() !== "true") return [];
      const host = fields[ipIndex];
      if (!host) return [];
      const wrapped = isIP4(host) === 6 ? "[" + host + "]" : host;
      return [wrapped + ":" + (portIndex >= 0 ? fields[portIndex] : defaultPort) + (nameIndex !== void 0 ? "#" + fields[nameIndex] : "")];
    }).join("\n");
  }
  return lines.flatMap((line) => line.split(",").map((value) => value.trim()).filter(Boolean)).join("\n");
}
async function fetchPreferredList(value, signal) {
  let url = new URL(value);
  for (let redirects = 0; redirects <= 3; redirects++) {
    const response = await readPublic(url, { signal });
    if ([301, 302, 303, 307, 308].includes(response.status) && response.headers.location) {
      url = new URL(response.headers.location, url);
      continue;
    }
    if (response.status !== 200) throw new Error("\u5217\u8868\u6765\u6E90\u8FD4\u56DE HTTP " + response.status);
    return normalizePreferredList(response.body, url.searchParams.get("port") || "443");
  }
  throw new Error("\u5217\u8868\u6765\u6E90\u91CD\u5B9A\u5411\u8FC7\u591A");
}
async function probePreferred(workerBase, address, port, signal) {
  return { success: false, latency: -1, colo: "", error: "\u5408\u5E76\u7248\u4E0D\u652F\u6301\u670D\u52A1\u7AEF\u4F18\u9009\u63A2\u6D4B\uFF0C\u8BF7\u7528\u5BA2\u6237\u7AEF\u6D4B\u901F" };
}

// src/release.mjs
var PANEL_VERSION = "2026.10.17.2";
function coreRelease(config) {
  const coreVersion = typeof config.coreVersion === "string" ? config.coreVersion : "";
  return {
    panelVersion: PANEL_VERSION,
    coreVersion,
    needsUpdate: coreVersion !== PANEL_VERSION,
    changes: [
      "\u65B0\u589E Free CPU \u4FDD\u62A4\u5F00\u5173\uFF0C\u6309\u5355\u8FDE\u63A5\u53CC\u5411\u6D41\u91CF\u548C\u6570\u636E\u5757\u9884\u7B97\u63D0\u524D\u65AD\u5F00\u3002",
      "\u9ED8\u8BA4\u5173\u95ED\uFF1B\u5F00\u542F\u540E\u53EF\u80FD\u4E2D\u65AD\u4E0B\u8F7D\u548C\u89C6\u9891\uFF0C\u9700\u5BA2\u6237\u7AEF\u91CD\u8FDE\u3002\u66F4\u65B0\u914D\u5957\u5185\u6838\u540E\u751F\u6548\u3002"
    ],
    zipUrl: "https://raw.githubusercontent.com/byJoey/cfnew/core-only/pages.zip",
    workerUrl: "https://raw.githubusercontent.com/byJoey/cfnew/core-only/_worker.js"
  };
}

// src/theme.css
var theme_default = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-border-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-leading:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-duration:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0}}}@layer theme{:root,:host{--color-white:#fff;--spacing:.25rem;--container-md:28rem;--container-xl:36rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height:calc(1.5 / 1);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--font-weight-light:300;--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--tracking-tight:-.025em;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--blur-md:12px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:"Geist", -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", "Vazirmatn", Tahoma, sans-serif;--default-mono-font-family:"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, "PingFang SC", monospace}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}html{color-scheme:light;scroll-behavior:smooth;scroll-padding-top:4rem}html.dark{color-scheme:dark}body{background-color:var(--page);font-family:Geist,-apple-system,BlinkMacSystemFont,PingFang SC,Hiragino Sans GB,Microsoft YaHei UI,Microsoft YaHei,Vazirmatn,Tahoma,sans-serif;font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height));--tw-leading:calc(var(--spacing) * 6);line-height:calc(var(--spacing) * 6);color:var(--fg);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-feature-settings:"liga" 1, "calt" 1}a{color:var(--link)}a:hover{text-underline-offset:2px;text-decoration-line:underline}:focus-visible{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);--tw-ring-color:var(--link);--tw-ring-offset-width:2px;--tw-ring-offset-shadow:var(--tw-ring-inset, ) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-offset-color:var(--page);--tw-outline-style:none;outline-style:none}input[type=text],input[type=number],input:not([type]),select,textarea{height:calc(var(--spacing) * 10);border-radius:var(--radius-md);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--card);width:100%;padding-inline:calc(var(--spacing) * 3);font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height));color:var(--fg);transition-property:border-color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration));--tw-duration:.15s;transition-duration:.15s}:is(input[type=text],input[type=number],input:not([type]),select,textarea)::placeholder{color:var(--faint)}@media (hover:hover){:is(input[type=text],input[type=number],input:not([type]),select,textarea):hover{border-color:var(--line-strong)}}:is(input[type=text],input[type=number],input:not([type]),select,textarea):focus{border-color:var(--muted);--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);--tw-ring-color:var(--link-soft);--tw-outline-style:none;outline-style:none}:is(input[type=text],input[type=number],input:not([type]),select,textarea):disabled{cursor:not-allowed;background-color:var(--page);color:var(--faint)}select{cursor:pointer;padding-right:calc(var(--spacing) * 8)}textarea{height:auto;padding-block:calc(var(--spacing) * 2.5);--tw-leading:calc(var(--spacing) * 6);font-family:Geist Mono,ui-monospace,SFMono-Regular,Menlo,Consolas,PingFang SC,monospace;font-size:13px;line-height:calc(var(--spacing) * 6)}input[type=checkbox],input[type=radio]{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4);cursor:pointer;accent-color:var(--primary);flex-shrink:0}#customDNS,#customECHDomain,#customIP,#yxURL,#socksConfig,#scu,#customPath,#tp,#latencyTestInput,#fetchURLInput,#latencyTestPort,#testThreads,#randomIPCount{font-family:Geist Mono,ui-monospace,SFMono-Regular,Menlo,Consolas,PingFang SC,monospace;font-size:13px}}@layer components{.ok{color:var(--ok)}.warn{color:var(--warn)}.danger{color:var(--danger)}.cp-visually-hidden{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.btn,.release-actions button,.release-downloads a,#deleteNode{height:calc(var(--spacing) * 8);cursor:pointer;justify-content:center;align-items:center;gap:calc(var(--spacing) * 1.5);border-radius:var(--radius-md);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--card);padding-inline:calc(var(--spacing) * 3);font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height));--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium);white-space:nowrap;color:var(--fg);transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration));display:inline-flex}@media (hover:hover){:is(.btn,.release-actions button,.release-downloads a,#deleteNode):hover{background-color:var(--hover);text-decoration-line:none}}:is(.btn,.release-actions button,.release-downloads a,#deleteNode):disabled{pointer-events:none;opacity:.5}.btn-primary{border-color:var(--primary);background-color:var(--primary);color:var(--on-primary)}@media (hover:hover){.btn-primary:hover{border-color:var(--primary-hover);background-color:var(--primary-hover)}}.btn-danger,#deleteNode{color:var(--danger)}.btn-sm{height:calc(var(--spacing) * 7);padding-inline:calc(var(--spacing) * 2);font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.cp-header{border-color:var(--line);background-color:var(--card)}.cp-header-row{height:calc(var(--spacing) * 16);align-items:center;gap:calc(var(--spacing) * 3);max-width:928px;padding-inline:calc(var(--spacing) * 6);margin-inline:auto;display:flex}.cp-brand{align-items:center;gap:calc(var(--spacing) * 2);--tw-font-weight:var(--font-weight-semibold);font-size:15px;font-weight:var(--font-weight-semibold);--tw-tracking:var(--tracking-tight);letter-spacing:var(--tracking-tight);color:var(--fg);display:flex}@media (hover:hover){.cp-brand:hover{text-decoration-line:none}}.cp-mark{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6);flex-shrink:0}.cp-slash{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height));--tw-font-weight:var(--font-weight-light);font-weight:var(--font-weight-light);color:var(--line-strong)}.cp-host{text-overflow:ellipsis;white-space:nowrap;min-width:0;color:var(--body);font-family:Geist Mono,ui-monospace,SFMono-Regular,Menlo,Consolas,PingFang SC,monospace;font-size:13px;overflow:hidden}.cp-header-meta{align-items:center;gap:calc(var(--spacing) * 2);flex-shrink:0;margin-left:auto;display:flex}.cp-lang select{height:calc(var(--spacing) * 8);border-radius:var(--radius-md);width:auto;padding-block:0;padding-left:calc(var(--spacing) * 2.5);font-size:13px}.cp-theme{height:calc(var(--spacing) * 8);align-items:center;gap:calc(var(--spacing) * .5);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);padding:calc(var(--spacing) * .5);border-radius:2147483647px;display:inline-flex}.cp-theme button{cursor:pointer;width:26px;height:26px;color:var(--muted);transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration));border-radius:2147483647px;place-items:center;display:grid}@media (hover:hover){.cp-theme button:hover{color:var(--fg)}}.cp-theme button[aria-pressed=true]{background-color:var(--hover);color:var(--fg);--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);--tw-ring-color:var(--line)}.cp-tabs{z-index:30;border-bottom-style:var(--tw-border-style);border-bottom-width:1px;border-color:var(--line);background-color:var(--card);position:sticky;top:0}@supports (color:color-mix(in lab, red, red)){.cp-tabs{background-color:color-mix(in oklab, var(--card) 90%, transparent)}}.cp-tabs{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.cp-tabs-inner{height:calc(var(--spacing) * 12);align-items:stretch;gap:var(--spacing);scrollbar-width:none;max-width:928px;margin-inline:auto;padding-inline:14px;display:flex;overflow-x:auto}.cp-tabs a{border-radius:var(--radius-md);padding-inline:calc(var(--spacing) * 2.5);font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height));white-space:nowrap;color:var(--muted);transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration));align-items:center;display:flex;position:relative}@media (hover:hover){.cp-tabs a:hover{color:var(--fg);text-decoration-line:none}}.cp-tabs a:after{content:"";inset-inline:calc(var(--spacing) * 2);height:calc(var(--spacing) * .5);background-color:#0000;border-radius:2147483647px;position:absolute;bottom:-1px}.cp-tabs a.is-active{color:var(--fg)}.cp-tabs a.is-active:after{background-color:var(--fg)}.cp-shell{max-width:928px;padding-inline:calc(var(--spacing) * 6);padding-bottom:calc(var(--spacing) * 36);margin-inline:auto}.cp-main{margin-inline:auto}.header{margin-bottom:calc(var(--spacing) * 10);border-bottom-style:var(--tw-border-style);border-bottom-width:1px;border-color:var(--line);background-color:var(--card);padding-block:calc(var(--spacing) * 10);margin-inline:calc(50% - 50vw);padding-inline:calc(50vw - 50%)}.title{--tw-leading:calc(var(--spacing) * 10);font-size:32px;line-height:calc(var(--spacing) * 10);--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold);--tw-tracking:-.04em;letter-spacing:-.04em;margin:0}.subtitle{margin-top:calc(var(--spacing) * 1.5);font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height));color:var(--body);margin-bottom:0}.card{margin-bottom:calc(var(--spacing) * 8);border-radius:var(--radius-lg);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--card);padding:calc(var(--spacing) * 6)}.card-title{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height));--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold);--tw-tracking:-.02em;letter-spacing:-.02em;margin:0}.card-desc{margin-top:var(--spacing);margin-bottom:calc(var(--spacing) * 6);font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height));color:var(--body)}.card-desc:empty{margin-bottom:calc(var(--spacing) * 5)}#configCard{border-style:var(--tw-border-style);background-color:#0000;border-width:0;padding:0}#configCard>.card-title{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}#kvStatus{margin-bottom:calc(var(--spacing) * 6);border-radius:var(--radius-lg);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--card);padding-inline:calc(var(--spacing) * 4);padding-block:calc(var(--spacing) * 3);font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}#configContent form{margin:0!important}#configContent form>div{margin-bottom:calc(var(--spacing) * 6);border-radius:var(--radius-lg);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--card);padding:calc(var(--spacing) * 6);overflow:hidden}#configContent form>div>small:last-child,#configContent form>div>.cp-foot{margin-inline:calc(var(--spacing) * -6);margin-top:calc(var(--spacing) * 6);margin-bottom:calc(var(--spacing) * -6);border-top-style:var(--tw-border-style);border-top-width:1px;border-color:var(--line);background-color:var(--page);padding-inline:calc(var(--spacing) * 6);padding-block:calc(var(--spacing) * 3.5);font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height));--tw-leading:calc(var(--spacing) * 5);line-height:calc(var(--spacing) * 5);color:var(--body);display:block}#configContent form>div>.field-label:first-child{margin-bottom:var(--spacing);font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height));--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}#configContent form>div>.field-label:first-child+:is(input,select,textarea){margin-top:calc(var(--spacing) * 4)}#configContent form>div>:is(input[type=text],select){max-width:var(--container-md)}#configContent form>div>#customHomepage,#configContent form>div>#scu,#configContent form>div>#yxURL,#configContent form>div>#socksConfig{max-width:var(--container-xl)}.field-label{margin-bottom:calc(var(--spacing) * 1.5);--tw-font-weight:var(--font-weight-medium);font-size:13px;font-weight:var(--font-weight-medium);color:var(--fg);display:block}.card small{margin-top:calc(var(--spacing) * 1.5);--tw-leading:calc(var(--spacing) * 5);font-size:13px;line-height:calc(var(--spacing) * 5);color:var(--body);display:block}.hint-warn,.card small .warn{color:var(--warn)!important}.section-head{margin-top:calc(var(--spacing) * 14);margin-bottom:calc(var(--spacing) * 6);font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height));--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold);--tw-tracking:-.02em;letter-spacing:-.02em}.panel-box{margin-top:calc(var(--spacing) * 4);border-radius:var(--radius-md);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--card);padding:0;overflow:hidden}.panel-box>div{border-top-style:var(--tw-border-style);border-top-width:1px;border-color:var(--line);padding-inline:calc(var(--spacing) * 4);padding-block:calc(var(--spacing) * 3)}.panel-box>div:first-child{border-top-style:var(--tw-border-style);border-top-width:0}.panel-box>small{border-top-style:var(--tw-border-style);border-top-width:1px;border-color:var(--line);background-color:var(--page);padding-inline:calc(var(--spacing) * 4);padding-block:calc(var(--spacing) * 3);margin:0!important}.panel-box .field-label{font-size:13px}.panel-box div:has(>.field-label)+div,.panel-box>div>div+div{margin-top:calc(var(--spacing) * 4)}.check{cursor:pointer;align-items:center;gap:calc(var(--spacing) * 3);font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height));color:var(--fg);display:flex}.panel-box div[style*=flex]{align-items:flex-end!important;gap:calc(var(--spacing) * 2)!important}.panel-box>.check{padding-inline:calc(var(--spacing) * 4);padding-block:calc(var(--spacing) * 3)}.panel-box div[style*=flex] .check{border-radius:var(--radius-md);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);padding-inline:calc(var(--spacing) * 3);padding-block:calc(var(--spacing) * 1.5)}.panel-box div[style*=flex] .check:has(:checked){border-color:var(--line-strong);background-color:var(--hover)}.panel-box>div:has(#tp){background-color:var(--page)}@supports (color:color-mix(in lab, red, red)){.panel-box>div:has(#tp){background-color:color-mix(in oklab, var(--page) 60%, transparent)}}#configContent form>div.panel-box{padding:calc(var(--spacing) * 6);margin-top:0}#configContent form>div.panel-box>div{border-style:var(--tw-border-style);border-width:0;padding-block:0;padding-inline:0}#configContent form>div.panel-box>.section-head{margin-top:0;margin-bottom:var(--spacing);font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}#configContent form>div.panel-box>small:nth-child(2){border-style:var(--tw-border-style);color:var(--body);background-color:#0000;border-width:0;padding:0;margin:0!important;margin-bottom:calc(var(--spacing) * 4)!important}#configContent form>div.panel-box>div+div{margin-top:calc(var(--spacing) * 3)}.client-grid{gap:calc(var(--spacing) * 2);grid-template-columns:repeat(2,minmax(0,1fr));display:grid}@media (min-width:40rem){.client-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (min-width:48rem){.client-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}.client-btn{height:calc(var(--spacing) * 10);cursor:pointer;border-radius:var(--radius-md);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--card);padding-inline:calc(var(--spacing) * 3);--tw-font-weight:var(--font-weight-medium);font-family:Geist Mono,ui-monospace,SFMono-Regular,Menlo,Consolas,PingFang SC,monospace;font-size:13px;font-weight:var(--font-weight-medium);--tw-tracking:var(--tracking-tight);letter-spacing:var(--tracking-tight);color:var(--fg);transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}@media (hover:hover){.client-btn:hover{border-color:var(--line-strong);background-color:var(--hover)}}#clientSubscriptionUrl{margin-top:calc(var(--spacing) * 4);border-radius:var(--radius-md);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--page);padding-inline:calc(var(--spacing) * 3);padding-block:calc(var(--spacing) * 2.5);font-family:Geist Mono,ui-monospace,SFMono-Regular,Menlo,Consolas,PingFang SC,monospace;font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height));word-break:break-all;color:var(--body)}#clientSubscriptionUrl:empty{display:none}#systemStatus{border-radius:var(--radius-md);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--line);gap:1px;padding:0;display:grid;overflow:hidden}@media (min-width:40rem){#systemStatus{grid-template-columns:repeat(2,minmax(0,1fr))}}#systemStatus>div{border-style:var(--tw-border-style);background-color:var(--card);padding-inline:calc(var(--spacing) * 4);padding-block:calc(var(--spacing) * 3.5);color:var(--muted);border-width:0;margin:0;font-size:13px}#systemStatus>div>span{margin-top:var(--spacing);font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height));--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium);display:block}@media (min-width:40rem){#systemStatus>#selectionLogic{grid-column:span 2/span 2}}.cp-cpu-setting{margin-bottom:calc(var(--spacing) * 6);border-radius:var(--radius-lg);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--card);padding:calc(var(--spacing) * 6)}.cp-cpu-switch{cursor:pointer;align-items:center;gap:calc(var(--spacing) * 3);font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height));--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold);display:inline-flex}.cp-cpu-switch:has(input:disabled){cursor:not-allowed;opacity:.6}#freeCpuHint{margin-inline:calc(var(--spacing) * -6);margin-top:calc(var(--spacing) * 6);margin-bottom:calc(var(--spacing) * -6);border-top-style:var(--tw-border-style);border-top-width:1px;border-color:var(--line);background-color:var(--page);padding-inline:calc(var(--spacing) * 6);padding-block:calc(var(--spacing) * 3.5);font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}#latencyTestStatus{margin-top:calc(var(--spacing) * 3);font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height));color:var(--body)}#latencyTestResults{margin-top:calc(var(--spacing) * 4)}#latencyResultsList{border-radius:var(--radius-md);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--card);padding-inline:calc(var(--spacing) * 2);padding-block:var(--spacing);font-family:Geist Mono,ui-monospace,SFMono-Regular,Menlo,Consolas,PingFang SC,monospace;font-size:13px}#latencyResultsList>div{border-bottom-style:var(--tw-border-style)!important;border-bottom-width:1px!important;border-color:var(--line)!important}#latencyResultsList>div:last-child{border-bottom-style:var(--tw-border-style)!important;border-bottom-width:0!important}#cityFilterContainer{margin-bottom:calc(var(--spacing) * 3);border-radius:var(--radius-md);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--page);padding:calc(var(--spacing) * 3)}#cityCheckboxesContainer label{border-color:var(--line)!important;background-color:var(--card)!important;color:var(--fg)!important}#currentConfig,#pathTypeInfo{margin-top:calc(var(--spacing) * 4);border-radius:var(--radius-lg);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--card);padding-inline:calc(var(--spacing) * 5);padding-block:calc(var(--spacing) * 4);font-family:Geist Mono,ui-monospace,SFMono-Regular,Menlo,Consolas,PingFang SC,monospace;font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height));--tw-leading:calc(var(--spacing) * 6);line-height:calc(var(--spacing) * 6);overflow-wrap:break-word;color:var(--body)}#pathTypeInfo>div:first-child{margin-bottom:calc(var(--spacing) * 1.5);font-family:Geist,-apple-system,BlinkMacSystemFont,PingFang SC,Hiragino Sans GB,Microsoft YaHei UI,Microsoft YaHei,Vazirmatn,Tahoma,sans-serif;font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height));--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold);color:var(--fg)}#statusMessage{margin-top:calc(var(--spacing) * 4);border-radius:var(--radius-md);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--card);padding-inline:calc(var(--spacing) * 3);padding-block:calc(var(--spacing) * 2);font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}#secLinks{margin-top:calc(var(--spacing) * 16);border-style:var(--tw-border-style);border-width:0;border-top-style:var(--tw-border-style);border-top-width:1px;border-color:var(--line);padding-inline:0;padding-top:calc(var(--spacing) * 8);background-color:#0000;border-radius:0;padding-bottom:0}#secLinks .card-title{--tw-font-weight:var(--font-weight-medium);font-family:Geist Mono,ui-monospace,SFMono-Regular,Menlo,Consolas,PingFang SC,monospace;font-size:11px;font-weight:var(--font-weight-medium);--tw-tracking:.08em;letter-spacing:.08em;color:var(--muted);text-transform:uppercase}#secLinks>div{margin-top:calc(var(--spacing) * 3);column-gap:calc(var(--spacing) * 6);row-gap:calc(var(--spacing) * 2);font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height));flex-wrap:wrap;display:flex}#secLinks a{color:var(--body)}@media (hover:hover){#secLinks a:hover{color:var(--fg)}}#coreVersionStatus{margin-bottom:calc(var(--spacing) * 8);border-radius:var(--radius-lg);border-style:var(--tw-border-style);border-width:1px;border-color:var(--warn)}@supports (color:color-mix(in lab, red, red)){#coreVersionStatus{border-color:color-mix(in oklab, var(--warn) 40%, transparent)}}#coreVersionStatus{background-color:var(--warn)}@supports (color:color-mix(in lab, red, red)){#coreVersionStatus{background-color:color-mix(in oklab, var(--warn) 5%, transparent)}}#coreVersionStatus{padding-inline:calc(var(--spacing) * 5);padding-block:calc(var(--spacing) * 4);font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}#coreVersionStatus strong{--tw-font-weight:var(--font-weight-semibold);font-size:15px;font-weight:var(--font-weight-semibold);display:block}#coreVersionStatus>div{font-family:Geist Mono,ui-monospace,SFMono-Regular,Menlo,Consolas,PingFang SC,monospace;font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height));color:var(--muted)}#coreVersionStatus p{margin-block:calc(var(--spacing) * 1.5);color:var(--body)}#coreVersionStatus summary{margin-top:calc(var(--spacing) * 1.5);cursor:pointer;color:var(--fg)}#coreVersionStatus ul{margin-block:calc(var(--spacing) * 2);padding-left:calc(var(--spacing) * 5);color:var(--body);list-style-type:disc}.release-downloads,.release-actions{margin-top:calc(var(--spacing) * 3);gap:calc(var(--spacing) * 2);flex-wrap:wrap;display:flex}.cp-action-bar{inset-inline:0;bottom:calc(var(--spacing) * 5);z-index:40;justify-content:flex-end;align-items:center;gap:calc(var(--spacing) * 2);border-radius:var(--radius-xl);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--card);width:min(880px,100vw - 2.5rem);margin-inline:auto;display:flex;position:fixed}@supports (color:color-mix(in lab, red, red)){.cp-action-bar{background-color:color-mix(in oklab, var(--card) 95%, transparent)}}.cp-action-bar{padding-inline:calc(var(--spacing) * 4);padding-block:calc(var(--spacing) * 3);--tw-shadow:0 8px 30px var(--tw-shadow-color,#00000014);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.dark .cp-action-bar{--tw-shadow:0 8px 30px var(--tw-shadow-color,#0009);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.cp-action-bar:before{content:"\u6240\u6709\u4FEE\u6539\u4FDD\u5B58\u540E\u751F\u6548";font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height));color:var(--muted);margin-right:auto}.cp-action-bar.cp-dirty:before{content:"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539";--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium);color:var(--fg)}html[dir=rtl] .cp-action-bar:before,html[dir=rtl] .cp-action-bar.cp-dirty:before{content:""}.cp-action-btn,.cp-fab-save{height:calc(var(--spacing) * 8);cursor:pointer;align-items:center;gap:calc(var(--spacing) * 1.5);border-radius:var(--radius-md);border-style:var(--tw-border-style);border-width:1px;border-color:var(--line);background-color:var(--card);padding-inline:calc(var(--spacing) * 3);font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height));--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium);color:var(--fg);display:inline-flex;position:relative}@media (hover:hover){:is(.cp-action-btn,.cp-fab-save):hover{background-color:var(--hover)}}.cp-action-btn>span[aria-hidden]{display:none}.cp-action-btn-danger{color:var(--danger)}.cp-fab-save{border-color:var(--primary);background-color:var(--primary);color:var(--on-primary);order:9999}@media (hover:hover){.cp-fab-save:hover{border-color:var(--primary-hover);background-color:var(--primary-hover)}}.cp-fab-icon{display:none}.cp-fab-dot{width:calc(var(--spacing) * 1.5);height:calc(var(--spacing) * 1.5);background-color:var(--link);border-radius:2147483647px;display:none}.cp-dirty .cp-fab-dot{display:inline-block}.cp-action-btn-saving{pointer-events:none;opacity:.6}.cp-action-status{pointer-events:none;bottom:calc(var(--spacing) * 24);z-index:40;--tw-translate-x:calc(calc(1 / 2 * 100%) * -1);--tw-translate-y:var(--spacing);translate:var(--tw-translate-x) var(--tw-translate-y);border-radius:var(--radius-md);background-color:var(--toast);padding-inline:calc(var(--spacing) * 3);padding-block:calc(var(--spacing) * 1.5);color:var(--on-toast);opacity:0;transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration));font-size:13px;position:fixed;left:50%}.cp-action-status.cp-show{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y);opacity:1}.cp-action-status.cp-err{background-color:var(--danger);color:var(--color-white)}.cp-toast-stack{right:calc(var(--spacing) * 5);bottom:calc(var(--spacing) * 24);z-index:50;gap:calc(var(--spacing) * 2);flex-direction:column;width:min(22rem,100vw - 2rem);display:flex;position:fixed}.cp-toast{--tw-translate-y:var(--spacing);translate:var(--tw-translate-x) var(--tw-translate-y);align-items:flex-start;gap:calc(var(--spacing) * 3);border-radius:var(--radius-lg);background-color:var(--toast);padding:calc(var(--spacing) * 3.5);color:var(--on-toast);opacity:0;--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration));display:flex}.cp-toast.cp-show{--tw-translate-y:0px;translate:var(--tw-translate-x) var(--tw-translate-y);opacity:1}.cp-toast.cp-hide{--tw-translate-y:var(--spacing);translate:var(--tw-translate-x) var(--tw-translate-y);opacity:0}.cp-toast-icon{margin-top:calc(var(--spacing) * .5);width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4);background-color:var(--link);--tw-font-weight:var(--font-weight-bold);font-size:10px;font-weight:var(--font-weight-bold);color:var(--color-white);border-radius:2147483647px;flex-shrink:0;place-items:center;display:grid}.cp-toast-success .cp-toast-icon{background-color:var(--ok)}.cp-toast-warn .cp-toast-icon{background-color:var(--warn)}.cp-toast-error .cp-toast-icon{background-color:var(--danger)}.cp-toast-body{flex:1;min-width:0}.cp-toast-title{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height));--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.cp-toast-msg{overflow-wrap:break-word;opacity:.75;font-size:13px}.cp-toast-close{cursor:pointer;padding-inline:var(--spacing);font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height));opacity:.6;border-radius:.25rem}@media (hover:hover){.cp-toast-close:hover{opacity:1}}.landing{background-color:var(--card);min-height:100svh}.landing .cp-header{border-bottom-style:var(--tw-border-style);border-bottom-width:1px;border-color:var(--line)}.landing main{width:100%;max-width:400px;padding-inline:calc(var(--spacing) * 6);padding-top:14vh;padding-bottom:calc(var(--spacing) * 16);margin-inline:auto}.landing .header{margin:0;margin-bottom:calc(var(--spacing) * 8);border-style:var(--tw-border-style);text-align:center;background-color:#0000;border-width:0;padding:0}.landing .title{font-size:32px}.landing .subtitle{color:var(--body)}.landing .card{border-style:var(--tw-border-style);background-color:#0000;border-width:0;margin:0;padding:0}.landing .brand{display:none}.landing form{flex-direction:column;display:flex}.landing label{margin-bottom:calc(var(--spacing) * 1.5);--tw-font-weight:var(--font-weight-medium);font-size:13px;font-weight:var(--font-weight-medium)}.landing input:not([type=checkbox]){margin-bottom:calc(var(--spacing) * 4);height:calc(var(--spacing) * 12);font-family:Geist Mono,ui-monospace,SFMono-Regular,Menlo,Consolas,PingFang SC,monospace;font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.landing .remember{margin-bottom:calc(var(--spacing) * 5);cursor:pointer;align-items:center;gap:calc(var(--spacing) * 2);--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal);color:var(--body);display:inline-flex}.landing .history-row{margin-bottom:calc(var(--spacing) * 3);gap:calc(var(--spacing) * 2);display:flex}.landing .history-row select{height:calc(var(--spacing) * 10);flex:1;min-width:0}.landing #deleteNode{height:calc(var(--spacing) * 10)}.landing button[type=submit]{height:calc(var(--spacing) * 12);cursor:pointer;border-radius:var(--radius-md);border-style:var(--tw-border-style);background-color:var(--primary);--tw-font-weight:var(--font-weight-medium);font-size:15px;font-weight:var(--font-weight-medium);color:var(--on-primary);transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration));border-width:0}@media (hover:hover){.landing button[type=submit]:hover{background-color:var(--primary-hover)}}.landing small{margin-top:calc(var(--spacing) * 4);text-align:center;color:var(--muted);font-size:13px;display:block}.landing #historyStatus{margin-top:0;margin-bottom:calc(var(--spacing) * 3);text-align:left}#panelVersion{margin-top:calc(var(--spacing) * 10);text-align:center;font-family:Geist Mono,ui-monospace,SFMono-Regular,Menlo,Consolas,PingFang SC,monospace;font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height));color:var(--faint);display:block}.landing main>p{color:var(--body)}@media (max-width:640px){.cp-header-row,.cp-shell{padding-inline:calc(var(--spacing) * 4)}.cp-header-row{height:calc(var(--spacing) * 14)}.cp-host,.cp-slash{display:none}.card,#configContent form>div,.cp-cpu-setting{padding:calc(var(--spacing) * 4)}#configContent form>div>small:last-child,#freeCpuHint{margin-inline:calc(var(--spacing) * -4);margin-top:calc(var(--spacing) * 4);margin-bottom:calc(var(--spacing) * -4);padding-inline:calc(var(--spacing) * 4)}.header{padding-block:calc(var(--spacing) * 7)}.title{font-size:26px}.cp-action-bar{bottom:calc(var(--spacing) * 3);width:calc(100vw - 1.5rem);padding-inline:calc(var(--spacing) * 3)}.cp-action-bar:before{display:none}.cp-fab-save{flex:1;justify-content:center}}@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,:before,:after{transition:none!important;animation:none!important}}}@layer utilities{.visible{visibility:visible}.absolute{position:absolute}.fixed{position:fixed}.static{position:static}.mt-4{margin-top:calc(var(--spacing) * 4)}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-block{display:inline-block}.resize{resize:both}.flex-wrap{flex-wrap:wrap}.gap-4{gap:calc(var(--spacing) * 4)}.border{border-style:var(--tw-border-style);border-width:1px}.break-all{word-break:break-all}.blur{--tw-blur:blur(8px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}@media (min-width:40rem){.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}}}@font-face{font-family:Geist;src:url(/fonts/geist.woff2)format("woff2");font-weight:100 900;font-display:swap}@font-face{font-family:Geist Mono;src:url(/fonts/geist-mono.woff2)format("woff2");font-weight:100 900;font-display:swap}:root{--page:#fafafa;--card:#fff;--fg:#171717;--body:#4d4d4d;--muted:#666;--faint:#8f8f8f;--line:#ebebeb;--line-strong:#c9c9c9;--hover:#f2f2f2;--link:#0070f3;--link-soft:#0070f329;--primary:#171717;--primary-hover:#383838;--on-primary:#fff;--ok:#297a3a;--warn:#a35200;--danger:#e5000f;--toast:#171717;--on-toast:#ededed}.dark{--page:#000;--card:#0a0a0a;--fg:#ededed;--body:#a1a1a1;--muted:#8f8f8f;--faint:#707070;--line:#242424;--line-strong:#3d3d3d;--hover:#1a1a1a;--link:#52a8ff;--link-soft:#52a8ff38;--primary:#ededed;--primary-hover:#ccc;--on-primary:#0a0a0a;--ok:#62c073;--warn:#f5a623;--danger:#ff6166;--toast:#ededed;--on-toast:#0a0a0a}:root,.dark{--surface:var(--card);--surface-2:var(--page);--field:var(--card);--line-strong-old:var(--line-strong);--text:var(--fg);--text-2:var(--body);--accent:var(--link)}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-leading{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-duration{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}';

// src/index.html
var index_default = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer">
<title>CFnew \u72EC\u7ACB\u9762\u677F</title>
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%20width%3D%2264%22%20height%3D%2264%22%3E%3Crect%20x%3D%22.75%22%20y%3D%22.75%22%20width%3D%2262.5%22%20height%3D%2262.5%22%20rx%3D%2214.5%22%20fill%3D%22%231d1d1f%22%20stroke%3D%22%233a3a3c%22%20stroke-width%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M15%2022l11%2010-11%2010%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M33%2016.5v31%22%20stroke%3D%22%232997ff%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M40%2022l11%2010-11%2010%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E">
<script>
(()=>{const k='cfnew-theme',m=matchMedia('(prefers-color-scheme: dark)');const r=()=>{try{return localStorage.getItem(k)||'system'}catch{return'system'}};const a=()=>{const t=r();document.documentElement.classList.toggle('dark',t==='dark'||(t==='system'&&m.matches));document.querySelectorAll('[data-theme-set]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeSet===t)))};a();m.addEventListener('change',a);document.addEventListener('click',e=>{const b=e.target.closest('[data-theme-set]');if(!b)return;try{b.dataset.themeSet==='system'?localStorage.removeItem(k):localStorage.setItem(k,b.dataset.themeSet)}catch{}a()});document.addEventListener('DOMContentLoaded',a)})();
</script>
</head>
<body class="landing">
<header class="cp-header">
  <div class="cp-header-row">
    <span class="cp-brand"><svg class="cp-mark" viewBox="0 0 64 64" width="24" height="24" aria-hidden="true"><rect x=".75" y=".75" width="62.5" height="62.5" rx="14.5" fill="#1d1d1f" stroke="#3a3a3c" stroke-width="1.5"/><path d="M15 22l11 10-11 10" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M33 16.5v31" stroke="#2997ff" stroke-width="6" stroke-linecap="round"/><path d="M40 22l11 10-11 10" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>CFnew</span></span>
    <div class="cp-header-meta">
      <a href="https://github.com/byJoey/cfnew" target="_blank" rel="noopener noreferrer" class="btn">GitHub</a>
      <div class="cp-theme" role="group" aria-label="\u5916\u89C2"><button type="button" data-theme-set="system" aria-label="\u8DDF\u968F\u7CFB\u7EDF"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1.5" y="2.5" width="13" height="9" rx="1.5"/><path d="M5.5 14h5M8 11.5V14"/></svg></button><button type="button" data-theme-set="light" aria-label="\u6D45\u8272"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><circle cx="8" cy="8" r="3"/><path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1 1M12 12l1 1M3 13l1-1M12 4l1-1"/></svg></button><button type="button" data-theme-set="dark" aria-label="\u6DF1\u8272"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7z"/></svg></button></div>
    </div>
  </div>
</header>
<main>
  <div class="header">
    <h1 class="title">\u8FDE\u63A5\u4F60\u7684 Worker</h1>
    <p class="subtitle">\u586B\u5199\u57DF\u540D\u548C UUID \u6216\u81EA\u5B9A\u4E49\u8DEF\u5F84</p>
  </div>
  <div class="card">
  
  <form action="/panel" method="get">
    <label for="host">Worker \u57DF\u540D</label>
    <input type="text" id="host" name="host" placeholder="worker.example.com" required autocomplete="off" spellcheck="false">
    <label for="uuid">UUID \u6216\u81EA\u5B9A\u4E49\u8DEF\u5F84</label>
    <input type="text" id="uuid" name="uuid" placeholder="\u586B\u5199 UUID\uFF0C\u6216 d \u8BBE\u7F6E\u7684\u8DEF\u5F84" required autocomplete="off" spellcheck="false">
    <label class="remember"><input id="remember" type="checkbox">\u5728\u8FD9\u53F0\u8BBE\u5907\u8BB0\u4F4F\u8282\u70B9</label>
    <div id="historyControls" class="history-row" hidden>
      <select id="history" aria-label="\u5DF2\u4FDD\u5B58\u7684\u8282\u70B9"></select>
      <button type="button" id="deleteNode" disabled>\u5220\u9664\u6240\u9009</button>
    </div>
    <small id="historyStatus" role="status" hidden></small>
    <button type="submit">\u6253\u5F00\u63A7\u5236\u53F0</button>
    <small>\u4EE3\u7406\u6D41\u91CF\u76F4\u63A5\u8FDE\u63A5 Worker\u3002\u8BA2\u9605\u4ECE\u672C\u670D\u52A1\u66F4\u65B0\u3002</small>
  </form>
  </div>
  <small id="panelVersion">\u9762\u677F\u7248\u672C __CFNEW_PANEL_VERSION__</small>
</main>
<script>
const historyInput=document.getElementById('history');
const historyControls=document.getElementById('historyControls');
const deleteNode=document.getElementById('deleteNode');
const historyStatus=document.getElementById('historyStatus');
let nodes=[];
try{
  const saved=JSON.parse(localStorage.getItem('cfnew-panel-nodes')||'[]');
  if(Array.isArray(saved))nodes=saved.filter(node=>node&&typeof node.host==='string'&&typeof node.uuid==='string');
}catch{}
function renderHistory(){
  historyInput.replaceChildren(new Option('\u9009\u62E9\u5DF2\u4FDD\u5B58\u7684\u8282\u70B9',''));
  nodes.forEach((node,index)=>historyInput.add(new Option(node.host,String(index))));
  historyControls.hidden=nodes.length===0;
  deleteNode.disabled=true;
}
renderHistory();
historyInput.addEventListener('change',()=>{
  deleteNode.disabled=historyInput.value==='';
  if(deleteNode.disabled)return;
  const node=nodes[Number(historyInput.value)];
  document.getElementById('host').value=node.host;
  document.getElementById('uuid').value=node.uuid;
  historyStatus.hidden=true;
});
deleteNode.addEventListener('click',()=>{
  if(historyInput.value==='')return;
  const index=Number(historyInput.value),node=nodes[index];
  const remaining=nodes.filter((_,position)=>position!==index);
  try{
    if(remaining.length)localStorage.setItem('cfnew-panel-nodes',JSON.stringify(remaining));
    else localStorage.removeItem('cfnew-panel-nodes');
  }catch{
    historyStatus.textContent='\u5220\u9664\u5931\u8D25\uFF0C\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u4FDD\u5B58\u672C\u5730\u8BB0\u5F55\u3002';historyStatus.hidden=false;return;
  }
  nodes=remaining;
  if(document.getElementById('host').value===node.host&&document.getElementById('uuid').value===node.uuid){
    document.getElementById('host').value='';document.getElementById('uuid').value='';
  }
  document.getElementById('remember').checked=false;
  renderHistory();
  historyStatus.textContent='\u5DF2\u5220\u9664\u8FD9\u53F0\u8BBE\u5907\u4E0A\u7684\u8BB0\u5F55\uFF0CWorker \u914D\u7F6E\u4E0D\u53D7\u5F71\u54CD\u3002';historyStatus.hidden=false;
});
document.querySelector('form').addEventListener('submit',()=>{if(!document.getElementById('remember').checked)return;const node={host:document.getElementById('host').value.trim(),uuid:document.getElementById('uuid').value.trim()};try{localStorage.setItem('cfnew-panel-nodes',JSON.stringify([node,...nodes.filter(item=>item.host!==node.host)].slice(0,20)))}catch{}});
</script>
</body>
</html>
`;

// src/bridge.txt
var bridge_default = `// \u539F\u754C\u9762\u7684\u8BA2\u9605\u548C\u914D\u7F6E\u5165\u53E3\u8FDE\u63A5\u5230\u5404\u81EA\u7684\u670D\u52A1\u5668\u3002
// \u767B\u5F55\u540E\u7528\u771F\u5B9E UUID \u4FDD\u6301\u8FDE\u63A5\uFF0C\u4FEE\u6539\u81EA\u5B9A\u4E49\u5165\u53E3\u4E0D\u4F1A\u4F7F\u91CD\u8F7D\u5931\u6548\u3002
const panelLocation = new URL(location.href);
const access = (panelLocation.searchParams.get('uuid') || '').trim();
try {
  const nodes = JSON.parse(localStorage.getItem('cfnew-panel-nodes') || '[]');
  if (Array.isArray(nodes)) {
    for (const node of nodes) {
      const origin = new URL(/^https?:\\/\\//i.test(node.host) ? node.host : 'https://' + node.host).origin;
      if (origin === window.CFNEW.host && node.uuid === access) node.uuid = window.CFNEW.uuid;
    }
    localStorage.setItem('cfnew-panel-nodes', JSON.stringify(nodes));
  }
} catch {}
if (window.CFNEW.panelPath) history.replaceState(null, '', window.CFNEW.panelPath);
else {
  panelLocation.searchParams.set('uuid', window.CFNEW.uuid);
  history.replaceState(null, '', panelLocation);
}
document.addEventListener('DOMContentLoaded', () => {
  const release = window.CFNEW.release;
  const ignoredUpdateKey = 'cfnew-panel-ignored-update';
  let ignoredVersion = '';
  try { ignoredVersion = localStorage.getItem(ignoredUpdateKey) || ''; } catch {}
  if (release.needsUpdate && ignoredVersion !== release.panelVersion) {
    const notice = document.createElement('section');
    notice.id = 'coreVersionStatus';
    notice.dataset.updateRequired = String(release.needsUpdate);
    notice.setAttribute('role', 'status');
    const title = document.createElement('strong');
    title.textContent = '\u5185\u6838\u9700\u8981\u66F4\u65B0';
    const versions = document.createElement('div');
    versions.textContent = '\u9762\u677F\u7248\u672C ' + release.panelVersion + ' \xB7 \u5185\u6838\u7248\u672C ' + (release.coreVersion || '\u672A\u6807\u7248\u672C\uFF08\u65E7\u5185\u6838\uFF09');
    notice.append(title, versions);
    if (release.needsUpdate) {
      const hint = document.createElement('p');
      hint.textContent = '\u5F53\u524D\u5185\u6838\u4E0E\u9762\u677F\u7248\u672C\u4E0D\u4E00\u81F4\u3002\u8BF7\u4E0A\u4F20\u914D\u5957\u5185\u6838\uFF0C\u4FDD\u7559\u539F\u6765\u7684 u \u548C C/c \u7ED1\u5B9A\uFF0C\u7136\u540E\u5237\u65B0\u6B64\u9875\u3002';
      notice.append(hint);
    }
    const details = document.createElement('details');
    details.open = release.needsUpdate;
    const summary = document.createElement('summary');
    summary.textContent = '\u672C\u6B21\u66F4\u65B0\u4E86\u4EC0\u4E48';
    const changes = document.createElement('ul');

    for (const text of release.changes) {
      const item = document.createElement('li'); item.textContent = text; changes.append(item);
    }
    const downloads = document.createElement('div');
    downloads.className = 'release-downloads';
    for (const [label, url] of [['\u4E0B\u8F7D pages.zip', release.zipUrl], ['\u4E0B\u8F7D _worker.js', release.workerUrl]]) {
      const link = document.createElement('a');
      link.textContent = label; link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      downloads.append(link);
    }
    details.append(summary, changes, downloads);
    const actions = document.createElement('div');
    actions.className = 'release-actions';
    const dismiss = document.createElement('button');
    dismiss.type = 'button';
    dismiss.id = 'dismissCoreUpdate';
    dismiss.textContent = '\u77E5\u9053\u4E86';
    dismiss.addEventListener('click', () => notice.remove());
    const ignore = document.createElement('button');
    ignore.type = 'button';
    ignore.id = 'ignoreCoreUpdate';
    ignore.textContent = '\u672C\u6B21\u66F4\u65B0\u4E0D\u518D\u63D0\u9192';
    const storageError = document.createElement('p');
    storageError.hidden = true;
    storageError.setAttribute('role', 'status');
    ignore.addEventListener('click', () => {
      try {
        localStorage.setItem(ignoredUpdateKey, release.panelVersion);
        notice.remove();
      } catch {
        storageError.textContent = '\u6D4F\u89C8\u5668\u672A\u80FD\u4FDD\u5B58\uFF0C\u8BF7\u7528\u201C\u77E5\u9053\u4E86\u201D\u5173\u95ED\u63D0\u793A\u3002';
        storageError.hidden = false;
      }
    });
    actions.append(dismiss, ignore);
    notice.append(details, actions, storageError);
    (document.querySelector('.cp-main') || document.body).prepend(notice);
  }
  const links = document.querySelectorAll('[onclick]');
  for (const link of links) {
    const action = link.getAttribute('onclick');
    if (action.includes('window.location.href') && action.includes('/sub')) {
      link.removeAttribute('onclick');
      link.addEventListener('click', () => navigator.clipboard.writeText(window.CFNEW.subUrl));
    }
  }
});
// \u5916\u89C2\uFF1A\u8DDF\u968F\u7CFB\u7EDF\u3001\u6D45\u8272\u3001\u6DF1\u8272\u4E09\u9009\u4E00\uFF0C\u5B58\u5728 localStorage\uFF1B\u5728 head \u91CC\u6267\u884C\uFF0C\u907F\u514D\u95EA\u767D
const themeKey = 'cfnew-theme';
const themeMedia = matchMedia('(prefers-color-scheme: dark)');
const readTheme = () => { try { return localStorage.getItem(themeKey) || 'system'; } catch { return 'system'; } };
const applyTheme = () => {
  const mode = readTheme();
  document.documentElement.classList.toggle('dark', mode === 'dark' || (mode === 'system' && themeMedia.matches));
  document.querySelectorAll('[data-theme-set]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeSet === mode)));
};
applyTheme();
themeMedia.addEventListener('change', applyTheme);
// \u9876\u680F\u663E\u793A\u5F53\u524D Worker \u4E3B\u673A\uFF0C\u76EE\u5F55\u8DDF\u968F\u6EDA\u52A8\u9AD8\u4EAE
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-theme-set]').forEach(button => button.addEventListener('click', () => {
    try { button.dataset.themeSet === 'system' ? localStorage.removeItem(themeKey) : localStorage.setItem(themeKey, button.dataset.themeSet); } catch {}
    applyTheme();
  }));
  applyTheme();
  const hostLabel = document.getElementById('cpWorkerHost');
  if (hostLabel) { try { hostLabel.textContent = new URL(window.CFNEW.host).host; } catch {} }
  const links = [...document.querySelectorAll('.cp-nav a[href^="#"]')];
  const targets = links.map(link => document.getElementById(link.getAttribute('href').slice(1))).filter(Boolean);
  if (!targets.length || !('IntersectionObserver' in window)) return;
  const mark = id => links.forEach(link => link.classList.toggle('is-active', link.getAttribute('href') === '#' + id));
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (visible[0]) mark(visible[0].target.id);
  }, { rootMargin: '-80px 0px -65% 0px' });
  targets.forEach(target => observer.observe(target));
});
`;

// src/geist.woff2
var geist_default = __toBinary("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");

// src/geist-mono.woff2
var geist_mono_default = __toBinary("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");

// src/singbox-rules.NOTICE.md
var singbox_rules_NOTICE_default = "# \u5185\u7F6E\u5206\u6D41\u89C4\u5219\n\n\u8FD9\u4EFD\u89C4\u5219\u5FEB\u7167\u6765\u81EA [MetaCubeX/meta-rules-dat](https://github.com/MetaCubeX/meta-rules-dat/tree/b0c55a3870624b237c85c8e9ea6656493f8d44b6)\uFF0C\u4F7F\u7528 GPL-3.0\u3002\u5B8C\u6574\u8BB8\u53EF\u8BC1\u89C1\u540C\u76EE\u5F55 singbox-rules.LICENSE\u3002\n\n\u5FEB\u7167\u65E5\u671F\uFF1A2026-10-14\u3002\u4FDD\u7559\u539F\u6709 23 \u7C7B\u5206\u6D41\u6570\u636E\uFF0C\u8BA2\u9605\u5185\u4EE5\u53EF\u8BFB\u7684 inline \u89C4\u5219\u63D0\u4F9B\u3002\u89C4\u5219\u6570\u636E\u4E0E\u9762\u677F\u7A0B\u5E8F\u5206\u5F00\u7EF4\u62A4\uFF1B\u8282\u70B9\u51ED\u636E\u4E0D\u8FDB\u5165\u5FEB\u7167\u3002\n\n\u66F4\u65B0\u65F6\u5148\u5728\u6D4B\u8BD5\u673A\u8FD0\u884C tools/update-singbox-rules.py\uFF0C\u4F20\u5165\u65B0\u7684\u5B8C\u6574\u63D0\u4EA4\u53F7\u4E0E sing-box \u6267\u884C\u8DEF\u5F84\uFF1B\u9A8C\u8BC1\u5BA2\u6237\u7AEF\u542F\u52A8\u548C\u5206\u6D41\u540E\uFF0C\u518D\u90E8\u7F72\u5FEB\u7167\u5E76\u91CD\u542F\u9762\u677F\u3002\u4E0D\u8981\u76F4\u63A5\u4F9D\u8D56\u53EF\u53D8\u5206\u652F\u6216\u542F\u52A8\u65F6\u4E0B\u8F7D\u7684\u7B2C\u4E09\u65B9\u5730\u5740\u3002\n";

// src/singbox-rules.LICENSE
var singbox_rules_default = `                    GNU GENERAL PUBLIC LICENSE
                       Version 3, 29 June 2007

 Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/>
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The GNU General Public License is a free, copyleft license for
software and other kinds of works.

  The licenses for most software and other practical works are designed
to take away your freedom to share and change the works.  By contrast,
the GNU General Public License is intended to guarantee your freedom to
share and change all versions of a program--to make sure it remains free
software for all its users.  We, the Free Software Foundation, use the
GNU General Public License for most of our software; it applies also to
any other work released this way by its authors.  You can apply it to
your programs, too.

  When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
them if you wish), that you receive source code or can get it if you
want it, that you can change the software or use pieces of it in new
free programs, and that you know you can do these things.

  To protect your rights, we need to prevent others from denying you
these rights or asking you to surrender the rights.  Therefore, you have
certain responsibilities if you distribute copies of the software, or if
you modify it: responsibilities to respect the freedom of others.

  For example, if you distribute copies of such a program, whether
gratis or for a fee, you must pass on to the recipients the same
freedoms that you received.  You must make sure that they, too, receive
or can get the source code.  And you must show them these terms so they
know their rights.

  Developers that use the GNU GPL protect your rights with two steps:
(1) assert copyright on the software, and (2) offer you this License
giving you legal permission to copy, distribute and/or modify it.

  For the developers' and authors' protection, the GPL clearly explains
that there is no warranty for this free software.  For both users' and
authors' sake, the GPL requires that modified versions be marked as
changed, so that their problems will not be attributed erroneously to
authors of previous versions.

  Some devices are designed to deny users access to install or run
modified versions of the software inside them, although the manufacturer
can do so.  This is fundamentally incompatible with the aim of
protecting users' freedom to change the software.  The systematic
pattern of such abuse occurs in the area of products for individuals to
use, which is precisely where it is most unacceptable.  Therefore, we
have designed this version of the GPL to prohibit the practice for those
products.  If such problems arise substantially in other domains, we
stand ready to extend this provision to those domains in future versions
of the GPL, as needed to protect the freedom of users.

  Finally, every program is threatened constantly by software patents.
States should not allow patents to restrict development and use of
software on general-purpose computers, but in those that do, we wish to
avoid the special danger that patents applied to a free program could
make it effectively proprietary.  To prevent this, the GPL assures that
patents cannot be used to render the program non-free.

  The precise terms and conditions for copying, distribution and
modification follow.

                       TERMS AND CONDITIONS

  0. Definitions.

  "This License" refers to version 3 of the GNU General Public License.

  "Copyright" also means copyright-like laws that apply to other kinds of
works, such as semiconductor masks.

  "The Program" refers to any copyrightable work licensed under this
License.  Each licensee is addressed as "you".  "Licensees" and
"recipients" may be individuals or organizations.

  To "modify" a work means to copy from or adapt all or part of the work
in a fashion requiring copyright permission, other than the making of an
exact copy.  The resulting work is called a "modified version" of the
earlier work or a work "based on" the earlier work.

  A "covered work" means either the unmodified Program or a work based
on the Program.

  To "propagate" a work means to do anything with it that, without
permission, would make you directly or secondarily liable for
infringement under applicable copyright law, except executing it on a
computer or modifying a private copy.  Propagation includes copying,
distribution (with or without modification), making available to the
public, and in some countries other activities as well.

  To "convey" a work means any kind of propagation that enables other
parties to make or receive copies.  Mere interaction with a user through
a computer network, with no transfer of a copy, is not conveying.

  An interactive user interface displays "Appropriate Legal Notices"
to the extent that it includes a convenient and prominently visible
feature that (1) displays an appropriate copyright notice, and (2)
tells the user that there is no warranty for the work (except to the
extent that warranties are provided), that licensees may convey the
work under this License, and how to view a copy of this License.  If
the interface presents a list of user commands or options, such as a
menu, a prominent item in the list meets this criterion.

  1. Source Code.

  The "source code" for a work means the preferred form of the work
for making modifications to it.  "Object code" means any non-source
form of a work.

  A "Standard Interface" means an interface that either is an official
standard defined by a recognized standards body, or, in the case of
interfaces specified for a particular programming language, one that
is widely used among developers working in that language.

  The "System Libraries" of an executable work include anything, other
than the work as a whole, that (a) is included in the normal form of
packaging a Major Component, but which is not part of that Major
Component, and (b) serves only to enable use of the work with that
Major Component, or to implement a Standard Interface for which an
implementation is available to the public in source code form.  A
"Major Component", in this context, means a major essential component
(kernel, window system, and so on) of the specific operating system
(if any) on which the executable work runs, or a compiler used to
produce the work, or an object code interpreter used to run it.

  The "Corresponding Source" for a work in object code form means all
the source code needed to generate, install, and (for an executable
work) run the object code and to modify the work, including scripts to
control those activities.  However, it does not include the work's
System Libraries, or general-purpose tools or generally available free
programs which are used unmodified in performing those activities but
which are not part of the work.  For example, Corresponding Source
includes interface definition files associated with source files for
the work, and the source code for shared libraries and dynamically
linked subprograms that the work is specifically designed to require,
such as by intimate data communication or control flow between those
subprograms and other parts of the work.

  The Corresponding Source need not include anything that users
can regenerate automatically from other parts of the Corresponding
Source.

  The Corresponding Source for a work in source code form is that
same work.

  2. Basic Permissions.

  All rights granted under this License are granted for the term of
copyright on the Program, and are irrevocable provided the stated
conditions are met.  This License explicitly affirms your unlimited
permission to run the unmodified Program.  The output from running a
covered work is covered by this License only if the output, given its
content, constitutes a covered work.  This License acknowledges your
rights of fair use or other equivalent, as provided by copyright law.

  You may make, run and propagate covered works that you do not
convey, without conditions so long as your license otherwise remains
in force.  You may convey covered works to others for the sole purpose
of having them make modifications exclusively for you, or provide you
with facilities for running those works, provided that you comply with
the terms of this License in conveying all material for which you do
not control copyright.  Those thus making or running the covered works
for you must do so exclusively on your behalf, under your direction
and control, on terms that prohibit them from making any copies of
your copyrighted material outside their relationship with you.

  Conveying under any other circumstances is permitted solely under
the conditions stated below.  Sublicensing is not allowed; section 10
makes it unnecessary.

  3. Protecting Users' Legal Rights From Anti-Circumvention Law.

  No covered work shall be deemed part of an effective technological
measure under any applicable law fulfilling obligations under article
11 of the WIPO copyright treaty adopted on 20 December 1996, or
similar laws prohibiting or restricting circumvention of such
measures.

  When you convey a covered work, you waive any legal power to forbid
circumvention of technological measures to the extent such circumvention
is effected by exercising rights under this License with respect to
the covered work, and you disclaim any intention to limit operation or
modification of the work as a means of enforcing, against the work's
users, your or third parties' legal rights to forbid circumvention of
technological measures.

  4. Conveying Verbatim Copies.

  You may convey verbatim copies of the Program's source code as you
receive it, in any medium, provided that you conspicuously and
appropriately publish on each copy an appropriate copyright notice;
keep intact all notices stating that this License and any
non-permissive terms added in accord with section 7 apply to the code;
keep intact all notices of the absence of any warranty; and give all
recipients a copy of this License along with the Program.

  You may charge any price or no price for each copy that you convey,
and you may offer support or warranty protection for a fee.

  5. Conveying Modified Source Versions.

  You may convey a work based on the Program, or the modifications to
produce it from the Program, in the form of source code under the
terms of section 4, provided that you also meet all of these conditions:

    a) The work must carry prominent notices stating that you modified
    it, and giving a relevant date.

    b) The work must carry prominent notices stating that it is
    released under this License and any conditions added under section
    7.  This requirement modifies the requirement in section 4 to
    "keep intact all notices".

    c) You must license the entire work, as a whole, under this
    License to anyone who comes into possession of a copy.  This
    License will therefore apply, along with any applicable section 7
    additional terms, to the whole of the work, and all its parts,
    regardless of how they are packaged.  This License gives no
    permission to license the work in any other way, but it does not
    invalidate such permission if you have separately received it.

    d) If the work has interactive user interfaces, each must display
    Appropriate Legal Notices; however, if the Program has interactive
    interfaces that do not display Appropriate Legal Notices, your
    work need not make them do so.

  A compilation of a covered work with other separate and independent
works, which are not by their nature extensions of the covered work,
and which are not combined with it such as to form a larger program,
in or on a volume of a storage or distribution medium, is called an
"aggregate" if the compilation and its resulting copyright are not
used to limit the access or legal rights of the compilation's users
beyond what the individual works permit.  Inclusion of a covered work
in an aggregate does not cause this License to apply to the other
parts of the aggregate.

  6. Conveying Non-Source Forms.

  You may convey a covered work in object code form under the terms
of sections 4 and 5, provided that you also convey the
machine-readable Corresponding Source under the terms of this License,
in one of these ways:

    a) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by the
    Corresponding Source fixed on a durable physical medium
    customarily used for software interchange.

    b) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by a
    written offer, valid for at least three years and valid for as
    long as you offer spare parts or customer support for that product
    model, to give anyone who possesses the object code either (1) a
    copy of the Corresponding Source for all the software in the
    product that is covered by this License, on a durable physical
    medium customarily used for software interchange, for a price no
    more than your reasonable cost of physically performing this
    conveying of source, or (2) access to copy the
    Corresponding Source from a network server at no charge.

    c) Convey individual copies of the object code with a copy of the
    written offer to provide the Corresponding Source.  This
    alternative is allowed only occasionally and noncommercially, and
    only if you received the object code with such an offer, in accord
    with subsection 6b.

    d) Convey the object code by offering access from a designated
    place (gratis or for a charge), and offer equivalent access to the
    Corresponding Source in the same way through the same place at no
    further charge.  You need not require recipients to copy the
    Corresponding Source along with the object code.  If the place to
    copy the object code is a network server, the Corresponding Source
    may be on a different server (operated by you or a third party)
    that supports equivalent copying facilities, provided you maintain
    clear directions next to the object code saying where to find the
    Corresponding Source.  Regardless of what server hosts the
    Corresponding Source, you remain obligated to ensure that it is
    available for as long as needed to satisfy these requirements.

    e) Convey the object code using peer-to-peer transmission, provided
    you inform other peers where the object code and Corresponding
    Source of the work are being offered to the general public at no
    charge under subsection 6d.

  A separable portion of the object code, whose source code is excluded
from the Corresponding Source as a System Library, need not be
included in conveying the object code work.

  A "User Product" is either (1) a "consumer product", which means any
tangible personal property which is normally used for personal, family,
or household purposes, or (2) anything designed or sold for incorporation
into a dwelling.  In determining whether a product is a consumer product,
doubtful cases shall be resolved in favor of coverage.  For a particular
product received by a particular user, "normally used" refers to a
typical or common use of that class of product, regardless of the status
of the particular user or of the way in which the particular user
actually uses, or expects or is expected to use, the product.  A product
is a consumer product regardless of whether the product has substantial
commercial, industrial or non-consumer uses, unless such uses represent
the only significant mode of use of the product.

  "Installation Information" for a User Product means any methods,
procedures, authorization keys, or other information required to install
and execute modified versions of a covered work in that User Product from
a modified version of its Corresponding Source.  The information must
suffice to ensure that the continued functioning of the modified object
code is in no case prevented or interfered with solely because
modification has been made.

  If you convey an object code work under this section in, or with, or
specifically for use in, a User Product, and the conveying occurs as
part of a transaction in which the right of possession and use of the
User Product is transferred to the recipient in perpetuity or for a
fixed term (regardless of how the transaction is characterized), the
Corresponding Source conveyed under this section must be accompanied
by the Installation Information.  But this requirement does not apply
if neither you nor any third party retains the ability to install
modified object code on the User Product (for example, the work has
been installed in ROM).

  The requirement to provide Installation Information does not include a
requirement to continue to provide support service, warranty, or updates
for a work that has been modified or installed by the recipient, or for
the User Product in which it has been modified or installed.  Access to a
network may be denied when the modification itself materially and
adversely affects the operation of the network or violates the rules and
protocols for communication across the network.

  Corresponding Source conveyed, and Installation Information provided,
in accord with this section must be in a format that is publicly
documented (and with an implementation available to the public in
source code form), and must require no special password or key for
unpacking, reading or copying.

  7. Additional Terms.

  "Additional permissions" are terms that supplement the terms of this
License by making exceptions from one or more of its conditions.
Additional permissions that are applicable to the entire Program shall
be treated as though they were included in this License, to the extent
that they are valid under applicable law.  If additional permissions
apply only to part of the Program, that part may be used separately
under those permissions, but the entire Program remains governed by
this License without regard to the additional permissions.

  When you convey a copy of a covered work, you may at your option
remove any additional permissions from that copy, or from any part of
it.  (Additional permissions may be written to require their own
removal in certain cases when you modify the work.)  You may place
additional permissions on material, added by you to a covered work,
for which you have or can give appropriate copyright permission.

  Notwithstanding any other provision of this License, for material you
add to a covered work, you may (if authorized by the copyright holders of
that material) supplement the terms of this License with terms:

    a) Disclaiming warranty or limiting liability differently from the
    terms of sections 15 and 16 of this License; or

    b) Requiring preservation of specified reasonable legal notices or
    author attributions in that material or in the Appropriate Legal
    Notices displayed by works containing it; or

    c) Prohibiting misrepresentation of the origin of that material, or
    requiring that modified versions of such material be marked in
    reasonable ways as different from the original version; or

    d) Limiting the use for publicity purposes of names of licensors or
    authors of the material; or

    e) Declining to grant rights under trademark law for use of some
    trade names, trademarks, or service marks; or

    f) Requiring indemnification of licensors and authors of that
    material by anyone who conveys the material (or modified versions of
    it) with contractual assumptions of liability to the recipient, for
    any liability that these contractual assumptions directly impose on
    those licensors and authors.

  All other non-permissive additional terms are considered "further
restrictions" within the meaning of section 10.  If the Program as you
received it, or any part of it, contains a notice stating that it is
governed by this License along with a term that is a further
restriction, you may remove that term.  If a license document contains
a further restriction but permits relicensing or conveying under this
License, you may add to a covered work material governed by the terms
of that license document, provided that the further restriction does
not survive such relicensing or conveying.

  If you add terms to a covered work in accord with this section, you
must place, in the relevant source files, a statement of the
additional terms that apply to those files, or a notice indicating
where to find the applicable terms.

  Additional terms, permissive or non-permissive, may be stated in the
form of a separately written license, or stated as exceptions;
the above requirements apply either way.

  8. Termination.

  You may not propagate or modify a covered work except as expressly
provided under this License.  Any attempt otherwise to propagate or
modify it is void, and will automatically terminate your rights under
this License (including any patent licenses granted under the third
paragraph of section 11).

  However, if you cease all violation of this License, then your
license from a particular copyright holder is reinstated (a)
provisionally, unless and until the copyright holder explicitly and
finally terminates your license, and (b) permanently, if the copyright
holder fails to notify you of the violation by some reasonable means
prior to 60 days after the cessation.

  Moreover, your license from a particular copyright holder is
reinstated permanently if the copyright holder notifies you of the
violation by some reasonable means, this is the first time you have
received notice of violation of this License (for any work) from that
copyright holder, and you cure the violation prior to 30 days after
your receipt of the notice.

  Termination of your rights under this section does not terminate the
licenses of parties who have received copies or rights from you under
this License.  If your rights have been terminated and not permanently
reinstated, you do not qualify to receive new licenses for the same
material under section 10.

  9. Acceptance Not Required for Having Copies.

  You are not required to accept this License in order to receive or
run a copy of the Program.  Ancillary propagation of a covered work
occurring solely as a consequence of using peer-to-peer transmission
to receive a copy likewise does not require acceptance.  However,
nothing other than this License grants you permission to propagate or
modify any covered work.  These actions infringe copyright if you do
not accept this License.  Therefore, by modifying or propagating a
covered work, you indicate your acceptance of this License to do so.

  10. Automatic Licensing of Downstream Recipients.

  Each time you convey a covered work, the recipient automatically
receives a license from the original licensors, to run, modify and
propagate that work, subject to this License.  You are not responsible
for enforcing compliance by third parties with this License.

  An "entity transaction" is a transaction transferring control of an
organization, or substantially all assets of one, or subdividing an
organization, or merging organizations.  If propagation of a covered
work results from an entity transaction, each party to that
transaction who receives a copy of the work also receives whatever
licenses to the work the party's predecessor in interest had or could
give under the previous paragraph, plus a right to possession of the
Corresponding Source of the work from the predecessor in interest, if
the predecessor has it or can get it with reasonable efforts.

  You may not impose any further restrictions on the exercise of the
rights granted or affirmed under this License.  For example, you may
not impose a license fee, royalty, or other charge for exercise of
rights granted under this License, and you may not initiate litigation
(including a cross-claim or counterclaim in a lawsuit) alleging that
any patent claim is infringed by making, using, selling, offering for
sale, or importing the Program or any portion of it.

  11. Patents.

  A "contributor" is a copyright holder who authorizes use under this
License of the Program or a work on which the Program is based.  The
work thus licensed is called the contributor's "contributor version".

  A contributor's "essential patent claims" are all patent claims
owned or controlled by the contributor, whether already acquired or
hereafter acquired, that would be infringed by some manner, permitted
by this License, of making, using, or selling its contributor version,
but do not include claims that would be infringed only as a
consequence of further modification of the contributor version.  For
purposes of this definition, "control" includes the right to grant
patent sublicenses in a manner consistent with the requirements of
this License.

  Each contributor grants you a non-exclusive, worldwide, royalty-free
patent license under the contributor's essential patent claims, to
make, use, sell, offer for sale, import and otherwise run, modify and
propagate the contents of its contributor version.

  In the following three paragraphs, a "patent license" is any express
agreement or commitment, however denominated, not to enforce a patent
(such as an express permission to practice a patent or covenant not to
sue for patent infringement).  To "grant" such a patent license to a
party means to make such an agreement or commitment not to enforce a
patent against the party.

  If you convey a covered work, knowingly relying on a patent license,
and the Corresponding Source of the work is not available for anyone
to copy, free of charge and under the terms of this License, through a
publicly available network server or other readily accessible means,
then you must either (1) cause the Corresponding Source to be so
available, or (2) arrange to deprive yourself of the benefit of the
patent license for this particular work, or (3) arrange, in a manner
consistent with the requirements of this License, to extend the patent
license to downstream recipients.  "Knowingly relying" means you have
actual knowledge that, but for the patent license, your conveying the
covered work in a country, or your recipient's use of the covered work
in a country, would infringe one or more identifiable patents in that
country that you have reason to believe are valid.

  If, pursuant to or in connection with a single transaction or
arrangement, you convey, or propagate by procuring conveyance of, a
covered work, and grant a patent license to some of the parties
receiving the covered work authorizing them to use, propagate, modify
or convey a specific copy of the covered work, then the patent license
you grant is automatically extended to all recipients of the covered
work and works based on it.

  A patent license is "discriminatory" if it does not include within
the scope of its coverage, prohibits the exercise of, or is
conditioned on the non-exercise of one or more of the rights that are
specifically granted under this License.  You may not convey a covered
work if you are a party to an arrangement with a third party that is
in the business of distributing software, under which you make payment
to the third party based on the extent of your activity of conveying
the work, and under which the third party grants, to any of the
parties who would receive the covered work from you, a discriminatory
patent license (a) in connection with copies of the covered work
conveyed by you (or copies made from those copies), or (b) primarily
for and in connection with specific products or compilations that
contain the covered work, unless you entered into that arrangement,
or that patent license was granted, prior to 28 March 2007.

  Nothing in this License shall be construed as excluding or limiting
any implied license or other defenses to infringement that may
otherwise be available to you under applicable patent law.

  12. No Surrender of Others' Freedom.

  If conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot convey a
covered work so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you may
not convey it at all.  For example, if you agree to terms that obligate you
to collect a royalty for further conveying from those to whom you convey
the Program, the only way you could satisfy both those terms and this
License would be to refrain entirely from conveying the Program.

  13. Use with the GNU Affero General Public License.

  Notwithstanding any other provision of this License, you have
permission to link or combine any covered work with a work licensed
under version 3 of the GNU Affero General Public License into a single
combined work, and to convey the resulting work.  The terms of this
License will continue to apply to the part which is the covered work,
but the special requirements of the GNU Affero General Public License,
section 13, concerning interaction through a network will apply to the
combination as such.

  14. Revised Versions of this License.

  The Free Software Foundation may publish revised and/or new versions of
the GNU General Public License from time to time.  Such new versions will
be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

  Each version is given a distinguishing version number.  If the
Program specifies that a certain numbered version of the GNU General
Public License "or any later version" applies to it, you have the
option of following the terms and conditions either of that numbered
version or of any later version published by the Free Software
Foundation.  If the Program does not specify a version number of the
GNU General Public License, you may choose any version ever published
by the Free Software Foundation.

  If the Program specifies that a proxy can decide which future
versions of the GNU General Public License can be used, that proxy's
public statement of acceptance of a version permanently authorizes you
to choose that version for the Program.

  Later license versions may give you additional or different
permissions.  However, no additional obligations are imposed on any
author or copyright holder as a result of your choosing to follow a
later version.

  15. Disclaimer of Warranty.

  THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY
APPLICABLE LAW.  EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT
HOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY
OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE.  THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE PROGRAM
IS WITH YOU.  SHOULD THE PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF
ALL NECESSARY SERVICING, REPAIR OR CORRECTION.

  16. Limitation of Liability.

  IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR CONVEYS
THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES, INCLUDING ANY
GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE
USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED TO LOSS OF
DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY YOU OR THIRD
PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER PROGRAMS),
EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF
SUCH DAMAGES.

  17. Interpretation of Sections 15 and 16.

  If the disclaimer of warranty and limitation of liability provided
above cannot be given local legal effect according to their terms,
reviewing courts shall apply local law that most closely approximates
an absolute waiver of all civil liability in connection with the
Program, unless a warranty or assumption of liability accompanies a
copy of the Program in return for a fee.

                     END OF TERMS AND CONDITIONS

            How to Apply These Terms to Your New Programs

  If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

  To do so, attach the following notices to the program.  It is safest
to attach them to the start of each source file to most effectively
state the exclusion of warranty; and each file should have at least
the "copyright" line and a pointer to where the full notice is found.

    <one line to give the program's name and a brief idea of what it does.>
    Copyright (C) <year>  <name of author>

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.

Also add information on how to contact you by electronic and paper mail.

  If the program does terminal interaction, make it output a short
notice like this when it starts in an interactive mode:

    <program>  Copyright (C) <year>  <name of author>
    This program comes with ABSOLUTELY NO WARRANTY; for details type \`show w'.
    This is free software, and you are welcome to redistribute it
    under certain conditions; type \`show c' for details.

The hypothetical commands \`show w' and \`show c' should show the appropriate
parts of the General Public License.  Of course, your program's commands
might be different; for a GUI interface, you would use an "about box".

  You should also get your employer (if you work as a programmer) or school,
if any, to sign a "copyright disclaimer" for the program, if necessary.
For more information on this, and how to apply and follow the GNU GPL, see
<https://www.gnu.org/licenses/>.

  The GNU General Public License does not permit incorporating your program
into proprietary programs.  If your program is a subroutine library, you
may consider it more useful to permit linking proprietary applications with
the library.  If this is what you want to do, use the GNU Lesser General
Public License instead of this License.  But first, please read
<https://www.gnu.org/licenses/why-not-lgpl.html>.
`;

// src/server.mjs
var uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var privateTesting2 = process.env.CFNEW_ALLOW_PRIVATE === "yes";
var theme = "<style>" + theme_default + "</style>";
var landing = index_default.replace("__CFNEW_PANEL_VERSION__", PANEL_VERSION).replace("</head>", theme + "</head>");
var bridge = bridge_default;
var fonts = { "/fonts/geist.woff2": geist_default, "/fonts/geist-mono.woff2": geist_mono_default };
var rulesLicense = singbox_rules_NOTICE_default + "\n" + singbox_rules_default;
var safeJson = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");
var preferredAuth = /* @__PURE__ */ new Map();
async function authorizePreferred(workerBase, uuid) {
  workerBase = selectWorker(workerBase);
  const key = workerBase + "/" + uuid;
  let entry = preferredAuth.get(key);
  if (!entry || entry.expires < Date.now()) {
    entry = { expires: Date.now() + 3e4, pending: loadWorkerConfig(workerBase, uuid) };
    if (preferredAuth.size >= 128) preferredAuth.delete(preferredAuth.keys().next().value);
    preferredAuth.set(key, entry);
  }
  try {
    await entry.pending;
  } catch (error) {
    if (preferredAuth.get(key) === entry) preferredAuth.delete(key);
    throw error;
  }
}
function normalizeWorker(value) {
  const url = new URL(/^https?:\/\//i.test(value) ? value : "https://" + value);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.search || url.hash) throw new Error("\u8BF7\u8F93\u5165 Worker \u57DF\u540D");
  if (!privateTesting2 && url.protocol !== "https:" && url.hostname !== "127.0.0.1" && url.hostname !== "localhost") throw new Error("Worker \u987B\u4F7F\u7528 HTTPS");
  if (url.pathname !== "/" && url.pathname !== "") throw new Error("\u57DF\u540D\u4E2D\u4E0D\u8981\u5E26\u8DEF\u5F84");
  return url.origin;
}
function allowedWorker() {
  const value = String(process.env.w || "").trim();
  if (!value) return "";
  try {
    return normalizeWorker(value);
  } catch {
    throw Object.assign(new Error("\u9762\u677F w \u914D\u7F6E\u65E0\u6548\uFF0C\u8BF7\u586B\u5199 Worker \u7684 HTTPS \u6839\u5730\u5740"), { status: 503 });
  }
}
function selectWorker(value) {
  const allowed = allowedWorker();
  const workerBase = normalizeWorker(String(value || allowed).trim());
  if (allowed && workerBase !== allowed) throw Object.assign(new Error("\u6B64\u9762\u677F\u4EC5\u5141\u8BB8\u63A5\u5165\u6307\u5B9A\u7684 Worker"), { status: 403 });
  return workerBase;
}
function normalizeAccess(value) {
  const access = String(value || "").trim().replace(/^\/+|\/+$/g, "");
  if (!access || access.length > 2048 || /[?#\\\u0000-\u0020\u007f]/.test(access)) throw new Error("\u8BF7\u586B\u5199 UUID \u6216\u81EA\u5B9A\u4E49\u8DEF\u5F84");
  let decoded;
  try {
    decoded = decodeURIComponent(access);
  } catch {
    throw new Error("\u81EA\u5B9A\u4E49\u8DEF\u5F84\u683C\u5F0F\u65E0\u6548");
  }
  if (/[?#\\\u0000-\u0020\u007f]/.test(decoded) || decoded.split("/").some((part) => part === "." || part === "..")) throw new Error("\u81EA\u5B9A\u4E49\u8DEF\u5F84\u683C\u5F0F\u65E0\u6548");
  return uuidPattern.test(access) ? access.toLowerCase() : new URL("/" + access, "https://path.invalid").pathname.slice(1);
}
var recentConfig = /* @__PURE__ */ new Map();
async function requestWorkerApi(workerBase, uuid, suffix, method = "GET", body = void 0) {
  workerBase = selectWorker(workerBase);
  const core = globalThis.__cfnewCore;
  if (!core) throw new Error("\u5185\u6838\u672A\u5C31\u7EEA");
  const request = new Request(workerBase + "/" + uuid + suffix, {
    method,
    headers: { Accept: "application/json", "Content-Type": "application/json", "User-Agent": "Mozilla/5.0 (compatible; CFnewPanel)" },
    ...body !== void 0 ? { body } : {}
  });
  const response = await core.fetch(request, globalThis.__cfnewEnv, globalThis.__cfnewCtx);
  return { status: response.status, body: await response.text() };
}
async function loadWorkerConfig(workerBase, access) {
  workerBase = selectWorker(workerBase);
  const uuid = normalizeAccess(access);
  const key = workerBase + "/" + uuid;
  const recent = recentConfig.get(key);
  if (recent && recent.expires > Date.now()) return recent.config;
  recentConfig.delete(key);
  const response = await requestWorkerApi(workerBase, uuid, "/api/config");
  if (response.status !== 200) throw Object.assign(new Error("\u8BFB\u53D6\u914D\u7F6E\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4 Worker \u57DF\u540D\u3001UUID \u6216\u81EA\u5B9A\u4E49\u8DEF\u5F84\u548C\u6838\u5FC3\u7248\u672C"), { upstreamStatus: response.status });
  const config = JSON.parse(response.body);
  if (!config || Array.isArray(config) || typeof config !== "object" || typeof config.kvEnabled !== "boolean") throw new Error("\u8BE5\u5730\u5740\u6CA1\u6709\u517C\u5BB9\u7684\u914D\u7F6E\u63A5\u53E3");
  const resolvedUuid = typeof config.uuid === "string" ? config.uuid.toLowerCase() : uuidPattern.test(uuid) ? uuid : "";
  if (!uuidPattern.test(resolvedUuid)) throw new Error("\u8BF7\u66F4\u65B0\u7CBE\u7B80\u5185\u6838\u540E\u518D\u4F7F\u7528\u81EA\u5B9A\u4E49\u8DEF\u5F84\u767B\u5F55");
  return { ...config, uuid: resolvedUuid };
}
function targetForAgent(agent = "") {
  const ua = (agent || "").toLowerCase();
  if (ua.includes("sing-box") || ua.includes("singbox")) return "singbox";
  if (ua.includes("clash") || ua.includes("mihomo") || ua.includes("stash")) return "clash";
  if (ua.includes("surge")) return "surge";
  if (ua.includes("loon")) return "loon";
  if (ua.includes("quantumult")) return "quanx";
  return "base64";
}
async function handleWorkerApi(request, workerBase, access, suffix) {
  try {
    workerBase = selectWorker(workerBase);
    access = normalizeAccess(access);
    if (!["/api/config", "/api/preferred-ips", "/region", "/test-api"].includes(suffix) || !["GET", "POST", "DELETE"].includes(request.method)) throw new Error("\u63A5\u53E3\u4E0D\u652F\u6301");
    if (suffix === "/api/config" && request.method === "GET") return Response.json(await loadWorkerConfig(workerBase, access));
    const uuid = uuidPattern.test(access) ? access : (await loadWorkerConfig(workerBase, access)).uuid;
    const result = await requestWorkerApi(workerBase, uuid, suffix, request.method, request.method === "GET" ? void 0 : await request.text());
    let value;
    try {
      value = JSON.parse(result.body);
    } catch {
    }
    if (!value || Array.isArray(value) || typeof value !== "object") {
      return Response.json({ success: false, message: result.status === 413 ? "\u914D\u7F6E\u8FC7\u5927\uFF0C\u8BF7\u51CF\u5C11\u4F18\u9009\u6761\u76EE\u6216\u6539\u7528\u5217\u8868 URL" : "Worker \u8FD4\u56DE\u65E0\u6548\u54CD\u5E94\uFF08HTTP " + result.status + "\uFF09\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5" }, { status: result.status >= 400 ? result.status : 502 });
    }
    if (result.status === 200 && request.method !== "GET") {
      const key = workerBase + "/" + uuid;
      if (value.success && value.config) {
        if (recentConfig.size >= 128) recentConfig.delete(recentConfig.keys().next().value);
        recentConfig.set(key, { expires: Date.now() + 7e4, config: { ...value.config, uuid, kvEnabled: true } });
      } else if (value.success) recentConfig.delete(key);
    }
    return new Response(result.body, { status: result.status, headers: { "Content-Type": "application/json" } });
  } catch (error) {
    return Response.json({ success: false, message: error.message }, { status: error.status || 400 });
  }
}
async function handlePanel(request) {
  const url = new URL(request.url);
  if (url.pathname.startsWith("/worker-api/")) {
    const match = url.pathname.match(/^\/worker-api\/([^/]+)\/([0-9a-f-]+)(\/.*)$/i);
    if (!match || !uuidPattern.test(match[2])) return Response.json({ success: false, message: "\u63A5\u53E3\u5730\u5740\u65E0\u6548" }, { status: 400 });
    return handleWorkerApi(request, Buffer.from(match[1], "base64url").toString("utf8"), match[2], match[3]);
  }
  let boundWorker;
  try {
    boundWorker = allowedWorker();
  } catch (error) {
    return new Response(error.message, { status: error.status || 503 });
  }
  if (boundWorker) {
    const match = url.pathname.match(/^\/(.+)(\/api\/config|\/api\/preferred-ips|\/region|\/test-api)\/?$/);
    if (match) return handleWorkerApi(request, boundWorker, match[1], match[2]);
  }
  if (["/api/preferred/probe", "/api/preferred/list"].includes(url.pathname)) {
    if (request.method !== "POST") return Response.json({ message: "\u53EA\u652F\u6301 POST" }, { status: 405 });
    try {
      const data = await request.json();
      const workerBase = selectWorker(data.host);
      const uuid = normalizeAccess(data.uuid);
      await authorizePreferred(workerBase, uuid);
      if (url.pathname.endsWith("/list")) return new Response(await fetchPreferredList(data.url, request.signal), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
      return Response.json(await probePreferred(workerBase, data.address, data.port, request.signal));
    } catch (error) {
      return Response.json({ success: false, message: error.message, latency: -1 }, { status: error.status || 400 });
    }
  }
  if (request.method !== "GET" && request.method !== "HEAD") return new Response("\u53EA\u652F\u6301 GET", { status: 405 });
  if (fonts[url.pathname]) return new Response(fonts[url.pathname], { headers: { "Content-Type": "font/woff2", "Cache-Control": "public, max-age=31536000, immutable", "Access-Control-Allow-Origin": "*" } });
  if (url.pathname === "/health") return Response.json({ ok: true });
  if (url.pathname.startsWith("/preferred/")) {
    return await rankedPreferredResponse(url.pathname, request.method) || new Response("Not Found", { status: 404 });
  }
  if (url.pathname === "/rules-license") return new Response(rulesLicense, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" } });
  if (url.pathname === "/") {
    if (boundWorker) return new Response("hello", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
    try {
      return new Response(landing, { headers: { "Content-Type": "text/html; charset=utf-8" } });
    } catch (error) {
      return new Response(error.message, { status: error.status || 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    }
  }
  const legacy = ["/panel", "/sub"].includes(url.pathname) && (!boundWorker || url.searchParams.has("uuid") || url.searchParams.has("host"));
  const protectedPath = /^\/(?:api|data|public|tools)(?:\/|$)/.test(url.pathname) || url.pathname.startsWith("/.") || /^\/(?:server\.mjs|engine\.mjs|preferred\.mjs|release\.mjs|package(?:-lock)?\.json|index\.html|bridge\.js|theme\.css|favicon\.ico|robots\.txt)$/.test(url.pathname);
  if (!legacy && (!boundWorker || protectedPath)) return new Response("Not Found", { status: 404 });
  const pathname = url.pathname.replace(/\/+$/, "");
  const subscription = legacy ? url.pathname === "/sub" : pathname.endsWith("/sub") && pathname.length > 4;
  try {
    const workerBase = selectWorker(url.searchParams.get("host"));
    const access = normalizeAccess(legacy ? url.searchParams.get("uuid") : pathname.slice(1, subscription ? -4 : void 0));
    const config = await loadWorkerConfig(workerBase, access);
    const uuid = config.uuid;
    const engine = createSubscriptionEngine(config, uuid, { catalog: loadPreferredCatalog });
    const workerUrl = new URL(workerBase + "/" + uuid + "/sub");
    workerUrl.searchParams.set("target", url.searchParams.get("target") || targetForAgent(request.headers.get("User-Agent")));
    if (url.searchParams.get("region")) workerUrl.searchParams.set("region", url.searchParams.get("region"));
    if (subscription) return await engine.subscribe(new Request(workerUrl, { headers: request.headers }));
    const rendered = await engine.render(new Request(workerBase + "/" + uuid, { headers: request.headers }));
    const subParams = new URLSearchParams({ host: workerBase, uuid });
    const context = { host: workerBase, uuid, apiBase: boundWorker ? "/" + uuid : "/worker-api/" + Buffer.from(workerBase).toString("base64url") + "/" + uuid, subPath: boundWorker ? "/" + uuid + "/sub" : "/sub?" + subParams, ...boundWorker ? { panelPath: "/" + uuid } : {}, config, release: coreRelease(config) };
    const boot = "<script>window.CFNEW=" + safeJson(context) + ";window.CFNEW.subUrl=location.origin+window.CFNEW.subPath;" + bridge + "</script>";
    let html = await rendered.text();
    html = html.replace("<head>", "<head>" + boot + theme);
    return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
  } catch (error) {
    if (subscription) return new Response("\u8BA2\u9605\u66F4\u65B0\u5931\u8D25\uFF1A" + error.message, { status: error.status || 503 });
    if (!legacy && [403, 404].includes(error.upstreamStatus)) return new Response("Not Found", { status: 404 });
    const message = String(error.message).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
    return new Response('<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>\u8FDE\u63A5\u672A\u5B8C\u6210</title>' + theme + '<body class="landing"><main><div class="brand">CFNEW</div><h1>\u8FDE\u63A5\u672A\u5B8C\u6210</h1><p>' + message + '</p><a href="/">\u8FD4\u56DE\u91CD\u65B0\u586B\u5199</a></main></body></html>', { status: error.status || 400, headers: { "Content-Type": "text/html; charset=utf-8" } });
  }
}

// src/entry.mjs
var RULES_URL = "https://raw.githubusercontent.com/sghdgbbxhshjhsd-pixel/cfnew-panel/main/src/singbox-rules.json.gz";
var rulesLoading;
async function ensureSingboxRules() {
  if (globalThis.__cfnewSingboxRules) return;
  if (!rulesLoading) {
    rulesLoading = (async () => {
      const response = await fetch(RULES_URL);
      if (!response.ok) throw new Error("sing-box \u89C4\u5219\u5FEB\u7167\u62C9\u53D6\u5931\u8D25 HTTP " + response.status);
      const text = await new Response(response.body.pipeThrough(new DecompressionStream("gzip"))).text();
      globalThis.__cfnewSingboxRules = JSON.parse(text);
    })().catch((error) => {
      rulesLoading = void 0;
      throw error;
    });
  }
  await rulesLoading;
}
function isPanelPath(url, request) {
  const path = url.pathname.replace(/\/+$/, "") || "/";
  if (path.startsWith("/fonts/") || path.startsWith("/preferred/") || path.startsWith("/worker-api/")) return true;
  if (["/health", "/rules-license", "/panel", "/sub", "/api/preferred/probe", "/api/preferred/list"].includes(path)) return true;
  if (/^\/(.+)(\/sub|\/api\/config|\/api\/preferred-ips|\/region|\/test-api)$/.test(path)) return true;
  if (request.method === "GET" && /^\/[^/]+$/.test(path) && path !== "/") {
    return true;
  }
  return false;
}
var entry_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const upgrade = (request.headers.get("Upgrade") || "").toLowerCase();
    if (upgrade === "websocket") return Wn.fetch(request, env, ctx);
    if (isPanelPath(url, request)) {
      globalThis.__cfnewCore = Wn;
      globalThis.__cfnewEnv = env;
      globalThis.__cfnewCtx = ctx;
      try {
        process.env.w = url.origin;
      } catch {
      }
      if ((url.searchParams.get("target") || "") === "singbox") {
        try {
          await ensureSingboxRules();
        } catch (error) {
          return new Response("\u8BA2\u9605\u66F4\u65B0\u5931\u8D25\uFF1A" + error.message, { status: 503 });
        }
      }
      let response;
      try {
        response = await handlePanel(request);
        if (response.status === 404 && request.method === "GET" && /^\/[^/]+$/.test(url.pathname)) {
          const retry = new URL(request.url);
          retry.pathname += "/";
          response = await handlePanel(new Request(retry, request));
        }
      } catch (error) {
        return new Response("\u9762\u677F\u5904\u7406\u5931\u8D25\uFF1A" + (error && error.stack || error), { status: 500, headers: { "Content-Type": "text/plain; charset=utf-8" } });
      }
      const headers = new Headers(response.headers);
      headers.set("Cache-Control", "no-store");
      headers.set("Referrer-Policy", "no-referrer");
      headers.set("X-Content-Type-Options", "nosniff");
      return new Response(request.method === "HEAD" ? null : response.body, { status: response.status, headers });
    }
    return Wn.fetch(request, env, ctx);
  }
};
export {
  entry_default as default
};
