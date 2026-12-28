/**
 * DeepSeek Harness Native Client Bundle (`exports["./client"]`) v2.3.1
 * Loaded automatically by DeepSeek Harness Desktop App (Electron `dsh-app://app`) AND `dsh web`.
 *
 * Key Desktop fix:
 *  - `dsh-app://app` is a `secure: true` Electron privileged scheme whose `protocol.handle`
 *    transparently proxies `/paramcad/*` and `/paramcad-api/*` to the authenticated DSH Host
 *    via `forwardWebRequest`.
 *  - Loading `http://127.0.0.1:*` inside an iframe from `dsh-app://app` triggers Chromium's
 *    Mixed Content / cross-origin iframe block (rendering a silent dark blank frame).
 *  - Therefore, ALWAYS load the iframe from same-origin `${window.location.origin}${routePrefix}/`
 *    (`dsh-app://app/paramcad/` on Desktop, `http://127.0.0.1:3080/paramcad/` on Web), while
 *    keeping the standalone loopback `http://127.0.0.1:<port>/paramcad/` for "浏览器打开".
 */
window.__ModuleLoader__.load({
  id: "dsh-plugin-paramcad",
  factory: () => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    function apply(ctx, config = {}) {
      const routePrefix = String(config?.routePrefix || "/paramcad").replace(/\/+$/, "") || "/paramcad";
      const preferredPort = Number(config?.studioPort || 17580);
      const STORAGE_KEY = "paramcad_dsh_dock_v2";

      const mount = () => {
        if (typeof document === "undefined" || typeof window === "undefined") return () => {};
        const prevHost = document.getElementById("paramcad-dsh-dock-host");
        if (prevHost) prevHost.remove();

        let disposed = false;
        let pollTimer = null;
        let verifyTimer = null;

        const getSameOriginBase = () => {
          // 1. Desktop App (`dsh-app://app`) & Web (`http(s)://...`): ALWAYS prefer same-origin!
          //    On Desktop App, Electron's `protocol.handle('dsh-app')` proxies `/paramcad/*`
          //    directly to DSH Host with auth cookies, avoiding Mixed Content blocking.
          if (
            window.location &&
            (window.location.protocol === "dsh-app:" || /^https?:$/i.test(window.location.protocol)) &&
            window.location.origin &&
            window.location.origin !== "null"
          ) {
            return window.location.origin;
          }
          // 2. Fallback loopback server
          return `http://127.0.0.1:${preferredPort}`;
        };

        const getExternalBrowserOrigin = () => {
          if (state.liveLoopbackPort > 0) {
            return `http://127.0.0.1:${state.liveLoopbackPort}`;
          }
          const streamBase = globalThis.__DSH_TRANSPORT__?.streamBaseUrl;
          if (typeof streamBase === "string" && streamBase) {
            try {
              return new URL(streamBase).origin;
            } catch {}
          }
          if (window.location && /^https?:$/i.test(window.location.protocol)) {
            return window.location.origin;
          }
          return `http://127.0.0.1:${preferredPort}`;
        };

        let state = {
          open: false,
          mode: "split",
          widthPct: 62,
          lastVersion: 0,
          latestName: "",
          frameOrigin: getSameOriginBase(),
          liveLoopbackPort: 0,
        };

        try {
          const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
          if (typeof saved.widthPct === "number") {
            state.widthPct = Math.max(36, Math.min(84, saved.widthPct));
          }
          if (saved.mode === "full" || saved.mode === "split") {
            state.mode = saved.mode;
          }
        } catch {}

        const saveState = () => {
          try {
            localStorage.setItem(
              STORAGE_KEY,
              JSON.stringify({ widthPct: state.widthPct, mode: state.mode })
            );
          } catch {}
        };

        const probeHealth = async () => {
          const sameOrigin = getSameOriginBase();
          try {
            const r = await fetch(`${sameOrigin}/paramcad-api/health`, { cache: "no-store" });
            if (r.ok) {
              const info = await r.json().catch(() => ({}));
              if (info && typeof info.port === "number" && info.port > 0) {
                state.liveLoopbackPort = info.port;
              }
              state.frameOrigin = sameOrigin;
              return sameOrigin;
            }
          } catch {}

          // Secondary fallback if same-origin proxy route is unavailable
          const fallback = `http://127.0.0.1:${preferredPort}`;
          try {
            const r = await fetch(`${fallback}/paramcad-api/health`, { cache: "no-store" });
            if (r.ok) {
              state.liveLoopbackPort = preferredPort;
              state.frameOrigin = fallback;
              return fallback;
            }
          } catch {}

          state.frameOrigin = sameOrigin;
          return sameOrigin;
        };

        const host = document.createElement("div");
        host.id = "paramcad-dsh-dock-host";
        host.setAttribute("data-dsh-plugin", "dsh-plugin-paramcad");
        document.documentElement.appendChild(host);
        const shadow = host.attachShadow({ mode: "open" });

        shadow.innerHTML = `
          <style>
            :host { all: initial; font-family: "Inter", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif; }
            .fab {
              position: fixed;
              right: 20px;
              bottom: 20px;
              z-index: 2147483000;
              display: flex;
              align-items: center;
              gap: 8px;
              padding: 9px 14px;
              border-radius: 999px;
              background: rgba(11, 16, 29, 0.92);
              backdrop-filter: blur(14px);
              color: #f1f5f9;
              border: 1px solid rgba(56, 189, 248, 0.55);
              box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(56, 189, 248, 0.28);
              cursor: pointer;
              font-size: 12.5px;
              font-weight: 700;
              transition: all 0.18s ease;
            }
            .fab:hover {
              transform: translateY(-2px);
              border-color: #38bdf8;
              box-shadow: 0 12px 36px rgba(0, 0, 0, 0.58), 0 0 26px rgba(56, 189, 248, 0.42);
            }
            .fab.hidden { display: none; }
            .dot {
              width: 8px; height: 8px; border-radius: 50%;
              background: #38bdf8; box-shadow: 0 0 10px #38bdf8;
            }
            .dot.ready { background: #22c55e; box-shadow: 0 0 10px #22c55e; }
            .kbd {
              font-family: monospace; font-size: 10px; padding: 1px 5px; border-radius: 4px;
              background: rgba(148, 163, 184, 0.18); color: #94a3b8;
            }
            .drawer {
              position: fixed;
              top: 0; left: 0; bottom: 0;
              z-index: 2147482900;
              background: #070b14;
              border-right: 1px solid rgba(56, 189, 248, 0.36);
              box-shadow: 12px 0 40px rgba(0, 0, 0, 0.55);
              display: none;
              flex-direction: column;
            }
            .drawer.open { display: flex; }
            .bar {
              height: 36px; min-height: 36px;
              background: #0b1120;
              border-bottom: 1px solid rgba(148, 163, 184, 0.2);
              padding: 0 10px;
              display: flex; align-items: center; justify-content: space-between;
              color: #e2e8f0; font-size: 12px; user-select: none;
              -webkit-app-region: no-drag;
            }
            .bar-left, .bar-right { display: flex; align-items: center; gap: 6px; }
            .btn {
              border: 1px solid rgba(148, 163, 184, 0.24);
              background: rgba(30, 41, 59, 0.78);
              color: #cbd5e1;
              border-radius: 6px;
              padding: 3px 8px;
              font-size: 11px;
              font-weight: 600;
              cursor: pointer;
              transition: all 0.14s;
            }
            .btn:hover { background: rgba(56, 189, 248, 0.22); border-color: #38bdf8; color: #fff; }
            .btn.active { background: rgba(59, 130, 246, 0.3); border-color: #38bdf8; color: #7dd3fc; }
            .frame-wrap {
              flex: 1;
              position: relative;
              min-height: 0;
              width: 100%;
              background: #070b14;
              overflow: hidden;
            }
            iframe {
              position: absolute;
              inset: 0;
              width: 100%;
              height: 100%;
              border: none;
              display: block;
              background: #070b14;
            }
            .loading-mask {
              position: absolute; inset: 0;
              display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px;
              background: rgba(7, 11, 20, 0.94); color: #94a3b8; font-size: 12.5px; z-index: 5;
              padding: 20px; text-align: center;
            }
            .loading-mask.hidden { display: none; }
            .mask-actions { display: flex; gap: 8px; margin-top: 6px; }
            .resizer {
              position: absolute; top: 0; right: -5px; bottom: 0; width: 10px;
              cursor: col-resize; z-index: 10;
            }
            .resizer:hover::after {
              content: ""; position: absolute; top: 0; bottom: 0; left: 4px; width: 2px;
              background: #38bdf8; box-shadow: 0 0 10px #38bdf8;
            }
            .drag-shield {
              position: fixed; inset: 0; z-index: 2147483500; cursor: col-resize; display: none;
            }
            .drag-shield.active { display: block; }
          </style>

          <button class="fab" id="fab" title="打开 ParamCAD 参数化建模工作台 (Alt+C)">
            <span class="dot" id="fabDot"></span>
            <span>🖥️ ParamCAD 工作台</span>
            <span id="fabSub" style="color:#7dd3fc;font-weight:500;"></span>
            <span class="kbd">Alt+C</span>
          </button>

          <div class="drawer" id="drawer">
            <div class="bar">
              <div class="bar-left">
                <span class="dot ready"></span>
                <strong>ParamCAD 参数化建模工作台</strong>
                <span style="color:#64748b;">·</span>
                <span id="urlHint" style="color:#94a3b8;font-size:11px;">右侧保持 DeepSeek 对话联动</span>
              </div>
              <div class="bar-right">
                <button class="btn" id="btnSplit">分屏联调</button>
                <button class="btn" id="btnFull">全屏工作台</button>
                <button class="btn" id="btnReload">刷新</button>
                <button class="btn" id="btnTab">浏览器打开</button>
                <button class="btn" id="btnClose">收起 ✕</button>
              </div>
            </div>
            <div class="frame-wrap">
              <div class="loading-mask" id="loadingMask">
                <div id="loadingTitle">正在连接 ParamCAD 工作台...</div>
                <div id="loadingUrl" style="font-family:monospace;font-size:11px;color:#38bdf8;word-break:break-all;"></div>
                <div class="mask-actions" id="maskActions" style="display:none;">
                  <button class="btn active" id="btnRetry">重试连接</button>
                  <button class="btn" id="btnOpenExt">在系统浏览器打开</button>
                </div>
              </div>
              <iframe id="frame" allow="clipboard-write"></iframe>
            </div>
            <div class="resizer" id="resizer" title="拖动调整工作台与对话分屏比例"></div>
          </div>
          <div class="drag-shield" id="shield"></div>
        `;

        const fab = shadow.getElementById("fab");
        const fabDot = shadow.getElementById("fabDot");
        const fabSub = shadow.getElementById("fabSub");
        const drawer = shadow.getElementById("drawer");
        const frame = shadow.getElementById("frame");
        const loadingMask = shadow.getElementById("loadingMask");
        const loadingTitle = shadow.getElementById("loadingTitle");
        const loadingUrl = shadow.getElementById("loadingUrl");
        const maskActions = shadow.getElementById("maskActions");
        const urlHint = shadow.getElementById("urlHint");
        const resizer = shadow.getElementById("resizer");
        const shield = shadow.getElementById("shield");
        const btnSplit = shadow.getElementById("btnSplit");
        const btnFull = shadow.getElementById("btnFull");
        const btnReload = shadow.getElementById("btnReload");
        const btnTab = shadow.getElementById("btnTab");
        const btnClose = shadow.getElementById("btnClose");
        const btnRetry = shadow.getElementById("btnRetry");
        const btnOpenExt = shadow.getElementById("btnOpenExt");

        let loadedIframe = false;

        frame.addEventListener("load", () => {
          clearTimeout(verifyTimer);
          // For same-origin iframe (`dsh-app://app/paramcad/`), verify React actually mounted
          verifyTimer = setTimeout(() => {
            if (disposed) return;
            try {
              const doc = frame.contentDocument;
              if (doc) {
                const root = doc.getElementById("root");
                if (root && root.childElementCount > 0) {
                  loadingMask.classList.add("hidden");
                  return;
                }
                // Wait a bit more in case JS bundle is still evaluating
                setTimeout(() => {
                  if (disposed) return;
                  try {
                    const r2 = frame.contentDocument?.getElementById("root");
                    if (r2 && r2.childElementCount > 0) {
                      loadingMask.classList.add("hidden");
                    } else {
                      loadingTitle.textContent = "工作台页面已加载但尚未渲染（请点击重试或在浏览器打开）";
                      maskActions.style.display = "flex";
                      loadingMask.classList.remove("hidden");
                    }
                  } catch {
                    loadingMask.classList.add("hidden");
                  }
                }, 1800);
                return;
              }
            } catch {
              // Cross-origin frame: hide mask once load fires
            }
            loadingMask.classList.add("hidden");
          }, 350);
        });

        const resetRootStyles = () => {
          const rootEl = document.getElementById("root");
          if (rootEl) {
            rootEl.style.marginLeft = "";
            rootEl.style.width = "";
            rootEl.style.transition = "";
          }
        };

        const loadFrame = async (bustCache = false) => {
          clearTimeout(verifyTimer);
          loadingTitle.textContent = "正在连接 ParamCAD 工作台...";
          maskActions.style.display = "none";
          loadingMask.classList.remove("hidden");
          const origin = await probeHealth();
          if (disposed) return;
          const url = `${origin}${routePrefix}/${bustCache ? `?t=${Date.now()}` : ""}`;
          loadingUrl.textContent = url;
          urlHint.textContent = `右侧保持 DeepSeek 对话联动`;
          frame.src = url;
          loadedIframe = true;
        };

        const openInExternalBrowser = () => {
          const extOrigin = getExternalBrowserOrigin();
          window.open(`${extOrigin}${routePrefix}/`, "_blank");
        };

        const applyLayout = async () => {
          const rootEl = document.getElementById("root");
          if (!state.open) {
            drawer.classList.remove("open");
            fab.classList.remove("hidden");
            resetRootStyles();
            return;
          }

          drawer.classList.add("open");
          fab.classList.add("hidden");
          btnSplit.classList.toggle("active", state.mode === "split");
          btnFull.classList.toggle("active", state.mode === "full");

          if (state.mode === "full") {
            drawer.style.width = "100vw";
            resizer.style.display = "none";
            resetRootStyles();
          } else {
            const w = state.widthPct + "vw";
            drawer.style.width = w;
            resizer.style.display = "block";
            if (rootEl) {
              rootEl.style.transition = "margin-left 0.16s ease, width 0.16s ease";
              rootEl.style.marginLeft = w;
              rootEl.style.width = (100 - state.widthPct) + "vw";
            }
          }

          if (!loadedIframe) {
            await loadFrame(false);
          }
        };

        fab.addEventListener("click", () => { state.open = true; applyLayout(); });
        btnClose.addEventListener("click", () => { state.open = false; applyLayout(); });
        btnSplit.addEventListener("click", () => { state.mode = "split"; saveState(); applyLayout(); });
        btnFull.addEventListener("click", () => { state.mode = "full"; saveState(); applyLayout(); });
        btnReload.addEventListener("click", () => { loadFrame(true); });
        btnRetry.addEventListener("click", () => { loadFrame(true); });
        btnTab.addEventListener("click", openInExternalBrowser);
        btnOpenExt.addEventListener("click", openInExternalBrowser);

        const onKeyDown = (e) => {
          if (e.altKey && (e.key === "c" || e.key === "C")) {
            e.preventDefault();
            state.open = !state.open;
            applyLayout();
          }
        };
        window.addEventListener("keydown", onKeyDown);

        resizer.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          shield.classList.add("active");
          const onMove = (ev) => {
            const pct = Math.max(36, Math.min(84, (ev.clientX / window.innerWidth) * 100));
            state.widthPct = Math.round(pct * 10) / 10;
            const rootEl = document.getElementById("root");
            if (rootEl) rootEl.style.transition = "none";
            applyLayout();
          };
          const onUp = () => {
            shield.classList.remove("active");
            saveState();
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
          };
          window.addEventListener("pointermove", onMove);
          window.addEventListener("pointerup", onUp);
        });

        const pollLatest = async () => {
          if (disposed) return;
          try {
            // Relative path works natively on both dsh-app://app (IPC/protocol proxy) and http:// (dsh web)!
            const r = await fetch("/paramcad-api/latest", { cache: "no-store" });
            if (r.ok) {
              const d = await r.json();
              if (d && d.version && d.version !== state.lastVersion && d.model) {
                state.lastVersion = d.version;
                state.latestName = d.model.docName || "新零件";
                fabDot.classList.add("ready");
                fabSub.textContent = "· 已同步 " + state.latestName;
              }
            }
          } catch {}
          if (!disposed) pollTimer = setTimeout(pollLatest, 2500);
        };

        pollLatest();

        return () => {
          disposed = true;
          clearTimeout(pollTimer);
          clearTimeout(verifyTimer);
          window.removeEventListener("keydown", onKeyDown);
          resetRootStyles();
          host.remove();
        };
      };

      if (typeof ctx?.effect === "function") {
        ctx.effect(mount, "dsh-plugin-paramcad");
      } else {
        mount();
      }
    }

    exports.apply = apply;
    return module.exports;
  },
});
