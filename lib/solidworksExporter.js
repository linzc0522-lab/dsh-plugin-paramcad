/**
 * SolidWorks Native Export Utilities:
 * 1. SolidWorks Equations Table (.txt) — Tools -> Equations -> Import
 * 2. SolidWorks Parametric VBA Macro (.bas) — builds native FeatureManager tree & Global Variables
 * 3. STEP Import Guide & 4-View Engineering Blueprint SVG helper
 */

function evalExpr(expr, params) {
  if (typeof expr === 'number') return expr;
  if (typeof expr !== 'string') return 0;
  const trimmed = expr.trim();
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return parseFloat(trimmed);
  try {
    const keys = Object.keys(params || {});
    const vals = keys.map((k) => Number(params[k]));
    const fn = new Function(...keys, `return (${trimmed});`);
    const v = Number(fn(...vals));
    return Number.isFinite(v) ? v : 0;
  } catch {
    return 0;
  }
}

/**
 * Generate SolidWorks Global Variables & Equations file (.txt)
 * Format supported directly by SolidWorks: Tools -> Equations -> Import...
 */
export function generateSolidWorksEquations(params = []) {
  const lines = [
    '\' ParamCAD Studio - SolidWorks Global Variables & Equations',
    '\' Import via: SolidWorks -> Tools -> Equations -> Import...',
  ];
  for (const p of params) {
    const unit = p.unit === 'deg' ? 'deg' : p.unit === 'cnt' ? '' : 'mm';
    lines.push(`"${p.key}" = ${p.value}${unit}`);
  }
  return lines.join('\r\n') + '\r\n';
}

/**
 * Generate a SolidWorks VBA Macro (.bas) that creates a new Part, registers all
 * Global Variables via EquationMgr, and replays timeline features natively
 * (or imports the paired STEP solid when custom ECIP script is used).
 */
export function generateSolidWorksMacro({
  docName = 'ParamCAD_Part',
  params = [],
  features = [],
  mode = 'timeline',
  stepFilename = 'ParamCAD_Part.step',
}) {
  const paramMap = {};
  for (const p of params) paramMap[p.key] = Number(p.value);

  const safeName = (docName || 'ParamCAD_Part').replace(/[^a-zA-Z0-9_]/g, '_') || 'ParamCAD_Part';
  const lines = [
    `Attribute VB_Name = "${safeName}_Builder"`,
    `' ==============================================================================`,
    `' ParamCAD Studio -> SolidWorks Native Parametric VBA Macro`,
    `' Part Name : ${docName}`,
    `' Units     : Millimeters (converted to meters for SolidWorks API calls)`,
    `' How to use: SolidWorks -> Tools -> Macro -> New/Edit -> Paste & Run (F5)`,
    `' ==============================================================================`,
    `Option Explicit`,
    ``,
    `Dim swApp As SldWorks.SldWorks`,
    `Dim swModel As SldWorks.ModelDoc2`,
    `Dim swPart As SldWorks.PartDoc`,
    `Dim swFeatMgr As SldWorks.FeatureManager`,
    `Dim swSketchMgr As SldWorks.SketchManager`,
    `Dim swEqMgr As SldWorks.EquationMgr`,
    `Dim boolstatus As Boolean`,
    `Dim longstatus As Long, longwarnings As Long`,
    ``,
    `Sub main()`,
    `    Set swApp = Application.SldWorks`,
    `    Dim tmplPath As String`,
    `    tmplPath = swApp.GetUserPreferenceStringValue(swUserPreferenceStringValue_e.swDefaultTemplatePart)`,
    `    Set swModel = swApp.NewDocument(tmplPath, 0, 0, 0)`,
    `    Set swPart = swModel`,
    `    Set swFeatMgr = swModel.FeatureManager`,
    `    Set swSketchMgr = swModel.SketchManager`,
    `    Set swEqMgr = swModel.GetEquationMgr`,
    ``,
    `    ' 1. Register Global Parametric Variables in SolidWorks Equation Manager`,
  ];

  params.forEach((p, idx) => {
    const unit = p.unit === 'deg' ? 'deg' : p.unit === 'cnt' ? '' : 'mm';
    lines.push(`    swEqMgr.Add2 ${idx}, """${p.key}"" = ${p.value}${unit}", True`);
  });

  lines.push('');

  const activeFeatures = (features || []).filter((f) => !f.suppressed);

  if (mode === 'timeline' && activeFeatures.length > 0) {
    lines.push(`    ' 2. Build Native SolidWorks Features from Parametric Timeline`);
    let sketchCounter = 1;
    for (const f of activeFeatures) {
      const p = f.props || {};
      const mm = (val) => (evalExpr(val, paramMap) / 1000).toFixed(6); // SW API uses meters!

      if (f.type === 'box') {
        const w = mm(p.width ?? 60);
        const d = mm(p.depth ?? 40);
        const h = mm(p.height ?? 15);
        const ox = mm(p.x ?? 0);
        const oy = mm(p.y ?? 0);
        const oz = mm(p.z ?? 0);
        const hw = (Number(w) / 2).toFixed(6);
        const hd = (Number(d) / 2).toFixed(6);
        lines.push(`    ' Feature: ${f.name} (Box ${evalExpr(p.width, paramMap)}x${evalExpr(p.depth, paramMap)}x${evalExpr(p.height, paramMap)} mm)`);
        lines.push(`    boolstatus = swModel.Extension.SelectByID2("Top Plane", "PLANE", 0, 0, 0, False, 0, Nothing, 0)`);
        lines.push(`    swSketchMgr.InsertSketch True`);
        lines.push(`    swSketchMgr.CreateCenterRectangle ${ox}, ${oy}, 0, ${(Number(ox) + Number(hw)).toFixed(6)}, ${(Number(oy) + Number(hd)).toFixed(6)}, 0`);
        lines.push(`    swSketchMgr.InsertSketch True`);
        lines.push(`    swFeatMgr.FeatureExtrusion2 True, False, False, 0, 0, ${h}, 0.01, False, False, False, False, 0, 0, False, False, False, False, True, True, True, ${Number(oz) !== 0 ? 3 : 0}, ${oz}, False`);
        lines.push('');
        sketchCounter++;
      } else if (f.type === 'cylinder') {
        const r = mm(p.radius ?? 20);
        const h = mm(p.height ?? 20);
        const ox = mm(p.x ?? 0);
        const oy = mm(p.y ?? 0);
        const oz = mm(p.z ?? 0);
        const isCut = p.operation === 'cut';
        lines.push(`    ' Feature: ${f.name} (Cylinder R=${evalExpr(p.radius, paramMap)} H=${evalExpr(p.height, paramMap)} mm, op=${p.operation || 'union'})`);
        lines.push(`    boolstatus = swModel.Extension.SelectByID2("Top Plane", "PLANE", 0, 0, 0, False, 0, Nothing, 0)`);
        lines.push(`    swSketchMgr.InsertSketch True`);
        lines.push(`    swSketchMgr.CreateCircleByRadius ${ox}, ${oy}, 0, ${r}`);
        lines.push(`    swSketchMgr.InsertSketch True`);
        if (isCut) {
          lines.push(`    swFeatMgr.FeatureCut4 True, False, False, 1, 0, ${h}, 0.01, False, False, False, False, 0, 0, False, False, False, False, False, True, True, True, True, False, 0, 0, False, False`);
        } else {
          lines.push(`    swFeatMgr.FeatureExtrusion2 True, False, False, 0, 0, ${h}, 0.01, False, False, False, False, 0, 0, False, False, False, False, True, True, True, ${Number(oz) !== 0 ? 3 : 0}, ${oz}, False`);
        }
        lines.push('');
        sketchCounter++;
      } else if (f.type === 'hole_pattern') {
        const dia = evalExpr(p.diameter ?? 8, paramMap);
        const rad = (dia / 2000).toFixed(6);
        const count = Math.max(1, Math.round(evalExpr(p.count ?? 6, paramMap)));
        const pcd = evalExpr(p.pcd ?? 80, paramMap);
        const patternType = p.patternType || 'radial';
        lines.push(`    ' Feature: ${f.name} (${patternType} Hole Pattern, D=${dia}mm, N=${count})`);
        lines.push(`    boolstatus = swModel.Extension.SelectByID2("Top Plane", "PLANE", 0, 0, 0, False, 0, Nothing, 0)`);
        lines.push(`    swSketchMgr.InsertSketch True`);
        if (patternType === 'radial') {
          for (let i = 0; i < count; i++) {
            const ang = (2 * Math.PI * i) / count;
            const hx = ((pcd / 2) * Math.cos(ang) / 1000).toFixed(6);
            const hy = ((pcd / 2) * Math.sin(ang) / 1000).toFixed(6);
            lines.push(`    swSketchMgr.CreateCircleByRadius ${hx}, ${hy}, 0, ${rad}`);
          }
        } else {
          const cols = Math.max(1, Math.round(evalExpr(p.cols ?? 2, paramMap)));
          const rows = Math.max(1, Math.round(evalExpr(p.rows ?? 2, paramMap)));
          const sx = evalExpr(p.spacingX ?? 40, paramMap);
          const sy = evalExpr(p.spacingY ?? 24, paramMap);
          for (let ix = 0; ix < cols; ix++) {
            for (let iy = 0; iy < rows; iy++) {
              const hx = (((ix - (cols - 1) / 2) * sx) / 1000).toFixed(6);
              const hy = (((iy - (rows - 1) / 2) * sy) / 1000).toFixed(6);
              lines.push(`    swSketchMgr.CreateCircleByRadius ${hx}, ${hy}, 0, ${rad}`);
            }
          }
        }
        lines.push(`    swSketchMgr.InsertSketch True`);
        lines.push(`    swFeatMgr.FeatureCut4 True, False, False, 1, 0, 0.2, 0.2, False, False, False, False, 0, 0, False, False, False, False, False, True, True, True, True, False, 0, 0, False, False`);
        lines.push('');
        sketchCounter++;
      } else if (f.type === 'fillet' || f.type === 'chamfer') {
        const val = mm(p.radius ?? p.distance ?? 2);
        lines.push(`    ' Feature: ${f.name} (${f.type}, selector="${p.selector || 'top'}", val=${evalExpr(p.radius ?? p.distance ?? 2, paramMap)} mm)`);
        lines.push(`    ' Note: For complex semantic edge selections, apply ${f.type} (${val} m) in SolidWorks or import the exact B-Rep STEP file.`);
        lines.push('');
      } else if (f.type === 'shell') {
        const t = mm(p.thickness ?? 2.5);
        lines.push(`    ' Feature: ${f.name} (Shell thickness=${evalExpr(p.thickness ?? 2.5, paramMap)} mm, open="${p.face || 'top'}")`);
        lines.push(`    ' Select the open face in SolidWorks and run: swPart.InsertFeatureShell ${t}, False`);
        lines.push('');
      } else {
        lines.push(`    ' Feature: ${f.name} (${f.type}) — see paired exact B-Rep STEP file "${stepFilename}"`);
        lines.push('');
      }
    }
    lines.push(`    ' Total sketches generated: ${sketchCounter - 1}`);
  } else {
    lines.push(`    ' 2. Import exact OpenCASCADE B-Rep STEP solid generated by ParamCAD Studio`);
    lines.push(`    ' Place "${stepFilename}" next to this macro or update the path below:`);
    lines.push(`    Dim stepPath As String`);
    lines.push(`    stepPath = "${stepFilename}"`);
    lines.push(`    Dim importData As SldWorks.ImportStepData`);
    lines.push(`    Set importData = swApp.GetImportFileData(stepPath)`);
    lines.push(`    If Not importData Is Nothing Then`);
    lines.push(`        importData.MapConfigurationData = True`);
    lines.push(`    End If`);
    lines.push(`    Set swModel = swApp.LoadFile4(stepPath, "r", importData, longstatus)`);
    lines.push(`    If Not swModel Is Nothing Then`);
    lines.push(`        ' Re-attach Global Variables to imported B-Rep document`);
    lines.push(`        Set swEqMgr = swModel.GetEquationMgr`);
    params.forEach((p, idx) => {
      const unit = p.unit === 'deg' ? 'deg' : p.unit === 'cnt' ? '' : 'mm';
      lines.push(`        swEqMgr.Add2 ${idx}, """${p.key}"" = ${p.value}${unit}", True`);
    });
    lines.push(`    End If`);
  }

  lines.push(`    swModel.EditRebuild3`);
  lines.push(`    swModel.ViewZoomtofit2`);
  lines.push(`    MsgBox "ParamCAD Studio model '${docName}' loaded into SolidWorks!", vbInformation, "ParamCAD Studio"`);
  lines.push(`End Sub`);
  lines.push('');
  return lines.join('\r\n');
}

/**
 * Trigger browser file download for any Blob or string content
 */
export function downloadBlob(blobOrText, filename, mimeType = 'application/octet-stream') {
  const blob =
    blobOrText instanceof Blob ? blobOrText : new Blob([blobOrText], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
