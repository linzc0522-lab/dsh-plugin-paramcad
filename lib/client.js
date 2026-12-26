/**
 * DeepSeek Harness Native Client Bundle (`exports["./client"]`) v2.2
 * Loaded automatically by DeepSeek Harness Desktop App (Electron `dsh-app://app`) AND `dsh web`.
 *
 * Uses `globalThis.__DSH_TRANSPORT__.streamBaseUrl` on Desktop (allowed by Electron's CSP!),
 * `location.origin` on Web, and `http://127.0.0.1:17580` as external browser fallback.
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

        const getHostHttpOrigin = () => {
          // 1. DSH Desktop App exposes its trusted Host HTTP origin via __DSH_TRANSPORT__.streamBaseUrl
          const streamBase = globalThis.__DSH_TRANSPORT__?.streamBaseUrl;
          if (window.location?.protocol === "dsh-app:" && typeof streamBase === "string" && streamBase) {
            try {
              return new URL(streamBase).origin;
            } catch {}
          }
          // 2. DSH Web (`http://127.0.0.1:3080`) uses same origin
          if (window.location && /^https?:$/i.test(window.location.protocol)) {
            return window.location.origin;
          }
          // 3. Standalone fallback loopback server
          return `http://127.0.0.1:${preferredPort}`;
        };

        let state = {
          open: false,
          mode: "split",
          widthPct: 62,
          lastVersion: 0,
          latestName: "",
          frameOrigin: getHostHttpOrigin(),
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

        const resolveOrigin = async () => {
          const primary = getHostHttpOrigin();
          const candidates = [primary];
          const fallback = `http://127.0.0.1:${preferredPort}`;
          if (!candidates.includes(fallback)) candidates.push(fallback);

          for (const origin of candidates) {
            try {
              const r = await fetch(`${origin}/paramcad-api/health`, { cache: "no-store" });
              if (r.ok) {
                state.frameOrigin = origin;
                return origin;
              }
            } catch {}
          }
          // Even if cross-origin fetch was restricted by CSP, Desktop iframe to __DSH_TRANSPORT__.streamBaseUrl still works!
          state.frameOrigin = primary;
          return primary;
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
            .frame-wrap { flex: 1; position: relative; min-height: 0; background: #070b14; }
            iframe { width: 100%; height: 100%; border: none; display: block; background: #070b14; }
            .loading-mask {
              position: absolute; inset: 0;
              display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px;
              background: #070b14; color: #94a3b8; font-size: 12.5px; z-index: 5;
            }
            .loading-mask.hidden { display: none; }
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
                <div>正在连接 ParamCAD 工作台...</div>
                <div id="loadingUrl" style="font-family:monospace;font-size:11px;color:#38bdf8;"></div>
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
        const loadingUrl = shadow.getElementById("loadingUrl");
        const resizer = shadow.getElementById("resizer");
        const shield = shadow.getElementById("shield");
        const btnSplit = shadow.getElementById("btnSplit");
        const btnFull = shadow.getElementById("btnFull");
        const btnReload = shadow.getElementById("btnReload");
        const btnTab = shadow.getElementById("btnTab");
        const btnClose = shadow.getElementById("btnClose");

        let loadedIframe = false;

        frame.addEventListener("load", () => {
          loadingMask.classList.add("hidden");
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
          loadingMask.classList.remove("hidden");
          const origin = await resolveOrigin();
          if (disposed) return;
          const url = `${origin}${routePrefix}/${bustCache ? `?t=${Date.now()}` : ""}`;
          loadingUrl.textContent = url;
          frame.src = url;
          loadedIframe = true;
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
        btnTab.addEventListener("click", () => {
          window.open(`http://127.0.0.1:${preferredPort}${routePrefix}/`, "_blank");
        });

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
            // Relative path works natively on both dsh-app://app (IPC bridge) and http:// (dsh web)!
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
