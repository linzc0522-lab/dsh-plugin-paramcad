/**
 * Sculta-Pipe Declarative Pipeline Transpiler -> ECIP JavaScript
 * Inspired by Sculta (2026): concise `op1 | op2 | op3` pipe syntax with semantic selectors
 *
 * Example:
 *   box(w, d, h)
 *     | fillet("vertical", r)
 *     | shell("top", wall)
 *     | hole_grid("bottom", 4.5, 2, 2, w - 16, d - 16)
 *     | chamfer("top_rim", 0.6)
 */
import { ECIPError } from './ecipApi.js';

function splitPipeline(source) {
  const cleaned = source
    .split('\n')
    .map((line) => line.replace(/\/\/.*$/, '').replace(/#.*$/, '').trim())
    .filter(Boolean)
    .join(' ');

  const stages = [];
  let cur = '';
  let depth = 0;
  let inStr = null;

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (inStr) {
      cur += ch;
      if (ch === inStr && cleaned[i - 1] !== '\\') inStr = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inStr = ch;
      cur += ch;
    } else if (ch === '(' || ch === '[' || ch === '{') {
      depth++;
      cur += ch;
    } else if (ch === ')' || ch === ']' || ch === '}') {
      depth--;
      cur += ch;
    } else if (ch === '|' && depth === 0) {
      if (cur.trim()) stages.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) stages.push(cur.trim());
  return stages;
}

function parseCall(stageStr, idx) {
  const m = stageStr.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*\((.*)\)$/);
  if (!m) {
    throw new ECIPError(
      `Invalid Sculta-Pipe stage #${idx + 1}: "${stageStr}"`,
      `Sculta-Pipe stage ${idx + 1}`,
      'Use syntax like: box(80, 50, 20) | fillet("vertical", 4) | shell("top", 2.5)'
    );
  }
  const name = m[1].toLowerCase();
  const rawArgs = m[2].trim();
  const args = [];
  if (rawArgs) {
    let cur = '';
    let depth = 0;
    let inStr = null;
    for (let i = 0; i < rawArgs.length; i++) {
      const ch = rawArgs[i];
      if (inStr) {
        cur += ch;
        if (ch === inStr && rawArgs[i - 1] !== '\\') inStr = null;
        continue;
      }
      if (ch === '"' || ch === "'") {
        inStr = ch;
        cur += ch;
      } else if (ch === '(' || ch === '[' || ch === '{') {
        depth++;
        cur += ch;
      } else if (ch === ')' || ch === ']' || ch === '}') {
        depth--;
        cur += ch;
      } else if (ch === ',' && depth === 0) {
        args.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) args.push(cur.trim());
  }
  return { name, args };
}

export function transpilePipeToECIP(pipeSource) {
  const stages = splitPipeline(pipeSource);
  if (stages.length === 0) {
    throw new ECIPError(
      'Sculta-Pipe script is empty.',
      'Pipe Parser',
      'Start with a solid primitive such as box(80, 50, 20) or cyl(30, 15).'
    );
  }

  const lines = ['// Auto-transpiled from Sculta-Pipe declarative pipeline -> ECIP'];

  stages.forEach((stageStr, idx) => {
    const { name, args } = parseCall(stageStr, idx);
    if (idx === 0) {
      if (name === 'box') {
        lines.push(`let model = make_box_rsolid(${args.join(', ')});`);
      } else if (name === 'rbox' || name === 'rounded_box') {
        lines.push(`let model = make_rounded_box_rsolid(${args.join(', ')});`);
      } else if (name === 'cyl' || name === 'cylinder') {
        lines.push(`let model = make_cylinder_rsolid(${args.join(', ')});`);
      } else if (name === 'tube') {
        lines.push(`let model = make_tube_rsolid(${args.join(', ')});`);
      } else if (name === 'sphere') {
        lines.push(`let model = make_sphere_rsolid(${args.join(', ')});`);
      } else if (name === 'cone') {
        lines.push(`let model = make_cone_rsolid(${args.join(', ')});`);
      } else if (name === 'poly' || name === 'polygon') {
        lines.push(`let model = make_polygon_prism_rsolid(${args.join(', ')});`);
      } else if (name === 'slot') {
        lines.push(`let model = make_slot_rsolid(${args.join(', ')});`);
      } else {
        throw new ECIPError(
          `First pipe stage must create a solid primitive, got "${name}".`,
          `Pipe stage 1`,
          'Start with box(w, d, h), rbox(w, d, h, r), cyl(r, h), tube(ro, ri, h), cone(r1, r2, h), or poly(r, sides, h).'
        );
      }
      return;
    }

    switch (name) {
      case 'fillet':
        if (args.length === 1) lines.push(`model = fillet_rsolid(model, "all", ${args[0]});`);
        else lines.push(`model = fillet_rsolid(model, ${args[0]}, ${args[1]});`);
        break;
      case 'bevel':
      case 'chamfer':
        if (args.length === 1) lines.push(`model = chamfer_rsolid(model, "all", ${args[0]});`);
        else lines.push(`model = chamfer_rsolid(model, ${args[0]}, ${args[1]});`);
        break;
      case 'shell':
        if (args.length === 1) lines.push(`model = shell_rsolid(model, "top", ${args[0]});`);
        else lines.push(`model = shell_rsolid(model, ${args[0]}, ${args[1]});`);
        break;
      case 'hole': {
        // hole(dia, x=0, y=0)
        const d = args[0];
        const x = args[1] ?? '0';
        const y = args[2] ?? '0';
        lines.push(`model = hole_rsolid(model, ${d}, [[${x}, ${y}]]);`);
        break;
      }
      case 'hole_grid': {
        // hole_grid(dia, cols, rows, sx, sy)
        const [d, cols, rows, sx, sy] = args;
        lines.push(`model = hole_rsolid(model, ${d}, grid_points(${cols}, ${rows}, ${sx}, ${sy}));`);
        break;
      }
      case 'hole_circle':
      case 'bolt_circle': {
        // hole_circle(dia, count, pcd)
        const [d, count, pcd, startAngle = '0'] = args;
        lines.push(`model = hole_rsolid(model, ${d}, circle_points(${count}, ${pcd}, ${startAngle}));`);
        break;
      }
      case 'add_box': {
        const [w, d, h, ox = '0', oy = '0', oz = '0'] = args;
        lines.push(`model = union_rsolidlist(model, make_box_rsolid(${w}, ${d}, ${h}, { origin: [${ox}, ${oy}, ${oz}] }));`);
        break;
      }
      case 'cut_box': {
        const [w, d, h, ox = '0', oy = '0', oz = '0'] = args;
        lines.push(`model = cut_rsolidlist(model, make_box_rsolid(${w}, ${d}, ${h}, { origin: [${ox}, ${oy}, ${oz}] }));`);
        break;
      }
      case 'add_cyl': {
        const [r, h, ox = '0', oy = '0', oz = '0'] = args;
        lines.push(`model = union_rsolidlist(model, make_cylinder_rsolid(${r}, ${h}, { origin: [${ox}, ${oy}, ${oz}] }));`);
        break;
      }
      case 'cut_cyl': {
        const [r, h, ox = '0', oy = '0', oz = '0'] = args;
        lines.push(`model = cut_rsolidlist(model, make_cylinder_rsolid(${r}, ${h}, { origin: [${ox}, ${oy}, ${oz}] }));`);
        break;
      }
      case 'move':
      case 'translate':
        lines.push(`model = translate_shape(model, ${args.join(', ')});`);
        break;
      case 'rotate':
        lines.push(`model = rotate_shape(model, ${args.join(', ')});`);
        break;
      case 'mirror':
        lines.push(`model = mirror_shape(model, ${args.join(', ')});`);
        break;
      case 'pattern_linear': {
        const [cx, sx, cy = '1', sy = '0'] = args;
        lines.push(`model = union_rsolidlist(linear_pattern_rsolidlist(model, ${cx}, ${sx}, ${cy}, ${sy}));`);
        break;
      }
      case 'pattern_radial': {
        const [cnt, rad = '0'] = args;
        lines.push(`model = union_rsolidlist(radial_pattern_rsolidlist(model, ${cnt}, ${rad}));`);
        break;
      }
      default:
        throw new ECIPError(
          `Unknown Sculta-Pipe verb "${name}" at stage #${idx + 1}.`,
          `Pipe stage ${idx + 1}`,
          'Supported verbs: fillet, bevel, chamfer, shell, hole, hole_grid, hole_circle, add_box, cut_box, add_cyl, cut_cyl, translate, rotate, mirror, pattern_linear, pattern_radial.'
        );
    }
  });

  lines.push('return model;');
  return lines.join('\n');
}
