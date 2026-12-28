/**
 * Node.js OpenCASCADE WASM Parametric B-Rep Engine for DeepSeek Harness Plugin
 * Executes ECIP / Sculta-Pipe scripts, validates watertight B-Rep geometry,
 * and writes SolidWorks STEP AP214, SolidWorks VBA Macro (.bas), Equations (.txt),
 * STL, and 4-View HLR Blueprint SVG directly to disk.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, extname, join, resolve } from 'node:path';
import * as replicad from 'replicad';
import opencascade from 'replicad-opencascadejs';
import { createECIPEnvironment, ECIPError, TaggedSolid, unwrapShape, isAssembly } from './ecipApi.js';
import { transpilePipeToECIP } from './pipeTranspiler.js';
import { generateSolidWorksEquations, generateSolidWorksMacro } from './solidworksExporter.js';
import { BUILTIN_CASES } from './cases.js';

const require = createRequire(import.meta.url);

let initPromise = null;

export async function ensureKernelReady() {
  if (!initPromise) {
    initPromise = (async () => {
      const ocPkgDir = dirname(require.resolve('replicad-opencascadejs/package.json'));
      const wasmPath = join(ocPkgDir, 'dist', 'replicad_single.wasm');
      const OC = await opencascade({ locateFile: () => wasmPath });
      replicad.setOC(OC);
      return OC;
    })();
  }
  return initPromise;
}

function buildBlueprintSVG(shape, docName) {
  const bb = shape.boundingBox;
  const dx = (bb.bounds[1][0] - bb.bounds[0][0]).toFixed(1);
  const dy = (bb.bounds[1][1] - bb.bounds[0][1]).toFixed(1);
  const dz = (bb.bounds[1][2] - bb.bounds[0][2]).toFixed(1);

  const views = [
    { label: `FRONT VIEW (X=${dx} × Z=${dz} mm)`, proj: 'front', cellX: 40, cellY: 60 },
    { label: `RIGHT VIEW (Y=${dy} × Z=${dz} mm)`, proj: 'right', cellX: 500, cellY: 60 },
    { label: `TOP VIEW (X=${dx} × Y=${dy} mm)`, proj: 'top', cellX: 40, cellY: 360 },
    { label: `ISOMETRIC B-REP VIEW`, proj: 'iso', cellX: 500, cellY: 360 },
  ];

  const flattenPaths = (d) => {
    if (!d) return [];
    const raw = d.toSVGPaths();
    return Array.isArray(raw) ? raw.flat(Infinity).filter(Boolean) : [];
  };

  const cellW = 420;
  const cellH = 260;

  const panels = views.map((v) => {
    let visPaths = [];
    let hidPaths = [];
    let vb = '-50 -50 100 100';
    try {
      const cam =
        v.proj === 'iso'
          ? new replicad.ProjectionCamera([0, 0, 0], [1, -1, 0.85])
          : v.proj;
      const { visible, hidden } = replicad.drawProjection(shape, cam);
      visPaths = flattenPaths(visible);
      hidPaths = flattenPaths(hidden);
      if (visible && typeof visible.toSVGViewBox === 'function') {
        vb = visible.toSVGViewBox(6);
      }
    } catch { /* ignore */ }

    return `
      <g transform="translate(${v.cellX}, ${v.cellY})">
        <rect x="0" y="0" width="${cellW}" height="${cellH}" fill="#0f172a" stroke="#334155" stroke-width="1" rx="4"/>
        <text x="12" y="20" fill="#94a3b8" font-family="monospace" font-size="11" font-weight="bold">${v.label}</text>
        <svg x="10" y="28" width="${cellW - 20}" height="${cellH - 38}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet">
          <g>
            ${hidPaths.map((p) => `<path d="${p}" fill="none" stroke="#475569" stroke-width="0.6" stroke-dasharray="3,2" vector-effect="non-scaling-stroke"/>`).join('')}
            ${visPaths.map((p) => `<path d="${p}" fill="none" stroke="#38bdf8" stroke-width="1.4" vector-effect="non-scaling-stroke"/>`).join('')}
          </g>
        </svg>
      </g>
    `;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="960" height="680" viewBox="0 0 960 680">
  <rect width="960" height="680" fill="#090d14"/>
  <rect x="16" y="16" width="928" height="648" fill="none" stroke="#475569" stroke-width="1.5"/>
  <text x="40" y="42" fill="#f1f5f9" font-family="monospace" font-size="15" font-weight="bold">PARAMCAD STUDIO · ENGINEERING DRAWING — ${docName}</text>
  <text x="920" y="42" text-anchor="end" fill="#38bdf8" font-family="monospace" font-size="12">UNITS: MM | BBOX: ${dx} × ${dy} × ${dz} mm</text>
  ${panels.join('\n')}
</svg>`;
}

function normalizeParams(rawParams) {
  if (!rawParams) return [];
  if (Array.isArray(rawParams)) {
    return rawParams.map((p) => ({
      key: String(p.key).replace(/[^a-zA-Z0-9_]/g, '_'),
      label: p.label || p.key,
      value: Number(p.value),
      min: Number(p.min ?? Math.max(0.5, Number(p.value) * 0.4)),
      max: Number(p.max ?? Math.max(100, Number(p.value) * 2)),
      step: Number(p.step ?? 1),
      unit: p.unit || 'mm',
    }));
  }
  if (typeof rawParams === 'object') {
    return Object.entries(rawParams).map(([k, v]) => {
      const num = Number(v);
      return {
        key: String(k).replace(/[^a-zA-Z0-9_]/g, '_'),
        label: k,
        value: num,
        min: Math.max(0.5, Number((num * 0.4).toFixed(2))),
        max: Math.max(100, Number((num * 2).toFixed(2))),
        step: num < 10 ? 0.5 : 1,
        unit: 'mm',
      };
    });
  }
  return [];
}

function extractStepPartNamesFromBuf(buf) {
  try {
    const sample = buf.subarray(0, Math.min(buf.length, 2 * 1024 * 1024)).toString('utf8');
    const names = new Set();
    const reSolid = /MANIFOLD_SOLID_BREP\s*\(\s*'([^']+)'/gi;
    let m;
    while ((m = reSolid.exec(sample)) !== null) {
      const n = m[1].trim();
      if (n && n.toLowerCase() !== 'none' && n !== 'Open CASCADE STEP translator') names.add(n);
    }
    if (names.size === 0) {
      const reProd = /PRODUCT\s*\(\s*'([^']+)'/gi;
      while ((m = reProd.exec(sample)) !== null) {
        const n = m[1].trim();
        if (n && n.toLowerCase() !== 'none') names.add(n);
      }
    }
    return [...names].slice(0, 64);
  } catch {
    return [];
  }
}

export async function inspectUploadedFile(filePath, fileBuffer = null) {
  await ensureKernelReady();
  const buf = fileBuffer || (await readFile(filePath));
  const ext = extname(filePath).replace(/^\./, '').toLowerCase();
  if (ext !== 'step' && ext !== 'stp' && ext !== 'stl') {
    return { supportedBRep: false, format: ext };
  }
  const blob = new Blob([buf]);
  const shape = ext === 'stl' ? await replicad.importSTL(blob) : await replicad.importSTEP(blob);
  if (!shape) throw new Error(`Failed to parse ${ext.toUpperCase()} geometry`);
  const bb = shape.boundingBox;
  const [minX, minY, minZ] = bb.bounds[0];
  const [maxX, maxY, maxZ] = bb.bounds[1];
  let volumeMm3 = 0;
  let surfaceAreaMm2 = 0;
  try { volumeMm3 = replicad.measureVolume(shape); } catch {}
  try { surfaceAreaMm2 = replicad.measureArea(shape); } catch {}
  const faces = shape.faces || [];
  let planarFaces = 0;
  let cylindricalFaces = 0;
  for (const f of faces) {
    const g = String(f.geomType || '');
    if (g === 'PLANE') planarFaces++;
    else if (g === 'CYLINDER') cylindricalFaces++;
  }
  const partNames = ext === 'step' || ext === 'stp' ? extractStepPartNamesFromBuf(buf) : [];
  return {
    supportedBRep: true,
    format: ext,
    partNames,
    metrics: {
      bboxMm: {
        x: Number((maxX - minX).toFixed(2)),
        y: Number((maxY - minY).toFixed(2)),
        z: Number((maxZ - minZ).toFixed(2)),
        min: [Number(minX.toFixed(2)), Number(minY.toFixed(2)), Number(minZ.toFixed(2))],
        max: [Number(maxX.toFixed(2)), Number(maxY.toFixed(2)), Number(maxZ.toFixed(2))],
      },
      volumeCm3: Number((volumeMm3 / 1000).toFixed(3)),
      surfaceAreaMm2: Number(surfaceAreaMm2.toFixed(2)),
      faceCount: faces.length,
      planarFaces,
      cylindricalFaces,
      edgeCount: (shape.edges || []).length,
      solidCount: (shape.solids || []).length,
      watertight: (shape.solids || []).length > 0 && volumeMm3 > 0,
    },
  };
}

/**
 * Build a parametric B-Rep CAD model and export requested SolidWorks/CAD artifacts
 */
export async function buildAndExportModel({
  name = 'ParamCAD_Part',
  caseId,
  mode = 'ecip',
  code,
  params: inputParams,
  formats = ['step', 'vba', 'equations', 'stl', 'svg'],
  outputDir,
  baseModelPath,
}) {
  await ensureKernelReady();
  const t0 = performance.now();

  let effectiveMode = mode;
  let effectiveCode = code || '';
  let paramList = normalizeParams(inputParams);

  // Allow building directly from a built-in case ID with optional parameter overrides
  if (caseId) {
    const found = BUILTIN_CASES.find((c) => c.id === caseId);
    if (!found) {
      throw new ECIPError(
        `Unknown built-in caseId "${caseId}".`,
        'cad_build_model',
        `Call cad_list_cases first. Available IDs: ${BUILTIN_CASES.map((c) => c.id).join(', ')}.`
      );
    }
    const overrides = {};
    for (const p of paramList) overrides[p.key] = p.value;
    paramList = found.params.map((p) => ({
      ...p,
      value: overrides[p.key] !== undefined ? overrides[p.key] : p.value,
    }));
    effectiveCode = code || found.ecipCode;
    effectiveMode = 'ecip';
  }

  if (!effectiveCode.trim()) {
    throw new ECIPError(
      'Missing CAD modeling script (`code`) or `caseId`.',
      'cad_build_model',
      'Pass either `code` (ECIP JavaScript or Sculta-Pipe) or a `caseId` from cad_list_cases.'
    );
  }

  const ecipCode = effectiveMode === 'pipe' ? transpilePipeToECIP(effectiveCode) : effectiveCode;

  // Optionally load an uploaded STEP/STL base model if requested or referenced via load_uploaded_rsolid()
  let loadedBaseShape = null;
  if (baseModelPath && (ecipCode.includes('load_uploaded_rsolid') || baseModelPath)) {
    try {
      const ext = extname(baseModelPath).replace(/^\./, '').toLowerCase();
      if (ext === 'step' || ext === 'stp' || ext === 'stl') {
        const buf = await readFile(baseModelPath);
        const blob = new Blob([buf]);
        loadedBaseShape = ext === 'stl' ? await replicad.importSTL(blob) : await replicad.importSTEP(blob);
      }
    } catch (err) {
      if (ecipCode.includes('load_uploaded_rsolid')) {
        throw new ECIPError(
          `Failed to load baseModelPath "${baseModelPath}": ${err?.message || err}`,
          'load_uploaded_rsolid',
          'Pass a valid STEP/STP/STL file path from cad_inspect_uploaded_model or reconstruct parametrically.'
        );
      }
    }
  }

  const env = createECIPEnvironment();
  const load_uploaded_rsolid = () => {
    if (!loadedBaseShape) {
      throw new ECIPError(
        'No uploaded B-Rep model loaded for load_uploaded_rsolid().',
        'load_uploaded_rsolid',
        'Pass `baseModelPath` from cad_inspect_uploaded_model when modifying an uploaded STEP/STL model.'
      );
    }
    return new TaggedSolid(loadedBaseShape.clone(), { name: 'Uploaded_Base', tags: ['uploaded_base'] });
  };

  const paramMap = {};
  for (const p of paramList) paramMap[p.key] = Number(p.value);

  const scopeKeys = [...Object.keys(env.api), 'load_uploaded_rsolid', 'params', ...Object.keys(paramMap)];
  const scopeVals = [...Object.values(env.api), load_uploaded_rsolid, paramMap, ...Object.values(paramMap)];

  const fn = new Function(...scopeKeys, `"use strict";\n${ecipCode}`);
  const result = fn(...scopeVals);

  let rawParts = [];
  if (isAssembly(result)) {
    rawParts = result.parts.map((pt, i) => ({
      name: pt.name || `Part_${i + 1}`,
      shape: unwrapShape(pt.shape, `Assembly.parts[${i}]`),
      color: pt.color || '#94a3b8',
      material: pt.material || '结构件',
    }));
  } else {
    rawParts = [
      {
        name: name || 'Main_Body',
        shape: unwrapShape(result, 'Script Return Value'),
        color: null,
        material: '主体零件',
      },
    ];
  }

  const rawShape =
    rawParts.length === 1
      ? rawParts[0].shape
      : replicad.makeCompound(rawParts.map((p) => p.shape.clone()));

  const bb = rawShape.boundingBox;
  const [minX, minY, minZ] = bb.bounds[0];
  const [maxX, maxY, maxZ] = bb.bounds[1];
  let volumeMm3 = 0;
  let surfaceAreaMm2 = 0;
  let faceCount = 0;
  let edgeCount = 0;
  let solidCount = 0;
  const bomRows = [];

  for (const pt of rawParts) {
    let v = 0, a = 0;
    try { v = replicad.measureVolume(pt.shape); } catch {}
    try { a = replicad.measureArea(pt.shape); } catch {}
    const pbb = pt.shape.boundingBox;
    const dx = Number((pbb.bounds[1][0] - pbb.bounds[0][0]).toFixed(1));
    const dy = Number((pbb.bounds[1][1] - pbb.bounds[0][1]).toFixed(1));
    const dz = Number((pbb.bounds[1][2] - pbb.bounds[0][2]).toFixed(1));
    const fc = pt.shape.faces.length;
    volumeMm3 += v;
    surfaceAreaMm2 += a;
    faceCount += fc;
    edgeCount += pt.shape.edges.length;
    solidCount += pt.shape.solids.length;
    bomRows.push({ name: pt.name, material: pt.material, bbox: `${dx}x${dy}x${dz}`, volumeCm3: Number((v / 1000).toFixed(2)), faceCount: fc });
  }
  const watertight = solidCount > 0 && volumeMm3 > 0;

  const safeName = String(name || 'ParamCAD_Part').replace(/[\\/:*?"<>|\s]+/g, '_') || 'ParamCAD_Part';
  const targetDir = resolve(outputDir || join(process.cwd(), 'cad_outputs'));
  await mkdir(targetDir, { recursive: true });

  const exportedFiles = {};
  const fmtSet = new Set((formats || ['step']).map((f) => String(f).toLowerCase()));

  if (fmtSet.has('step') || fmtSet.has('stp')) {
    const stepConfigs = rawParts.map((p) => ({
      shape: p.shape,
      name: p.name || safeName,
      ...(p.color ? { color: p.color } : {}),
    }));
    const stepBlob = replicad.exportSTEP(stepConfigs, {
      unit: 'MM',
      modelUnit: 'MM',
    });
    const stepBuf = Buffer.from(await stepBlob.arrayBuffer());
    const stepPath = join(targetDir, `${safeName}.step`);
    await writeFile(stepPath, stepBuf);
    exportedFiles.step = stepPath;
  }

  if (rawParts.length > 1) {
    const csvHeader = 'Index,PartName,Material,BBox_mm,Volume_cm3,Faces';
    const csvLines = bomRows.map((r, i) => `${i + 1},${r.name},${r.material},${r.bbox},${r.volumeCm3},${r.faceCount}`);
    const bomPath = join(targetDir, `${safeName}_BOM.csv`);
    await writeFile(bomPath, '\uFEFF' + [csvHeader, ...csvLines].join('\r\n'), 'utf8');
    exportedFiles.bom = bomPath;
  }

  if (fmtSet.has('stl')) {
    const stlBlob = rawShape.blobSTL({ tolerance: 0.04, angularTolerance: 0.15, binary: true });
    const stlBuf = Buffer.from(await stlBlob.arrayBuffer());
    const stlPath = join(targetDir, `${safeName}.stl`);
    await writeFile(stlPath, stlBuf);
    exportedFiles.stl = stlPath;
  }

  if (fmtSet.has('vba') || fmtSet.has('macro') || fmtSet.has('bas')) {
    const vba = generateSolidWorksMacro({
      docName: safeName,
      params: paramList,
      features: [],
      mode: 'ecip',
      stepFilename: `${safeName}.step`,
    });
    const vbaPath = join(targetDir, `${safeName}_SolidWorksMacro.bas`);
    await writeFile(vbaPath, vba, 'utf8');
    exportedFiles.vba = vbaPath;
  }

  if (fmtSet.has('equations') || fmtSet.has('eq') || fmtSet.has('txt')) {
    const eq = generateSolidWorksEquations(paramList);
    const eqPath = join(targetDir, `${safeName}_Equations.txt`);
    await writeFile(eqPath, eq, 'utf8');
    exportedFiles.equations = eqPath;
  }

  if (fmtSet.has('svg') || fmtSet.has('blueprint')) {
    const svg = buildBlueprintSVG(rawShape, safeName);
    const svgPath = join(targetDir, `${safeName}_Blueprint.svg`);
    await writeFile(svgPath, svg, 'utf8');
    exportedFiles.svg = svgPath;
  }

  // Always save the parametric ECIP source script for reproducibility & git diff
  const ecipPath = join(targetDir, `${safeName}.ecip.js`);
  await writeFile(ecipPath, ecipCode, 'utf8');
  exportedFiles.ecipScript = ecipPath;

  const buildMs = Math.round(performance.now() - t0);

  return {
    name: safeName,
    mode: effectiveMode,
    params: paramList,
    ecipCode,
    pipeCode: effectiveMode === 'pipe' ? effectiveCode : '',
    metrics: {
      bboxMm: {
        x: Number((maxX - minX).toFixed(2)),
        y: Number((maxY - minY).toFixed(2)),
        z: Number((maxZ - minZ).toFixed(2)),
      },
      volumeCm3: Number((volumeMm3 / 1000).toFixed(3)),
      surfaceAreaMm2: Number(surfaceAreaMm2.toFixed(2)),
      faceCount,
      edgeCount,
      solidCount,
      watertight,
      buildMs,
    },
    assertions: env.getAssertions(),
    exportedFiles,
  };
}
