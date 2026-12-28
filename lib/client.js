/**
 * DeepSeek Harness Native Client Bundle (`exports["./client"]`) v2.4.0
 *
 * Implements Layout 2 (3-Column Native Workbench — matching dsh-worktable style):
 *   [Left: DSH Native Sidebar (Workspaces + native "工作台" list + Settings)]
 *   [Center: ParamCAD Parametric 3D Modeling Workbench (Control Room / 3D CAD / Export)]
 *   [Right: DSH Native Chat Panel (live DeepSeek conversation & agent tool calls)]
 *
 * Fixes v2.3.1 bug where Cordis non-string config proxies coerced to "[object Object]" in URL.
 */
window.__ModuleLoader__.load({
  id: "dsh-plugin-paramcad",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    let React = null;
    try {
      React = require("react");
    } catch {}

    const PROJECTS_STORAGE_KEY = "paramcad_worktable_projects_v3";
    const LAYOUT_STORAGE_KEY = "paramcad_dsh_layout_v3";

    const DEFAULT_SIDEBAR_PROJECTS = [
      { id: "proj_tool_cabinet", name: "工业移动工具柜", emoji: "🗄️", status: "ready", category: "产品装配/工业家具" },
      { id: "proj_industrial_workbench", name: "钢木重型实验工作台", emoji: "🛠️", status: "ready", category: "产品装配/车间设备" },
      { id: "proj_storage_rack", name: "重型多层仓储货架", emoji: "🏗️", status: "idle", category: "产品装配/仓储物流" },
      { id: "proj_control_cabinet", name: "工业配电控制机柜", emoji: "⚡", status: "idle", category: "产品装配/电气机箱" },
      { id: "proj_flange_8hole", name: "工业8孔法兰盘", emoji: "⚙️", status: "idle", category: "旋转与孔系件" },
      { id: "proj_devboard_enclosure", name: "开发板参数化外壳", emoji: "📦", status: "idle", category: "钣金/壳体件" },
    ];

    function sanitizeRoutePrefix(raw) {
      if (typeof raw !== "string") return "/paramcad";
      const trimmed = raw.trim();
      if (!trimmed.startsWith("/")) return "/paramcad";
      return trimmed.replace(/\/+$/, "") || "/paramcad";
    }

    function sanitizePort(raw) {
      const n = typeof raw === "number" ? raw : Number(raw);
      return Number.isFinite(n) && n > 0 && n < 65536 ? Math.round(n) : 17580;
    }

    function readStoredProjects() {
      try {
        const raw = localStorage.getItem(PROJECTS_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed.map((p) => ({
              id: String(p.id || ""),
              name: String(p.name || "未命名零件"),
              emoji: String(p.emoji || "⚙️"),
              status: String(p.status || "idle"),
              category: String(p.category || ""),
            }));
          }
        }
      } catch {}
      return DEFAULT_SIDEBAR_PROJECTS;
    }

    function apply(ctx, config = {}) {
      const routePrefix = sanitizeRoutePrefix(config?.routePrefix);
      const preferredPort = sanitizePort(config?.studioPort);

      // Shared lightweight reactive controller between the native left-sidebar slot & center stage
      const listeners = new Set();
      let sidebarSlotMounted = false;

      const state = {
        open: false,
        mode: "split", // "split" (Layout 2: Left Sidebar | Center Workbench | Right Chat) | "full" (Center fills right)
        chatWidthPx: 390,
        activeView: "control_room",
        projects: readStoredProjects(),
        lastVersion: 0,
        latestName: "",
        liveLoopbackPort: 0,
        frameReady: false,
      };

      try {
        const saved = JSON.parse(localStorage.getItem(LAYOUT_STORAGE_KEY) || "{}");
        if (typeof saved.chatWidthPx === "number" && Number.isFinite(saved.chatWidthPx)) {
          state.chatWidthPx = Math.max(300, Math.min(720, Math.round(saved.chatWidthPx)));
        }
        if (saved.mode === "split" || saved.mode === "full") {
          state.mode = saved.mode;
        }
      } catch {}

      const persistLayout = () => {
        try {
          localStorage.setItem(
            LAYOUT_STORAGE_KEY,
            JSON.stringify({ chatWidthPx: state.chatWidthPx, mode: state.mode })
          );
        } catch {}
      };

      const emit = () => {
        for (const fn of listeners) {
          try { fn(); } catch {}
        }
      };

      const subscribe = (fn) => {
        listeners.add(fn);
        return () => listeners.delete(fn);
      };

      // Stage callbacks populated by mountStage()
      let stageApi = {
        openView: () => {},
        toggle: () => {},
        close: () => {},
        openNewProject: () => {},
        openUploadModal: () => {},
        setSidebarMounted: () => {},
      };

      const mountStage = () => {
        if (typeof document === "undefined" || typeof window === "undefined") return () => {};

        const prevHost = document.getElementById("paramcad-dsh-stage-host");
        if (prevHost) prevHost.remove();
        const prevStyle = document.querySelector('style[data-plugin="dsh-plugin-paramcad-layout"]');
        if (prevStyle) prevStyle.remove();

        let disposed = false;
        let pollTimer = null;
        let verifyTimer = null;
        let geomRaf = 0;
        let loadedIframe = false;
        let pendingNavView = null;
        let observedCenterEl = null;
        let resizeObserver = null;

        // Global minimal CSS for the native left-sidebar slot & center-column spacing
        const globalStyle = document.createElement("style");
        globalStyle.setAttribute("data-plugin", "dsh-plugin-paramcad-layout");
        globalStyle.textContent = `
          [data-slot="sidebar.footer.action"] {
            display: flex;
            flex-direction: column;
            width: 100%;
          }
          .pcad-sb-wrap {
            width: 100%;
            box-sizing: border-box;
            padding: 8px 6px 6px;
            border-top: 1px solid var(--dsw-alias-border-l2, rgba(148, 163, 184, 0.16));
            display: flex;
            flex-direction: column;
            gap: 4px;
            font-family: inherit;
          }
          .pcad-sb-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 2px 6px;
            color: var(--dsw-alias-label-tertiary, #8fa8cc);
            font-size: 12px;
            font-weight: 600;
            user-select: none;
          }
          .pcad-sb-head-left {
            display: flex;
            align-items: center;
            gap: 5px;
            cursor: pointer;
          }
          .pcad-sb-head-left:hover {
            color: var(--dsw-alias-label-primary, #e2e8f0);
          }
          .pcad-sb-actions {
            display: flex;
            align-items: center;
            gap: 2px;
          }
          .pcad-sb-icon-btn {
            width: 22px;
            height: 22px;
            border: none;
            border-radius: 6px;
            background: transparent;
            color: var(--dsw-alias-label-tertiary, #8fa8cc);
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 13px;
            line-height: 1;
            padding: 0;
          }
          .pcad-sb-icon-btn:hover {
            background: var(--dsw-alias-interactive-bg-hover, rgba(148, 163, 184, 0.14));
            color: var(--dsw-alias-label-primary, #f1f5f9);
          }
          .pcad-sb-search {
            width: 100%;
            box-sizing: border-box;
            padding: 5px 8px;
            border-radius: 7px;
            border: 1px solid var(--dsw-alias-border-l2, rgba(148, 163, 184, 0.2));
            background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.55));
            color: var(--dsw-alias-label-primary, #f1f5f9);
            font-size: 12px;
            outline: none;
          }
          .pcad-sb-list {
            display: flex;
            flex-direction: column;
            gap: 2px;
            max-height: 218px;
            overflow-y: auto;
            overflow-x: hidden;
            scrollbar-width: thin;
          }
          .pcad-sb-row {
            width: 100%;
            box-sizing: border-box;
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 6px 8px;
            border: none;
            border-radius: 9px;
            background: transparent;
            color: var(--dsw-alias-label-primary, #e2e8f0);
            font-size: 13px;
            line-height: 18px;
            text-align: left;
            cursor: pointer;
            transition: background-color 0.14s ease, color 0.14s ease;
          }
          .pcad-sb-row:hover {
            background: var(--dsw-alias-interactive-bg-hover, rgba(148, 163, 184, 0.14));
          }
          .pcad-sb-row.active {
            background: rgba(56, 189, 248, 0.18);
            color: #7dd3fc;
            font-weight: 600;
          }
          .pcad-sb-emoji {
            flex: none;
            width: 18px;
            text-align: center;
            font-size: 14px;
            line-height: 1;
          }
          .pcad-sb-title {
            flex: 1;
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          .pcad-sb-dot {
            flex: none;
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: rgba(148, 163, 184, 0.35);
          }
          .pcad-sb-dot.ready { background: #22c55e; box-shadow: 0 0 6px rgba(34, 197, 94, 0.7); }
          .pcad-sb-dot.working { background: #38bdf8; box-shadow: 0 0 7px #38bdf8; }
          .pcad-sb-dot.attention { background: #f59e0b; box-shadow: 0 0 6px rgba(245, 158, 11, 0.7); }
          .pcad-sb-rail-btn {
            width: 36px;
            height: 36px;
            border: none;
            border-radius: 10px;
            background: transparent;
            color: var(--dsw-alias-label-primary, #e2e8f0);
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 17px;
            position: relative;
          }
          .pcad-sb-rail-btn:hover {
            background: var(--dsw-alias-interactive-bg-hover, rgba(148, 163, 184, 0.16));
          }
          .pcad-sb-rail-btn.active {
            background: rgba(56, 189, 248, 0.22);
            color: #7dd3fc;
          }
        `;
        document.head.appendChild(globalStyle);

        const getSameOriginBase = () => {
          if (
            window.location &&
            (window.location.protocol === "dsh-app:" || /^https?:$/i.test(window.location.protocol)) &&
            typeof window.location.origin === "string" &&
            window.location.origin &&
            window.location.origin !== "null"
          ) {
            return window.location.origin;
          }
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

        const probeHealth = async () => {
          const sameOrigin = getSameOriginBase();
          try {
            const r = await fetch(`${sameOrigin}/paramcad-api/health`, { cache: "no-store" });
            if (r.ok) {
              const info = await r.json().catch(() => ({}));
              if (info && typeof info.port === "number" && info.port > 0) {
                state.liveLoopbackPort = info.port;
              }
              return sameOrigin;
            }
          } catch {}

          // Always prefer same-origin on dsh-app://app (Electron blocks http:// iframes as mixed content)
          if (window.location?.protocol === "dsh-app:") {
            return sameOrigin;
          }

          const fallback = `http://127.0.0.1:${preferredPort}`;
          try {
            const r = await fetch(`${fallback}/paramcad-api/health`, { cache: "no-store" });
            if (r.ok) {
              state.liveLoopbackPort = preferredPort;
              return fallback;
            }
          } catch {}
          return sameOrigin;
        };

        // Locate DSH AppFrame's CenterColumn (column 2 of CSS grid) without relying on hashed class names
        const findCenterColumn = () => {
          const mainSlot = document.querySelector('[data-slot="main"]');
          let el = mainSlot;
          while (el && el.parentElement) {
            const pStyle = window.getComputedStyle(el.parentElement);
            if (pStyle.display === "grid") {
              return el;
            }
            el = el.parentElement;
          }
          return null;
        };

        const clearCenterStyles = () => {
          if (observedCenterEl) {
            observedCenterEl.style.paddingLeft = "";
            observedCenterEl.style.boxSizing = "";
          }
          const rootEl = document.getElementById("root");
          if (rootEl) {
            rootEl.style.marginLeft = "";
            rootEl.style.width = "";
            rootEl.style.transition = "";
          }
        };

        const host = document.createElement("div");
        host.id = "paramcad-dsh-stage-host";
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
              z-index: 45;
              display: flex;
              align-items: center;
              gap: 8px;
              padding: 8px 13px;
              border-radius: 999px;
              background: rgba(11, 16, 29, 0.92);
              backdrop-filter: blur(14px);
              color: #f1f5f9;
              border: 1px solid rgba(56, 189, 248, 0.55);
              box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45), 0 0 18px rgba(56, 189, 248, 0.25);
              cursor: pointer;
              font-size: 12px;
              font-weight: 700;
              transition: all 0.16s ease;
            }
            .fab:hover {
              transform: translateY(-1px);
              border-color: #38bdf8;
              box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55), 0 0 24px rgba(56, 189, 248, 0.4);
            }
            .fab.hidden { display: none; }
            .dot {
              width: 7px; height: 7px; border-radius: 50%;
              background: #38bdf8; box-shadow: 0 0 8px #38bdf8;
              flex: none;
            }
            .dot.ready { background: #22c55e; box-shadow: 0 0 8px #22c55e; }
            .kbd {
              font-family: monospace; font-size: 10px; padding: 1px 5px; border-radius: 4px;
              background: rgba(148, 163, 184, 0.18); color: #94a3b8;
            }
            .stage {
              position: fixed;
              z-index: 40;
              background: #070b14;
              border-right: 1px solid rgba(148, 163, 184, 0.2);
              border-left: 1px solid rgba(148, 163, 184, 0.14);
              display: none;
              flex-direction: column;
              box-sizing: border-box;
              overflow: hidden;
            }
            .stage.open { display: flex; }
            .bar {
              height: 36px; min-height: 36px;
              background: #0b1120;
              border-bottom: 1px solid rgba(148, 163, 184, 0.18);
              padding: 0 10px;
              display: flex; align-items: center; justify-content: space-between;
              color: #e2e8f0; font-size: 12px; user-select: none;
              -webkit-app-region: no-drag;
            }
            .bar-left, .bar-right { display: flex; align-items: center; gap: 6px; min-width: 0; }
            .bar-title {
              font-weight: 700; color: #f1f5f9;
              overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
            }
            .bar-sub {
              color: #64748b; font-size: 11px; white-space: nowrap;
            }
            .btn {
              border: 1px solid rgba(148, 163, 184, 0.22);
              background: rgba(30, 41, 59, 0.72);
              color: #cbd5e1;
              border-radius: 6px;
              padding: 3px 8px;
              font-size: 11px;
              font-weight: 600;
              cursor: pointer;
              white-space: nowrap;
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
              position: absolute; top: 0; right: -4px; bottom: 0; width: 9px;
              cursor: col-resize; z-index: 10;
            }
            .resizer:hover::after {
              content: ""; position: absolute; top: 0; bottom: 0; left: 4px; width: 2px;
              background: #38bdf8; box-shadow: 0 0 10px #38bdf8;
            }
            .drag-shield {
              position: fixed; inset: 0; z-index: 9999; cursor: col-resize; display: none;
            }
            .drag-shield.active { display: block; }
          </style>

          <button class="fab" id="fab" title="打开 ParamCAD 参数化建模工作台 (Alt+C)">
            <span class="dot" id="fabDot"></span>
            <span>🖥️ ParamCAD 工作台</span>
            <span id="fabSub" style="color:#7dd3fc;font-weight:500;"></span>
            <span class="kbd">Alt+C</span>
          </button>

          <div class="stage" id="stage">
            <div class="bar">
              <div class="bar-left">
                <span class="dot ready"></span>
                <span class="bar-title" id="stageTitle">🖥️ ParamCAD 控制室</span>
                <span class="bar-sub" id="stageSub">· 左侧工作台切换 · 右侧 DeepSeek 实时对话</span>
              </div>
              <div class="bar-right">
                <button class="btn" id="btnControlRoom" title="回到控制室 / 输入新产品需求">控制室</button>
                <button class="btn" id="btnSplit" title="三栏布局：左工作台导航 + 中3D工作台 + 右聊天">三栏居中</button>
                <button class="btn" id="btnFull" title="展开工作台铺满主区域">铺满主区</button>
                <button class="btn" id="btnReload">刷新</button>
                <button class="btn" id="btnTab">浏览器打开</button>
                <button class="btn" id="btnClose">收起 ✕</button>
              </div>
            </div>
            <div class="frame-wrap">
              <div class="loading-mask" id="loadingMask">
                <div id="loadingTitle">正在启动 ParamCAD 建模工作台...</div>
                <div id="loadingUrl" style="font-family:monospace;font-size:11px;color:#38bdf8;word-break:break-all;"></div>
                <div class="mask-actions" id="maskActions" style="display:none;">
                  <button class="btn active" id="btnRetry">重试连接</button>
                  <button class="btn" id="btnOpenExt">在系统浏览器打开</button>
                </div>
              </div>
              <iframe id="frame" allow="clipboard-write"></iframe>
            </div>
            <div class="resizer" id="resizer" title="左右拖动调整「中间工作台」与「右侧聊天栏」宽度"></div>
          </div>
          <div class="drag-shield" id="shield"></div>
        `;

        const fab = shadow.getElementById("fab");
        const fabDot = shadow.getElementById("fabDot");
        const fabSub = shadow.getElementById("fabSub");
        const stage = shadow.getElementById("stage");
        const stageTitle = shadow.getElementById("stageTitle");
        const frame = shadow.getElementById("frame");
        const loadingMask = shadow.getElementById("loadingMask");
        const loadingTitle = shadow.getElementById("loadingTitle");
        const loadingUrl = shadow.getElementById("loadingUrl");
        const maskActions = shadow.getElementById("maskActions");
        const resizer = shadow.getElementById("resizer");
        const shield = shadow.getElementById("shield");
        const btnControlRoom = shadow.getElementById("btnControlRoom");
        const btnSplit = shadow.getElementById("btnSplit");
        const btnFull = shadow.getElementById("btnFull");
        const btnReload = shadow.getElementById("btnReload");
        const btnTab = shadow.getElementById("btnTab");
        const btnClose = shadow.getElementById("btnClose");
        const btnRetry = shadow.getElementById("btnRetry");
        const btnOpenExt = shadow.getElementById("btnOpenExt");

        const updateHeaderTitle = () => {
          if (state.activeView === "control_room") {
            stageTitle.textContent = "🖥️ ParamCAD 控制室 · 需求分析与多项目监控";
          } else {
            const p = state.projects.find((item) => item.id === state.activeView);
            stageTitle.textContent = p ? `${p.emoji} ${p.name} · 参数化 3D 工作台` : "🧊 ParamCAD 3D 建模工作台";
          }
          btnControlRoom.classList.toggle("active", state.activeView === "control_room");
        };

        const postToFrame = (msg) => {
          try {
            if (frame.contentWindow) {
              frame.contentWindow.postMessage(msg, "*");
              return true;
            }
          } catch {}
          return false;
        };

        const updateFabVisibility = () => {
          // Hide floating FAB whenever workbench is open OR when native left-sidebar slot is mounted
          const hideFab = state.open || sidebarSlotMounted;
          fab.classList.toggle("hidden", hideFab);
        };

        const syncGeometry = () => {
          if (disposed) return;
          updateFabVisibility();

          if (!state.open) {
            stage.classList.remove("open");
            clearCenterStyles();
            return;
          }

          stage.classList.add("open");
          btnSplit.classList.toggle("active", state.mode === "split");
          btnFull.classList.toggle("active", state.mode === "full");

          const centerEl = findCenterColumn();
          if (centerEl && centerEl !== observedCenterEl) {
            clearCenterStyles();
            observedCenterEl = centerEl;
            if (resizeObserver) resizeObserver.disconnect();
            if (typeof ResizeObserver === "function") {
              resizeObserver = new ResizeObserver(() => {
                cancelAnimationFrame(geomRaf);
                geomRaf = requestAnimationFrame(syncGeometry);
              });
              resizeObserver.observe(centerEl);
              if (centerEl.parentElement) resizeObserver.observe(centerEl.parentElement);
            }
          }

          if (centerEl) {
            const rect = centerEl.getBoundingClientRect();
            const availW = Math.max(320, Math.round(rect.width));
            const availH = Math.max(240, Math.round(rect.height));

            if (state.mode === "full" || availW < 680) {
              centerEl.style.paddingLeft = "";
              centerEl.style.boxSizing = "";
              stage.style.top = `${Math.round(rect.top)}px`;
              stage.style.left = `${Math.round(rect.left)}px`;
              stage.style.width = `${availW}px`;
              stage.style.height = `${availH}px`;
              resizer.style.display = "none";
            } else {
              // Layout 2: Left = DSH Sidebar (untouched) | Center = ParamCAD Stage | Right = DSH Chat
              const minStageW = 420;
              const maxChatW = Math.max(300, availW - minStageW);
              const chatW = Math.max(300, Math.min(maxChatW, state.chatWidthPx));
              const stageW = Math.max(minStageW, availW - chatW);

              centerEl.style.boxSizing = "border-box";
              centerEl.style.paddingLeft = `${stageW}px`;

              stage.style.top = `${Math.round(rect.top)}px`;
              stage.style.left = `${Math.round(rect.left)}px`;
              stage.style.width = `${stageW}px`;
              stage.style.height = `${availH}px`;
              resizer.style.display = "block";
            }
          } else {
            // Fallback if AppFrame grid is not present
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            const stageW = state.mode === "full" ? vw : Math.max(420, vw - state.chatWidthPx);
            stage.style.top = "0px";
            stage.style.left = "0px";
            stage.style.width = `${stageW}px`;
            stage.style.height = `${vh}px`;
            resizer.style.display = state.mode === "full" ? "none" : "block";
            const rootEl = document.getElementById("root");
            if (rootEl) {
              rootEl.style.marginLeft = state.mode === "full" ? "" : `${stageW}px`;
              rootEl.style.width = state.mode === "full" ? "" : `${vw - stageW}px`;
            }
          }
        };

        const loadFrame = async (bustCache = false) => {
          clearTimeout(verifyTimer);
          state.frameReady = false;
          loadingTitle.textContent = "正在启动 ParamCAD 建模工作台...";
          maskActions.style.display = "none";
          loadingMask.classList.remove("hidden");
          const origin = await probeHealth();
          if (disposed) return;

          const qp = new URLSearchParams();
          qp.set("embed", "dsh");
          if (state.activeView && state.activeView !== "control_room") {
            qp.set("view", state.activeView);
          }
          if (bustCache) qp.set("t", String(Date.now()));

          const url = `${origin}${routePrefix}/?${qp.toString()}`;
          loadingUrl.textContent = url;
          frame.src = url;
          loadedIframe = true;
        };

        const openInExternalBrowser = () => {
          const extOrigin = getExternalBrowserOrigin();
          window.open(`${extOrigin}${routePrefix}/`, "_blank");
        };

        const sendPromptToNativeChat = (promptText, autoSend = false) => {
          const text = typeof promptText === "string" ? promptText.trim() : "";
          if (!text) return;

          // Ensure right-hand native DeepSeek chat column is visible
          if (state.open && state.mode === "full") {
            state.mode = "split";
            persistLayout();
            syncGeometry();
          }

          setTimeout(() => {
            const inputEl =
              document.querySelector('[data-composer-input][contenteditable="true"]') ||
              document.querySelector('[data-composer-input]');
            if (!inputEl) return;

            inputEl.focus();
            try {
              const sel = window.getSelection();
              if (sel) {
                const range = document.createRange();
                range.selectNodeContents(inputEl);
                sel.removeAllRanges();
                sel.addRange(range);
              }
            } catch {}

            let inserted = false;
            // Preferred path for Lexical composer: synthetic ClipboardEvent('paste')
            try {
              if (typeof DataTransfer === "function" && typeof ClipboardEvent === "function") {
                const dt = new DataTransfer();
                dt.setData("text/plain", text);
                const pasteEv = new ClipboardEvent("paste", {
                  bubbles: true,
                  cancelable: true,
                  clipboardData: dt,
                });
                inputEl.dispatchEvent(pasteEv);
                inserted = (inputEl.textContent || "").includes(text.slice(0, Math.min(12, text.length)));
              }
            } catch {}

            // Fallback: execCommand('insertText')
            if (!inserted) {
              try {
                document.execCommand("insertText", false, text);
              } catch {}
            }

            // Place caret at end if user is going to type follow-up details
            if (!autoSend) {
              try {
                const sel = window.getSelection();
                if (sel) {
                  const range = document.createRange();
                  range.selectNodeContents(inputEl);
                  range.collapse(false);
                  sel.removeAllRanges();
                  sel.addRange(range);
                }
              } catch {}
              return;
            }

            // Auto-submit after Lexical + React state commits
            setTimeout(() => {
              const formContainer = inputEl.closest("form") || inputEl.closest('[data-slot="main"]') || inputEl.parentElement?.parentElement?.parentElement;
              const buttons = formContainer ? Array.from(formContainer.querySelectorAll("button")) : [];
              // Look for an enabled primary send button near the bottom-right of composer
              const sendBtn = buttons.reverse().find((b) => {
                if (b.disabled || b.getAttribute("aria-disabled") === "true") return false;
                const label = (b.getAttribute("aria-label") || b.title || b.textContent || "").toLowerCase();
                if (/发送|send|submit/.test(label)) return true;
                return b.type === "submit";
              });
              if (sendBtn) {
                sendBtn.click();
              } else {
                inputEl.dispatchEvent(
                  new KeyboardEvent("keydown", {
                    key: "Enter",
                    code: "Enter",
                    keyCode: 13,
                    which: 13,
                    bubbles: true,
                    cancelable: true,
                  })
                );
              }
            }, 140);
          }, 60);
        };

        // Listen for live state & readiness messages from the embedded ParamCAD Studio iframe
        const onWindowMessage = (ev) => {
          const msg = ev?.data;
          if (!msg || typeof msg !== "object") return;
          if (msg.type === "paramcad:send-to-dsh-chat") {
            sendPromptToNativeChat(msg.prompt, Boolean(msg.autoSend));
            return;
          }
          if (msg.type === "paramcad:ready") {
            state.frameReady = true;
            clearTimeout(verifyTimer);
            loadingMask.classList.add("hidden");
            if (pendingNavView) {
              postToFrame({ type: "paramcad:navigate", view: pendingNavView });
              pendingNavView = null;
            }
            postToFrame({ type: "paramcad:request-state" });
          } else if (msg.type === "paramcad:state") {
            state.frameReady = true;
            clearTimeout(verifyTimer);
            loadingMask.classList.add("hidden");
            if (Array.isArray(msg.projects) && msg.projects.length > 0) {
              state.projects = msg.projects;
            }
            if (typeof msg.activeView === "string" && msg.activeView) {
              state.activeView = msg.activeView;
            }
            updateHeaderTitle();
            emit();
          }
        };
        window.addEventListener("message", onWindowMessage);

        frame.addEventListener("load", () => {
          clearTimeout(verifyTimer);
          verifyTimer = setTimeout(() => {
            if (disposed || state.frameReady) return;
            try {
              const doc = frame.contentDocument;
              if (doc) {
                const root = doc.getElementById("root");
                if (root && root.childElementCount > 0) {
                  loadingMask.classList.add("hidden");
                  postToFrame({ type: "paramcad:request-state" });
                  return;
                }
                // Give JS bundle one more window to mount
                setTimeout(() => {
                  if (disposed || state.frameReady) return;
                  try {
                    const r2 = frame.contentDocument?.getElementById("root");
                    if (r2 && r2.childElementCount > 0) {
                      loadingMask.classList.add("hidden");
                      postToFrame({ type: "paramcad:request-state" });
                    } else {
                      loadingTitle.textContent = "工作台未能完成渲染（请点击重试或在浏览器打开）";
                      maskActions.style.display = "flex";
                      loadingMask.classList.remove("hidden");
                    }
                  } catch {
                    loadingMask.classList.add("hidden");
                  }
                }, 2200);
                return;
              }
            } catch {
              // Cross-origin frame
            }
            loadingMask.classList.add("hidden");
          }, 500);
        });

        const openView = async (viewId = "control_room") => {
          state.activeView = viewId || "control_room";
          state.open = true;
          updateHeaderTitle();
          syncGeometry();
          emit();

          if (!loadedIframe) {
            await loadFrame(false);
          } else if (state.frameReady) {
            postToFrame({ type: "paramcad:navigate", view: state.activeView });
          } else {
            pendingNavView = state.activeView;
          }
        };

        const openNewProject = async () => {
          await openView("control_room");
          setTimeout(() => postToFrame({ type: "paramcad:new-project" }), 250);
        };

        const openUploadModal = async () => {
          await openView(state.activeView || "control_room");
          setTimeout(() => postToFrame({ type: "paramcad:open-upload" }), 260);
        };

        const closeStage = () => {
          state.open = false;
          syncGeometry();
          emit();
        };

        const toggleStage = () => {
          if (state.open) closeStage();
          else openView(state.activeView || "control_room");
        };

        stageApi = {
          openView,
          toggle: toggleStage,
          close: closeStage,
          openNewProject,
          openUploadModal,
          setSidebarMounted: (flag) => {
            sidebarSlotMounted = Boolean(flag);
            updateFabVisibility();
          },
        };

        fab.addEventListener("click", () => { openView(state.activeView || "control_room"); });
        btnClose.addEventListener("click", closeStage);
        btnControlRoom.addEventListener("click", () => { openView("control_room"); });
        btnSplit.addEventListener("click", () => { state.mode = "split"; persistLayout(); syncGeometry(); });
        btnFull.addEventListener("click", () => { state.mode = "full"; persistLayout(); syncGeometry(); });
        btnReload.addEventListener("click", () => { loadFrame(true); });
        btnRetry.addEventListener("click", () => { loadFrame(true); });
        btnTab.addEventListener("click", openInExternalBrowser);
        btnOpenExt.addEventListener("click", openInExternalBrowser);

        const onKeyDown = (e) => {
          if (e.altKey && (e.key === "c" || e.key === "C")) {
            e.preventDefault();
            toggleStage();
          }
        };
        window.addEventListener("keydown", onKeyDown);

        const onWinResize = () => {
          cancelAnimationFrame(geomRaf);
          geomRaf = requestAnimationFrame(syncGeometry);
        };
        window.addEventListener("resize", onWinResize);

        // Drag resize handle between Center ParamCAD Stage and Right DSH Chat
        resizer.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          shield.classList.add("active");
          const onMove = (ev) => {
            const centerEl = findCenterColumn();
            if (!centerEl) return;
            const rect = centerEl.getBoundingClientRect();
            const newChatW = Math.round(rect.right - ev.clientX);
            const maxChatW = Math.max(300, Math.round(rect.width - 420));
            state.chatWidthPx = Math.max(300, Math.min(maxChatW, newChatW));
            syncGeometry();
          };
          const onUp = () => {
            shield.classList.remove("active");
            persistLayout();
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
          };
          window.addEventListener("pointermove", onMove);
          window.addEventListener("pointerup", onUp);
        });

        // Poll DSH host for newly built agent CAD models
        const pollLatest = async () => {
          if (disposed) return;
          try {
            const r = await fetch("/paramcad-api/latest", { cache: "no-store" });
            if (r.ok) {
              const d = await r.json();
              if (d && d.version && d.version !== state.lastVersion && d.model) {
                state.lastVersion = d.version;
                state.latestName = d.model.docName || "新零件";
                fabDot.classList.add("ready");
                fabSub.textContent = "· 已同步 " + state.latestName;
                emit();
              }
            }
          } catch {}
          if (!disposed) pollTimer = setTimeout(pollLatest, 2500);
        };
        pollLatest();

        updateHeaderTitle();
        syncGeometry();

        return () => {
          disposed = true;
          clearTimeout(pollTimer);
          clearTimeout(verifyTimer);
          cancelAnimationFrame(geomRaf);
          if (resizeObserver) resizeObserver.disconnect();
          window.removeEventListener("message", onWindowMessage);
          window.removeEventListener("keydown", onKeyDown);
          window.removeEventListener("resize", onWinResize);
          clearCenterStyles();
          host.remove();
          globalStyle.remove();
        };
      };

      if (typeof ctx?.effect === "function") {
        ctx.effect(mountStage, "dsh-plugin-paramcad:center-stage");
      } else {
        mountStage();
      }

      // Register Native Left-Sidebar "工作台" Section into DSH's official `sidebar.footer.action` slot!
      if (React && typeof ctx?.inject === "function") {
        const h = React.createElement;

        function ParamCADSidebarSection(props) {
          const wide = props?.wide !== false;
          const [, forceTick] = React.useState(0);
          const [collapsed, setCollapsed] = React.useState(false);
          const [showSearch, setShowSearch] = React.useState(false);
          const [query, setQuery] = React.useState("");

          React.useEffect(() => {
            stageApi.setSidebarMounted(true);
            const unsub = subscribe(() => forceTick((n) => n + 1));
            return () => {
              unsub();
              stageApi.setSidebarMounted(false);
            };
          }, []);

          if (!wide) {
            return h(
              "button",
              {
                type: "button",
                className: "pcad-sb-rail-btn" + (state.open ? " active" : ""),
                title: "ParamCAD 参数化建模工作台 (Alt+C)",
                onClick: () => stageApi.toggle(),
              },
              "🖥️"
            );
          }

          const q = query.trim().toLowerCase();
          const filtered = q
            ? state.projects.filter(
                (p) =>
                  p.name.toLowerCase().includes(q) ||
                  (p.category || "").toLowerCase().includes(q)
              )
            : state.projects;

          return h(
            "div",
            { className: "pcad-sb-wrap" },
            h(
              "div",
              { className: "pcad-sb-head" },
              h(
                "span",
                {
                  className: "pcad-sb-head-left",
                  onClick: () => setCollapsed((c) => !c),
                  title: collapsed ? "展开工作台" : "折叠工作台",
                },
                h("span", null, collapsed ? "▸" : "▾"),
                h("span", null, "工作台")
              ),
              h(
                "div",
                { className: "pcad-sb-actions" },
                h(
                  "button",
                  {
                    type: "button",
                    className: "pcad-sb-icon-btn",
                    title: "筛选零件/产品项目",
                    onClick: () => {
                      setCollapsed(false);
                      setShowSearch((s) => !s);
                    },
                  },
                  "⌕"
                ),
                h(
                  "button",
                  {
                    type: "button",
                    className: "pcad-sb-icon-btn",
                    title: "上传本地 3D 模型优化 (STEP / STL / OBJ / GLB)",
                    onClick: () => stageApi.openUploadModal(),
                  },
                  "⇪"
                ),
                h(
                  "button",
                  {
                    type: "button",
                    className: "pcad-sb-icon-btn",
                    title: "输入产品需求 / 新建模型",
                    onClick: () => stageApi.openView("control_room"),
                  },
                  "+"
                ),
                state.open
                  ? h(
                      "button",
                      {
                        type: "button",
                        className: "pcad-sb-icon-btn",
                        title: "收起中间工作台",
                        onClick: () => stageApi.close(),
                      },
                      "✕"
                    )
                  : null
              )
            ),
            !collapsed && showSearch
              ? h("input", {
                  className: "pcad-sb-search",
                  placeholder: "搜索产品或零件...",
                  value: query,
                  onChange: (e) => setQuery(e.target.value),
                })
              : null,
            !collapsed
              ? h(
                  "div",
                  { className: "pcad-sb-list" },
                  h(
                    "button",
                    {
                      type: "button",
                      className:
                        "pcad-sb-row" +
                        (state.open && state.activeView === "control_room" ? " active" : ""),
                      onClick: () => stageApi.openView("control_room"),
                      title: "打开控制室：输入产品需求并监控全部参数化模型",
                    },
                    h("span", { className: "pcad-sb-emoji" }, "🖥️"),
                    h("span", { className: "pcad-sb-title" }, "控制室"),
                    h("span", { className: "pcad-sb-dot " + (state.open ? "ready" : "") })
                  ),
                  ...filtered.map((proj) =>
                    h(
                      "button",
                      {
                        key: proj.id,
                        type: "button",
                        className:
                          "pcad-sb-row" +
                          (state.open && state.activeView === proj.id ? " active" : ""),
                        onClick: () => stageApi.openView(proj.id),
                        title: `${proj.name}${proj.category ? " · " + proj.category : ""}`,
                      },
                      h("span", { className: "pcad-sb-emoji" }, proj.emoji || "⚙️"),
                      h("span", { className: "pcad-sb-title" }, proj.name),
                      h("span", { className: "pcad-sb-dot " + (proj.status || "idle") })
                    )
                  )
                )
              : null
          );
        }

        ctx.inject(["slots"], (slotCtx) => {
          if (typeof slotCtx?.slots?.inject === "function" && typeof slotCtx?.slots?.register === "function") {
            slotCtx.slots.inject("sidebar.footer.action", () =>
              slotCtx.slots.register(
                {
                  name: "sidebar.footer.action",
                  id: "paramcad-worktable",
                  order: -10,
                },
                ParamCADSidebarSection
              )
            );
          }
        });
      }
    }

    exports.apply = apply;
    return module.exports;
  },
});
