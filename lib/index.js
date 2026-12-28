/**
 * DeepSeek Harness Plugin (Host Half): dsh-plugin-paramcad v2.1
 *
 * Works seamlessly in BOTH DeepSeek Harness Desktop App (Electron) AND `dsh web` AND `dsh headless`:
 *  1. Starts a lightweight persistent loopback server (default http://127.0.0.1:17580)
 *     serving the interactive ParamCAD Worktable (/paramcad/) and live-sync API (/paramcad-api/latest)
 *     with CORS enabled so Electron (file://), Desktop built-in browser pane, and external browsers
 *     NEVER hit ERR_CONNECTION_REFUSED!
 *  2. Also mounts /paramcad and /paramcad-api/latest onto DSH's `ctx.webServer` when present.
 *  3. Registers 4 native Agent CAD tools (`cad_build_model`, `cad_list_cases`, `cad_get_api_docs`, `cad_open_studio`)
 *     plus concise ECIP system prompt guidance.
 */
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildAndExportModel, inspectUploadedFile } from './cadEngine.js';
import { ECIP_API_DOCS } from './apiDocs.js';
import { BUILTIN_CASES } from './cases.js';
import { ECIPError } from './ecipApi.js';

export const name = 'paramcad';
export const inject = ['tools'];

const __dirname = dirname(fileURLToPath(import.meta.url));
const WEB_DIST_DIR = resolve(__dirname, '..', 'web-dist');
const DEFAULT_STUDIO_PORT = 17580;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.map': 'application/json',
};

const SYSTEM_PROMPT_GUIDANCE = `## Parametric 3D CAD & Mainstream CAD Modeling (ParamCAD Worktable Plugin)

You are the native AI modeling agent for the ParamCAD 3D Worktable embedded beside this chat (the user does NOT need a separate API key).
You have 6 native OpenCASCADE B-Rep parametric CAD modeling tools installed:
- \`cad_inspect_uploaded_model\`: Inspect a local 3D CAD/mesh file (.STEP/.STP/.STL/.OBJ/.GLB) that the user uploaded into the ParamCAD Worktable (file path, bounding box, volume, face/solid/part breakdown, and optimization goal). ALWAYS call this first when the user uploads a local model to optimize!
- \`cad_get_active_model\`: Inspect the exact 3D model currently open in the user's ParamCAD Worktable (name, current parameters, ECIP/Pipe code, bounding box). ALWAYS call this first when the user asks to modify "the current model / 当前模型 / 当前工具柜 / 这个零件"!
- \`cad_list_cases\`: Browse built-in industrial parametric templates (tool cabinet, heavy workbench, storage rack, control cabinet, flange, dev-board enclosure, L-bracket, stepped shaft, finned heatsink, socket cap screw, lofted transition duct, helical spring).
- \`cad_get_api_docs\`: Fetch the compact ECIP (Explicit Context Imperative Paradigm) + QL semantic selector + Sculta-Pipe API specification before writing custom CAD code.
- \`cad_build_model\`: Build a real analytical B-Rep 3D solid or multi-part assembly (in millimeters) — OR directly modify an uploaded \`.step\`/\`.stp\`/\`.stl\` via \`baseModelPath\` + \`load_uploaded_rsolid()\` — and export mainstream CAD-ready \`.step\` (ISO 10303-21 AP214 for SolidWorks / UG NX / Creo / CATIA / Fusion 360 / Inventor), SolidWorks VBA macro (\`.bas\`), SolidWorks global variable equations (\`.txt\`), watertight \`.stl\`, and 4-view HLR engineering drawing (\`.svg\`). Calling this AUTOMATICALLY live-updates the user's 3D ParamCAD Worktable!
- \`cad_open_studio\`: Get the live interactive 3D ParamCAD Worktable URL hosted by this plugin.

Workflow:
1. When the user uploads a local model for optimization, call \`cad_inspect_uploaded_model\` first. For \`.step/.stp\` files you can EITHER modify the exact B-Rep directly using \`baseModelPath\` + \`let model = load_uploaded_rsolid(); ...\` (e.g. cut lightening holes, add ribs/tabs, fillet/chamfer) OR reverse-engineer & reconstruct a fully parameterized editable assembly with named \`params\`. For \`.stl/.obj/.glb\` meshes, reconstruct an optimized, clean parametric B-Rep model matching the inspected dimensions and optimization goal.
2. If the user asks to tweak or inspect what is currently on screen, call \`cad_get_active_model\` first.
3. For standard products/parts (e.g., 工具柜, 工作台, 货架, 机柜, 法兰, 外壳), inspect \`cad_list_cases\` or write clean parameterized ECIP code (call \`cad_get_api_docs\` first if writing custom geometry).
4. Always express key dimensions as named parameters in \`params\` rather than magic numbers.
5. If \`cad_build_model\` returns an ECIP structured error (\`ErrCau / ErrLoc / CorrAct\`), fix the script according to \`CorrAct\` and retry automatically.
6. After a successful build, report the exported \`.step\` path, bounding box, volume, and confirm that the center 3D Worktable has synced live.`;

async function serveStudioAsset(subPath, res) {
  const cleanRel = subPath.replace(/^\/+/, '');
  const target = resolve(normalize(join(WEB_DIST_DIR, cleanRel || 'index.html')));
  if (target !== WEB_DIST_DIR && !target.startsWith(WEB_DIST_DIR + sep)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  try {
    const body = await readFile(target);
    const mime = MIME_TYPES[extname(target).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, {
      'content-type': mime,
      'access-control-allow-origin': '*',
    });
    res.end(body);
  } catch (err) {
    if (err.code === 'ENOENT' || err.code === 'EISDIR') {
      try {
        const indexHtml = await readFile(join(WEB_DIST_DIR, 'index.html'));
        res.writeHead(200, {
          'content-type': 'text/html; charset=utf-8',
          'access-control-allow-origin': '*',
        });
        res.end(indexHtml);
      } catch {
        res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
        res.end('ParamCAD Studio web-dist not found.');
      }
      return;
    }
    res.writeHead(500);
    res.end(String(err.message || err));
  }
}

function listenWithFallback(server, preferredPort) {
  return new Promise((resolvePort) => {
    const onError = (err) => {
      if (err?.code === 'EADDRINUSE' && preferredPort !== 0) {
        server.removeListener('error', onError);
        server.listen(0, '127.0.0.1', () => {
          const addr = server.address();
          resolvePort(typeof addr === 'object' && addr ? addr.port : 0);
        });
      } else {
        resolvePort(0);
      }
    };
    server.once('error', onError);
    server.listen(preferredPort, '127.0.0.1', () => {
      server.removeListener('error', onError);
      const addr = server.address();
      resolvePort(typeof addr === 'object' && addr ? addr.port : preferredPort);
    });
  });
}

export function apply(ctx, config = {}) {
  const rawPrefix = typeof config?.routePrefix === 'string' ? config.routePrefix.trim() : '';
  const routePrefix = rawPrefix.startsWith('/') ? (rawPrefix.replace(/\/+$/, '') || '/paramcad') : '/paramcad';
  const defaultSubdir = typeof config?.outputDir === 'string' && config.outputDir.trim() ? config.outputDir.trim() : 'cad_outputs';
  const rawPort = typeof config?.studioPort === 'number' ? config.studioPort : Number(config?.studioPort);
  const preferredPort = Number.isFinite(rawPort) && rawPort >= 0 ? rawPort : DEFAULT_STUDIO_PORT;

  // Shared live state pushed to embedded 3D Web Worktable + active model & uploaded local models for native DSH Agent
  let studioState = { version: 0, model: null };
  let activeWorkbenchModel = null;
  const uploadedModels = new Map(); // id -> { id, fileName, filePath, format, sizeBytes, metrics, partNames, optimizationGoal, uploadedAt }
  let latestUploadedModel = null;
  let activeWebServer = null;
  let standalonePort = 0;

  const readJsonBody = (req, maxBytes = 512 * 1024) =>
    new Promise((resolveBody) => {
      const chunks = [];
      let total = 0;
      let overflow = false;
      req.on('data', (chunk) => {
        total += chunk.length;
        if (total <= maxBytes) chunks.push(chunk);
        else overflow = true;
      });
      req.on('end', () => {
        if (overflow) {
          resolveBody({ __overflow: true });
          return;
        }
        try {
          resolveBody(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
        } catch {
          resolveBody({});
        }
      });
      req.on('error', () => resolveBody({}));
    });

  const handleHttp = async (req, res) => {
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'access-control-allow-origin': '*',
        'access-control-allow-methods': 'GET, HEAD, POST, OPTIONS',
        'access-control-allow-headers': 'content-type',
      });
      res.end();
      return true;
    }

    const parsed = new URL(req.url ?? '/', 'http://127.0.0.1');
    const p = parsed.pathname;

    if (p === '/paramcad-api/upload-model') {
      if (req.method !== 'POST') {
        res.writeHead(405, { 'access-control-allow-origin': '*' });
        res.end();
        return true;
      }
      const body = await readJsonBody(req, 45 * 1024 * 1024);
      if (body?.__overflow) {
        res.writeHead(413, { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*' });
        res.end(JSON.stringify({ ok: false, error: '上传文件过大（上限 32 MB）' }));
        return true;
      }
      const rawName = String(body?.fileName || 'uploaded_model.step');
      const safeFile = rawName.replace(/[\\/:*?"<>|]+/g, '_') || 'uploaded_model.step';
      const ext = extname(safeFile).replace(/^\./, '').toLowerCase() || String(body?.format || 'step').toLowerCase();
      const uploadId = String(body?.id || `upload_${Date.now()}`);
      const uploadDir = resolve(process.cwd(), 'cad_uploads');
      await mkdir(uploadDir, { recursive: true });
      const filePath = join(uploadDir, `${uploadId}_${safeFile}`);

      let sizeBytes = 0;
      let fileBuf = null;
      if (typeof body?.dataBase64 === 'string' && body.dataBase64.length > 0) {
        fileBuf = Buffer.from(body.dataBase64, 'base64');
        sizeBytes = fileBuf.length;
        await writeFile(filePath, fileBuf);
      }

      let serverMetrics = body?.metrics || null;
      let partNames = Array.isArray(body?.partNames) ? body.partNames : [];
      if (fileBuf && (ext === 'step' || ext === 'stp') && !serverMetrics) {
        try {
          const inspected = await inspectUploadedFile(filePath, fileBuf);
          if (inspected?.metrics) serverMetrics = inspected.metrics;
          if (inspected?.partNames?.length) partNames = inspected.partNames;
        } catch { /* fallback to client metrics */ }
      }

      const record = {
        id: uploadId,
        fileName: rawName,
        safeFileName: safeFile,
        filePath: fileBuf ? filePath : '',
        format: ext,
        sizeBytes,
        metrics: serverMetrics,
        partNames,
        optimizationGoal: String(body?.optimizationGoal || ''),
        uploadedAt: Date.now(),
      };
      uploadedModels.set(uploadId, record);
      latestUploadedModel = record;

      res.writeHead(200, {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
        'access-control-allow-origin': '*',
      });
      res.end(JSON.stringify({
        ok: true,
        id: record.id,
        fileName: record.fileName,
        filePath: record.filePath,
        fileUrl: `/paramcad-api/uploaded-file/${encodeURIComponent(record.id)}`,
        format: record.format,
        sizeBytes: record.sizeBytes,
      }));
      return true;
    }

    if (p.startsWith('/paramcad-api/uploaded-file/')) {
      const id = decodeURIComponent(p.slice('/paramcad-api/uploaded-file/'.length));
      const rec = uploadedModels.get(id) || (id === 'latest' ? latestUploadedModel : null);
      if (!rec || !rec.filePath) {
        res.writeHead(404, { 'access-control-allow-origin': '*' });
        res.end('Uploaded model not found');
        return true;
      }
      try {
        const data = await readFile(rec.filePath);
        res.writeHead(200, {
          'content-type': 'application/octet-stream',
          'cache-control': 'no-store',
          'access-control-allow-origin': '*',
        });
        res.end(data);
      } catch {
        res.writeHead(404, { 'access-control-allow-origin': '*' });
        res.end('File missing on disk');
      }
      return true;
    }

    if (p === '/paramcad-api/active-context') {
      if (req.method === 'POST') {
        const body = await readJsonBody(req);
        if (body && typeof body === 'object' && body.docName) {
          activeWorkbenchModel = {
            docName: String(body.docName),
            mode: String(body.mode || 'ecip'),
            params: Array.isArray(body.params) ? body.params : [],
            ecipCode: typeof body.ecipCode === 'string' ? body.ecipCode : '',
            pipeCode: typeof body.pipeCode === 'string' ? body.pipeCode : '',
            metrics: body.metrics || null,
            updatedAt: Date.now(),
          };
        }
        res.writeHead(200, {
          'content-type': 'application/json; charset=utf-8',
          'cache-control': 'no-store',
          'access-control-allow-origin': '*',
        });
        res.end(JSON.stringify({ ok: true }));
        return true;
      }
      res.writeHead(200, {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
        'access-control-allow-origin': '*',
      });
      res.end(JSON.stringify({ model: activeWorkbenchModel }));
      return true;
    }

    if (p === '/paramcad-api/latest' || p === '/paramcad-api/health') {
      res.writeHead(200, {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
        'access-control-allow-origin': '*',
      });
      res.end(JSON.stringify(p.endsWith('/health') ? { ok: true, port: standalonePort, routePrefix } : studioState));
      return true;
    }

    if (p === '/' || p === routePrefix) {
      res.writeHead(302, { location: `${routePrefix}/` });
      res.end();
      return true;
    }

    if (p.startsWith(`${routePrefix}/`)) {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.writeHead(405);
        res.end();
        return true;
      }
      const subPath = decodeURIComponent(p.slice(routePrefix.length));
      await serveStudioAsset(subPath, res);
      return true;
    }

    return false;
  };

  // 1. Always-on dedicated loopback HTTP server (guarantees Desktop App & built-in browser pane NEVER get ERR_CONNECTION_REFUSED)
  const standaloneServer = createServer(async (req, res) => {
    try {
      const handled = await handleHttp(req, res);
      if (!handled) {
        res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
      }
    } catch (err) {
      if (!res.headersSent) res.writeHead(500);
      res.end(String(err?.message || err));
    }
  });

  const serverReadyPromise = listenWithFallback(standaloneServer, preferredPort).then((port) => {
    standalonePort = port;
    return port;
  });

  if (typeof ctx.effect === 'function') {
    ctx.effect(() => () => {
      try {
        standaloneServer.closeAllConnections?.();
        standaloneServer.close();
      } catch { /* ignore */ }
      standalonePort = 0;
    }, 'paramcad: loopback studio server');
  }

  const getStudioUrl = async () => {
    await serverReadyPromise;
    if (standalonePort > 0) {
      return `http://127.0.0.1:${standalonePort}${routePrefix}/`;
    }
    if (activeWebServer && activeWebServer.port) {
      const host = activeWebServer.host === '0.0.0.0' ? '127.0.0.1' : activeWebServer.host;
      return `http://${host}:${activeWebServer.port}${routePrefix}/`;
    }
    return '';
  };

  // 2. Also attach to DSH's own WebServer when available (`dsh web` & Desktop host webserver)
  ctx.inject(['webServer'], (webCtx) => {
    activeWebServer = webCtx.webServer;

    // DSH 0.3+ runs a cross-site fence (`webserver/authorize`) even on anonymous routes.
    // Allow read-only GET/HEAD requests to our static studio & status endpoints from
    // Electron (`dsh-app://app`) / iframes while keeping DSH's trusted-host check intact.
    if (typeof webCtx.on === 'function') {
      try {
        webCtx.effect(
          () =>
            webCtx.on(
              'webserver/authorize',
              (request, policy) => {
                if (policy !== 'anonymous' || !request || typeof request !== 'object') return undefined;
                const method = String(request.method ?? 'GET').toUpperCase();
                let pathname = '';
                try {
                  pathname =
                    request.url instanceof URL
                      ? request.url.pathname
                      : new URL(String(request.url ?? ''), 'http://127.0.0.1').pathname;
                } catch {
                  return undefined;
                }
                const isReadOurs =
                  (method === 'GET' || method === 'HEAD') &&
                  (pathname === routePrefix ||
                    pathname.startsWith(`${routePrefix}/`) ||
                    pathname === '/paramcad-api/latest' ||
                    pathname === '/paramcad-api/health' ||
                    pathname === '/paramcad-api/active-context' ||
                    pathname.startsWith('/paramcad-api/uploaded-file/'));
                const isContextPost =
                  method === 'POST' &&
                  (pathname === '/paramcad-api/active-context' || pathname === '/paramcad-api/upload-model');
                if (!isReadOurs && !isContextPost) return undefined;
                let connection;
                try {
                  connection = typeof webCtx.get === 'function' ? webCtx.get('connection') : undefined;
                } catch { /* ignore */ }
                if (typeof connection?.isTrustedRequest === 'function') {
                  const headers = { ...(request.headers || {}) };
                  delete headers['sec-fetch-site'];
                  delete headers['origin'];
                  delete headers['referer'];
                  if (!connection.isTrustedRequest({ ...request, headers })) return undefined;
                }
                return { kind: 'allow' };
              },
              true
            ),
          'paramcad: DSH 0.3 desktop iframe authorize'
        );
      } catch { /* older DSH without webserver/authorize */ }
    }

    webCtx.effect(
      () =>
        webCtx.webServer.register({
          kind: 'exact',
          path: '/paramcad-api/latest',
          auth: 'anonymous',
          handler: async (req, res) => {
            await handleHttp(req, res);
          },
        }),
      'paramcad: latest model API'
    );

    webCtx.effect(
      () =>
        webCtx.webServer.register({
          kind: 'exact',
          path: '/paramcad-api/health',
          auth: 'anonymous',
          handler: async (req, res) => {
            await handleHttp(req, res);
          },
        }),
      'paramcad: health API'
    );

    webCtx.effect(
      () =>
        webCtx.webServer.register({
          kind: 'exact',
          path: '/paramcad-api/active-context',
          auth: 'anonymous',
          handler: async (req, res) => {
            await handleHttp(req, res);
          },
        }),
      'paramcad: active model context API'
    );

    webCtx.effect(
      () =>
        webCtx.webServer.register({
          kind: 'exact',
          path: '/paramcad-api/upload-model',
          auth: 'anonymous',
          handler: async (req, res) => {
            await handleHttp(req, res);
          },
        }),
      'paramcad: upload local model API'
    );

    webCtx.effect(
      () =>
        webCtx.webServer.register({
          kind: 'prefix',
          path: '/paramcad-api/uploaded-file',
          auth: 'anonymous',
          handler: async (req, res) => {
            await handleHttp(req, res);
          },
        }),
      'paramcad: serve uploaded model file'
    );

    webCtx.effect(
      () =>
        webCtx.webServer.register({
          kind: 'prefix',
          path: routePrefix,
          auth: 'anonymous',
          handler: async (req, res) => {
            await handleHttp(req, res);
          },
        }),
      'paramcad: 3D web studio'
    );

    webCtx.effect(() => () => {
      activeWebServer = null;
    });
  });

  // 3. Optional System Prompt integration
  ctx.inject(['systemPrompt'], (promptCtx) => {
    promptCtx.systemPrompt.section({
      name: 'tool:paramcad',
      order: 160,
      text: SYSTEM_PROMPT_GUIDANCE,
    });
  });

  // 4. Register 4 Native Agent Tools on `ctx.tools`

  // Tool 1: cad_build_model
  ctx.tools.register({
    name: 'cad_build_model',
    description:
      'Build a parametric 3D B-Rep CAD solid using OpenCASCADE WASM (ECIP JavaScript, Sculta-Pipe, or built-in caseId) and export SolidWorks-compatible STEP AP214 (.step), SolidWorks VBA macro (.bas), Equations (.txt), watertight STL (.stl), and 4-view engineering blueprint (.svg). Units are millimeters.',
    parameters: {
      type: 'object',
      additionalProperties: true,
      properties: {
        name: {
          type: 'string',
          description: 'Part name used for output filenames (e.g. "flange_8hole", "pi_enclosure").',
        },
        caseId: {
          type: 'string',
          description: 'Optional built-in case ID from cad_list_cases (e.g. "flange_8hole", "devboard_enclosure", "l_bracket_rib").',
        },
        mode: {
          type: 'string',
          enum: ['ecip', 'pipe'],
          description: 'Script dialect: "ecip" (explicit imperative CAD API, default) or "pipe" (Sculta-Pipe pipeline syntax).',
        },
        code: {
          type: 'string',
          description: 'Executable ECIP JavaScript (ending with `return model;`) or Sculta-Pipe string. Optional when caseId is provided.',
        },
        params: {
          type: 'object',
          additionalProperties: true,
          description: 'Named numeric parameters in mm injected into the CAD script, e.g. { "d_out": 120, "d_in": 46, "hole_n": 8 }.',
        },
        formats: {
          type: 'array',
          items: { type: 'string', enum: ['step', 'vba', 'equations', 'stl', 'svg'] },
          description: 'Export formats to write to disk. Defaults to ["step", "vba", "equations", "stl", "svg"].',
        },
        outputDir: {
          type: 'string',
          description: 'Optional output directory path. Defaults to `<workspace>/cad_outputs`.',
        },
        baseModelPath: {
          type: 'string',
          description: 'Optional local STEP/STP/STL path (from cad_inspect_uploaded_model) to load via load_uploaded_rsolid() inside ECIP for direct B-Rep modification.',
        },
      },
      required: ['name'],
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: true,
        properties: {
          name: { type: 'string' },
          metrics: { type: 'object', additionalProperties: true },
          exportedFiles: { type: 'object', additionalProperties: true },
          studioUrl: { type: 'string' },
        },
      },
      render: (_args, value) => {
        const m = value.metrics || {};
        const b = m.bboxMm || {};
        const files = Object.entries(value.exportedFiles || {})
          .map(([k, p]) => `- ${k.toUpperCase()}: ${p}`)
          .join('\n');
        const lines = [
          `Built B-Rep solid "${value.name}" (${m.watertight ? 'Watertight Solid OK' : 'Open Shell'}, ${m.buildMs} ms)`,
          `Bounding Box: ${b.x} × ${b.y} × ${b.z} mm | Volume: ${m.volumeCm3} cm³ | Surface Area: ${m.surfaceAreaMm2} mm² | Topology: ${m.faceCount} faces, ${m.edgeCount} edges`,
          `Exported Files:\n${files}`,
        ];
        if (value.studioUrl) {
          lines.push(`Interactive 3D ParamCAD Worktable (live synced): ${value.studioUrl}`);
        }
        return [{ type: 'text', text: lines.join('\n\n') }];
      },
    },
    async execute(args, exec) {
      if (exec?.signal?.aborted) throw new Error('CAD build aborted');
      const baseDir = exec?.agent?.cwd || process.cwd();
      const targetDir = args.outputDir ? resolve(baseDir, args.outputDir) : join(baseDir, defaultSubdir);

      try {
        const resolvedBasePath =
          args.baseModelPath ||
          (typeof args.code === 'string' && args.code.includes('load_uploaded_rsolid') && latestUploadedModel?.filePath
            ? latestUploadedModel.filePath
            : undefined);
        const matchedUpload =
          resolvedBasePath
            ? [...uploadedModels.values()].find((u) => u.filePath === resolvedBasePath) || latestUploadedModel
            : null;

        const result = await buildAndExportModel({
          name: args.name || 'ParamCAD_Part',
          caseId: args.caseId,
          mode: args.mode || 'ecip',
          code: args.code,
          params: args.params,
          formats: args.formats || ['step', 'vba', 'equations', 'stl', 'svg'],
          outputDir: targetDir,
          baseModelPath: resolvedBasePath,
        });

        studioState = {
          version: studioState.version + 1,
          model: {
            docName: result.name,
            mode: result.mode,
            params: result.params,
            features: [],
            ecipCode: result.ecipCode,
            pipeCode: result.pipeCode,
            ...(matchedUpload && result.ecipCode.includes('load_uploaded_rsolid')
              ? {
                  uploadedId: matchedUpload.id,
                  uploadedFileUrl: `/paramcad-api/uploaded-file/${encodeURIComponent(matchedUpload.id)}`,
                  uploadedFileName: matchedUpload.fileName,
                }
              : {}),
          },
        };

        const studioUrl = await getStudioUrl();
        return {
          name: result.name,
          metrics: result.metrics,
          exportedFiles: result.exportedFiles,
          studioUrl,
        };
      } catch (err) {
        if (err instanceof ECIPError) {
          throw new Error(
            `ECIP Geometry Error\nErrCau: ${err.ErrCau}\nErrLoc: ${err.ErrLoc}\nCorrAct: ${err.CorrAct}`
          );
        }
        throw err;
      }
    },
    presentCall: (args) => ({
      card: 'generic',
      title: `ParamCAD Build: ${args?.name || args?.caseId || '3D Part'}`,
      kind: 'other',
      rawInput: args,
    }),
  });

  // Tool 2: cad_list_cases
  ctx.tools.register({
    name: 'cad_list_cases',
    description:
      'List built-in parametric industrial CAD templates in the knowledge base (flange, enclosure, L-bracket, stepped shaft, heatsink, socket screw, loft duct, helical spring) with their parameters and optional starter code.',
    parameters: {
      type: 'object',
      additionalProperties: true,
      properties: {
        includeCode: {
          type: 'boolean',
          description: 'Set true to include full ECIP code for each case.',
        },
      },
    },
    isConcurrencySafe: () => true,
    output: {
      schema: {
        type: 'object',
        additionalProperties: true,
        properties: {
          cases: { type: 'array', items: { type: 'object', additionalProperties: true } },
        },
      },
      render: (_args, value) => {
        const text = (value.cases || [])
          .map((c) => {
            const pStr = (c.params || []).map((p) => `${p.key}=${p.value}${p.unit || 'mm'}`).join(', ');
            return `• ${c.id} — ${c.name} [${c.category}]\n  Params: ${pStr}\n  ${c.description}${c.ecipCode ? `\n\`\`\`js\n${c.ecipCode}\n\`\`\`` : ''}`;
          })
          .join('\n\n');
        return [{ type: 'text', text }];
      },
    },
    async execute(args) {
      const includeCode = Boolean(args?.includeCode);
      return {
        cases: BUILTIN_CASES.map((c) => ({
          id: c.id,
          name: c.name,
          category: c.category,
          description: c.description,
          params: c.params.map((p) => ({ key: p.key, label: p.label, value: p.value, unit: p.unit })),
          ...(includeCode ? { ecipCode: c.ecipCode, pipeCode: c.pipeCode } : {}),
        })),
      };
    },
    presentCall: () => ({
      card: 'generic',
      title: 'List ParamCAD Templates',
      kind: 'other',
    }),
  });

  // Tool 3: cad_get_api_docs
  ctx.tools.register({
    name: 'cad_get_api_docs',
    description:
      'Return the compact ECIP (SimpleCADAPI) + QL semantic selector + Sculta-Pipe API specification for writing parametric B-Rep CAD scripts.',
    parameters: {
      type: 'object',
      additionalProperties: true,
      properties: {},
    },
    isConcurrencySafe: () => true,
    output: {
      schema: {
        type: 'object',
        additionalProperties: true,
        properties: {
          docs: { type: 'string' },
        },
      },
      render: (_args, value) => [{ type: 'text', text: value.docs }],
    },
    async execute() {
      const pipeNote = `\n## Sculta-Pipe Concise Syntax (mode: "pipe")\nExample:\n  rbox(80, 50, 22, 5) | shell("top", 2.5) | hole_grid(4.5, 2, 2, 60, 32) | chamfer("top", 0.6)\nVerbs: box, rbox, cyl, tube, sphere, cone, poly, slot, fillet, bevel, chamfer, shell, hole, hole_grid, hole_circle, add_box, cut_box, add_cyl, cut_cyl, translate, rotate, mirror, pattern_linear, pattern_radial.\n`;
      return { docs: ECIP_API_DOCS + pipeNote };
    },
    presentCall: () => ({
      card: 'generic',
      title: 'Load ECIP CAD API Docs',
      kind: 'other',
    }),
  });

  // Tool 6: cad_inspect_uploaded_model (inspect local STEP/STP/STL/OBJ/GLB uploaded by the user for optimization!)
  ctx.tools.register({
    name: 'cad_inspect_uploaded_model',
    description:
      'Inspect a local 3D CAD/mesh model (.step/.stp/.stl/.obj/.glb) uploaded by the user into ParamCAD Worktable (or pass a local filePath directly). Returns exact bounding box, volume, face/solid/part breakdown, filePath, and optimization goal.',
    parameters: {
      type: 'object',
      additionalProperties: true,
      properties: {
        uploadId: {
          type: 'string',
          description: 'Optional uploadId. Omit to inspect the most recently uploaded local model.',
        },
        filePath: {
          type: 'string',
          description: 'Optional absolute path to a local STEP/STP/STL file on disk to inspect directly.',
        },
      },
    },
    isConcurrencySafe: () => true,
    output: {
      schema: {
        type: 'object',
        additionalProperties: true,
        properties: {
          found: { type: 'boolean' },
          upload: { type: 'object', additionalProperties: true },
        },
      },
      render: (_args, value) => {
        if (!value?.found || !value.upload) {
          return [{ type: 'text', text: 'No local uploaded 3D model found yet. Ask the user to click "上传模型" in ParamCAD Worktable or provide a local file path.' }];
        }
        const u = value.upload;
        const m = u.metrics || {};
        const bb = m.bboxMm || m.bbox || {};
        const lines = [
          `Uploaded Model: ${u.fileName} (.${String(u.format || '').toUpperCase()}, ${Math.round((u.sizeBytes || 0) / 1024)} KB)`,
          u.filePath ? `Local File Path: ${u.filePath}` : '',
          bb.x !== undefined ? `Bounding Box: ${bb.x} × ${bb.y} × ${bb.z} mm` : '',
          m.volumeCm3 !== undefined ? `Volume: ${m.volumeCm3} cm³ | Faces/Tris: ${m.faceCount ?? m.triangleCount ?? '--'} | Solids/Parts: ${m.solidCount ?? m.partCount ?? 1} | Watertight: ${m.watertight ? 'YES' : 'NO/MESH'}` : '',
          u.partNames?.length ? `Detected Sub-Parts (${u.partNames.length}): ${u.partNames.join(', ')}` : '',
          u.optimizationGoal ? `User Optimization Goal: ${u.optimizationGoal}` : '',
          u.format === 'step' || u.format === 'stp'
            ? `Editing Tip: You can directly modify this B-Rep solid in cad_build_model by setting baseModelPath="${u.filePath}" and starting ECIP code with \`let model = load_uploaded_rsolid();\`, OR reverse-engineer a fully parametric ECIP/assembly replacement with named \`params\`.`
            : `Editing Tip: This is a mesh file (.${u.format}). Reconstruct an optimized, clean parametric B-Rep model via cad_build_model using the inspected dimensions and optimization goal.`,
        ].filter(Boolean);
        return [{ type: 'text', text: lines.join('\n') }];
      },
    },
    async execute(args) {
      if (args?.filePath) {
        const abs = resolve(String(args.filePath));
        const inspected = await inspectUploadedFile(abs);
        return {
          found: true,
          upload: {
            id: 'direct_file',
            fileName: abs.split(/[\\/]/).pop(),
            filePath: abs,
            format: inspected.format,
            metrics: inspected.metrics || null,
            partNames: inspected.partNames || [],
            optimizationGoal: '',
          },
        };
      }
      const rec = (args?.uploadId && uploadedModels.get(args.uploadId)) || latestUploadedModel;
      if (!rec) return { found: false, upload: null };
      return { found: true, upload: rec };
    },
    presentCall: () => ({
      card: 'generic',
      title: 'Inspect Uploaded Local 3D Model',
      kind: 'other',
    }),
  });

  // Tool 5: cad_get_active_model (lets native DSH Chat inspect & edit whatever model is currently open in the Worktable!)
  ctx.tools.register({
    name: 'cad_get_active_model',
    description:
      'Get the exact 3D parametric model currently open in the user\'s ParamCAD Worktable (name, parameters, ECIP/Pipe script, and bounding box/volume metrics) so you can modify it directly and rebuild with cad_build_model.',
    parameters: {
      type: 'object',
      additionalProperties: true,
      properties: {},
    },
    isConcurrencySafe: () => true,
    output: {
      schema: {
        type: 'object',
        additionalProperties: true,
        properties: {
          hasActiveModel: { type: 'boolean' },
          model: { type: 'object', additionalProperties: true },
        },
      },
      render: (_args, value) => {
        if (!value?.hasActiveModel || !value.model) {
          return [{ type: 'text', text: 'No specific 3D model is currently open in ParamCAD Worktable (user is on Control Room). You can call cad_list_cases or cad_build_model to create a new product.' }];
        }
        const m = value.model;
        const pStr = (m.params || []).map((p) => `${p.key}=${p.value}${p.unit || 'mm'} (${p.label || ''})`).join(', ');
        const lines = [
          `Active Worktable Model: "${m.docName}" (mode: ${m.mode})`,
          `Current Parameters: ${pStr || '(none)'}`,
          m.ecipCode ? `ECIP Code:\n\`\`\`js\n${m.ecipCode}\n\`\`\`` : '',
          m.pipeCode && m.mode === 'pipe' ? `Pipe Code:\n\`\`\`\n${m.pipeCode}\n\`\`\`` : '',
        ].filter(Boolean);
        return [{ type: 'text', text: lines.join('\n\n') }];
      },
    },
    async execute() {
      const m = activeWorkbenchModel || studioState.model;
      if (!m) return { hasActiveModel: false, model: null };
      return { hasActiveModel: true, model: m };
    },
    presentCall: () => ({
      card: 'generic',
      title: 'Inspect Active ParamCAD Model',
      kind: 'other',
    }),
  });

  // Tool 4: cad_open_studio
  ctx.tools.register({
    name: 'cad_open_studio',
    description:
      'Return the live URL of the interactive 3D ParamCAD Worktable hosted inside DeepSeek Harness, where the user can inspect the model, slice cross-sections, drag parameter sliders, and download SolidWorks STEP/VBA files.',
    parameters: {
      type: 'object',
      additionalProperties: true,
      properties: {},
    },
    isConcurrencySafe: () => true,
    output: {
      schema: {
        type: 'object',
        additionalProperties: true,
        properties: {
          url: { type: 'string' },
          available: { type: 'boolean' },
          currentPart: { type: 'string' },
        },
      },
      render: (_args, value) => [
        {
          type: 'text',
          text: value.available
            ? `ParamCAD 3D Worktable is live at: ${value.url}${value.currentPart ? ` (synced model: ${value.currentPart})` : ''}\nTip: You can also press Alt+C or click the bottom-right "ParamCAD 工作台" button inside DeepSeek Harness.`
            : 'ParamCAD Worktable server is starting up. Please retry in a moment.',
        },
      ],
    },
    async execute() {
      const url = await getStudioUrl();
      return {
        url: url || '',
        available: Boolean(url),
        currentPart: studioState.model?.docName || '',
      };
    },
    presentCall: () => ({
      card: 'generic',
      title: 'Open ParamCAD 3D Worktable',
      kind: 'other',
    }),
  });
}
