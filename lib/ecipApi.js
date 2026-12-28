/**
 * ECIP (Explicit Context Imperative Paradigm / SimpleCADAPI) on OpenCASCADE (replicad)
 * Inspired by:
 *  - CADDesigner (ZJU, 2026): Explicit state passing, ActionName_rReturnType naming,
 *    SimpleWorkplane, TopoDelta-style metadata/tagging, QL declarative Query Language,
 *    and structured (ErrCau, ErrLoc, CorrAct) error diagnostics.
 *  - sand3d (Sandflow, 2026): Semantic naming, mm default units, verifiable assertions.
 */
import * as replicad from 'replicad';

const EPS = 1e-3;

export class ECIPError extends Error {
  constructor(cause, location, correctiveAction) {
    super(`[${location}] ${cause}`);
    this.name = 'ECIPError';
    this.ErrCau = cause;
    this.ErrLoc = location;
    this.CorrAct = correctiveAction;
  }
}

/**
 * Normalize a TaggedSolid or raw replicad Shape3D into a raw replicad Shape3D
 */
export function unwrapShape(obj, loc = 'unwrapShape') {
  if (!obj) {
    throw new ECIPError(
      'Received null/undefined geometry input.',
      loc,
      'Ensure the previous modeling step returned a valid Solid before passing it into this operation.'
    );
  }
  if (obj instanceof TaggedSolid) return obj._shape;
  if (typeof obj.mesh === 'function' && typeof obj.boundingBox !== 'undefined') return obj;
  throw new ECIPError(
    `Expected a Solid/Shape3D object, received ${typeof obj}.`,
    loc,
    'Pass a solid returned by make_*_rsolid, extrude_rsolid, revolve_rsolid, union_rsolidlist, or cut_rsolidlist.'
  );
}

/**
 * Lightweight tagged wrapper over replicad Shape3D preserving user tags,
 * structured metadata, and operation lineage (TopoDelta-style provenance).
 */
export class TaggedSolid {
  constructor(shape, { name = 'solid', tags = [], metadata = {}, lineage = [] } = {}) {
    this._shape = shape;
    this.name = name;
    this.tags = new Set(tags);
    this.metadata = { ...metadata };
    this.lineage = [...lineage];
  }

  add_tag(tag) {
    this.tags.add(String(tag));
    return this;
  }

  set_metadata(key, value) {
    this.metadata[key] = value;
    return this;
  }

  get_metadata(key) {
    return this.metadata[key];
  }

  has_tag(tag) {
    return this.tags.has(String(tag));
  }

  get boundingBox() {
    return this._shape.boundingBox;
  }

  get faces() {
    return this._shape.faces;
  }

  get edges() {
    return this._shape.edges;
  }

  clone(newShape, extra = {}) {
    return new TaggedSolid(newShape, {
      name: extra.name || this.name,
      tags: [...this.tags, ...(extra.tags || [])],
      metadata: { ...this.metadata, ...(extra.metadata || {}) },
      lineage: [...this.lineage, ...(extra.lineage || [])],
    });
  }
}

/**
 * Multi-Part Parametric Assembly (for product-level modeling: tool cabinets, racks, desks, enclosures)
 * Each part keeps its own B-Rep solid, engineering name, display color, material, and optional explode vector.
 * Exports directly as a named multi-body/assembly STEP AP214 file for SolidWorks, UG NX, Creo, Fusion 360, CATIA, AutoCAD!
 */
export class CADAssembly {
  constructor(name = 'Product_Assembly') {
    this.name = name;
    this.parts = [];
  }

  add(solidOrList, opts = {}) {
    const items = Array.isArray(solidOrList) ? solidOrList : [solidOrList];
    items.forEach((item, idx) => {
      if (!item) return;
      const raw = unwrapShape(item, `assembly.add(${opts.name || 'part'})`);
      const partName =
        items.length > 1
          ? `${opts.name || (item instanceof TaggedSolid ? item.name : 'Part')}_${idx + 1}`
          : opts.name || (item instanceof TaggedSolid ? item.name : `Part_${this.parts.length + 1}`);
      this.parts.push({
        name: partName,
        shape: raw,
        color: opts.color || '#94a3b8',
        material: opts.material || '钢板 / 铝合金',
        explodeDir: Array.isArray(opts.explodeDir) ? opts.explodeDir : null,
      });
    });
    return this;
  }
}

export function isAssembly(obj) {
  return obj instanceof CADAssembly || (obj && typeof obj === 'object' && Array.isArray(obj.parts) && obj.parts.length > 0 && obj.parts[0]?.shape);
}

/**
 * Compute normalized bounding box helpers for semantic tagging
 */
function getBounds(shape) {
  const bb = shape.boundingBox;
  const [minX, minY, minZ] = bb.bounds[0];
  const [maxX, maxY, maxZ] = bb.bounds[1];
  return {
    minX, minY, minZ,
    maxX, maxY, maxZ,
    cx: (minX + maxX) / 2,
    cy: (minY + maxY) / 2,
    cz: (minZ + maxZ) / 2,
    dx: maxX - minX,
    dy: maxY - minY,
    dz: maxZ - minZ,
  };
}

function safeNormal(face) {
  try {
    const n = face.normalAt();
    return [n.x, n.y, n.z];
  } catch {
    return [0, 0, 1];
  }
}

function safeCenter(elem) {
  try {
    if (elem.center) {
      const c = elem.center;
      return [c.x, c.y, c.z];
    }
  } catch { /* ignore */ }
  const bb = elem.boundingBox;
  return [
    (bb.bounds[0][0] + bb.bounds[1][0]) / 2,
    (bb.bounds[0][1] + bb.bounds[1][1]) / 2,
    (bb.bounds[0][2] + bb.bounds[1][2]) / 2,
  ];
}

/**
 * Compute semantic tags for a B-Rep Face relative to its parent solid bounds
 */
export function computeFaceInfo(face, parentBounds, index = 0) {
  const geomType = String(face.geomType || 'UNKNOWN').toUpperCase();
  const center = safeCenter(face);
  const normal = safeNormal(face);
  let area = 0;
  try {
    area = replicad.measureArea(face);
  } catch { /* ignore */ }

  const tags = new Set();
  if (geomType.includes('PLANE')) tags.add('planar');
  if (geomType.includes('CYLIN')) tags.add('cylindrical');
  if (geomType.includes('CONE')) tags.add('conical');
  if (geomType.includes('SPHERE')) tags.add('spherical');
  if (geomType.includes('TORUS')) tags.add('toroidal');

  const tol = Math.max(0.05, Math.min(parentBounds.dx, parentBounds.dy, parentBounds.dz) * 0.004);
  if (Math.abs(center[2] - parentBounds.maxZ) < tol && normal[2] > 0.7) tags.add('top');
  if (Math.abs(center[2] - parentBounds.minZ) < tol && normal[2] < -0.7) tags.add('bottom');
  if (Math.abs(center[1] - parentBounds.minY) < tol && normal[1] < -0.7) tags.add('front');
  if (Math.abs(center[1] - parentBounds.maxY) < tol && normal[1] > 0.7) tags.add('back');
  if (Math.abs(center[0] - parentBounds.minX) < tol && normal[0] < -0.7) tags.add('left');
  if (Math.abs(center[0] - parentBounds.maxX) < tol && normal[0] > 0.7) tags.add('right');

  if (Math.abs(normal[2]) < 0.25) tags.add('side');
  if (Math.abs(normal[2]) > 0.9) tags.add('horizontal');
  if (normal[2] > 0.85) tags.add('up');
  if (normal[2] < -0.85) tags.add('down');

  const primaryTag =
    tags.has('top') ? 'top' :
    tags.has('bottom') ? 'bottom' :
    tags.has('front') ? 'front' :
    tags.has('back') ? 'back' :
    tags.has('left') ? 'left' :
    tags.has('right') ? 'right' :
    tags.has('cylindrical') ? 'cylindrical' :
    tags.has('side') ? 'side' : `face_${index}`;

  return {
    id: index,
    geomType,
    center,
    normal,
    area: Number(area.toFixed(3)),
    tags: [...tags],
    primaryTag,
    qlSuggestion: `ql.faces().where(ql.tag("${primaryTag}"))`,
  };
}

/**
 * Compute semantic tags for a B-Rep Edge relative to its parent solid bounds
 */
export function computeEdgeInfo(edge, parentBounds, index = 0) {
  const curveType = String(edge.geomType || 'UNKNOWN').toUpperCase();
  const bb = edge.boundingBox;
  const [minX, minY, minZ] = bb.bounds[0];
  const [maxX, maxY, maxZ] = bb.bounds[1];
  const center = [(minX + maxX) / 2, (minY + maxY) / 2, (minZ + maxZ) / 2];
  let length = 0;
  try {
    length = edge.length;
  } catch { /* ignore */ }

  const tags = new Set();
  const ctLower = curveType.toLowerCase();
  if (ctLower.includes('circle')) tags.add('circle');
  if (ctLower.includes('line')) tags.add('line');
  if (ctLower.includes('ellipse')) tags.add('ellipse');
  if (ctLower.includes('bspline') || ctLower.includes('bezier')) tags.add('spline');

  const tol = Math.max(0.05, Math.min(parentBounds.dx, parentBounds.dy, parentBounds.dz) * 0.005);
  const atTop = Math.abs(minZ - parentBounds.maxZ) < tol && Math.abs(maxZ - parentBounds.maxZ) < tol;
  const atBottom = Math.abs(minZ - parentBounds.minZ) < tol && Math.abs(maxZ - parentBounds.minZ) < tol;
  const isVertical = (maxX - minX) < tol && (maxY - minY) < tol && (maxZ - minZ) > tol;
  const isHorizontal = (maxZ - minZ) < tol;

  if (atTop) {
    tags.add('top');
    tags.add('top_rim');
  }
  if (atBottom) {
    tags.add('bottom');
    tags.add('bottom_rim');
  }
  if (isVertical) tags.add('vertical');
  if (isHorizontal) tags.add('horizontal');

  const atOuterX = Math.abs(minX - parentBounds.minX) < tol || Math.abs(maxX - parentBounds.maxX) < tol;
  const atOuterY = Math.abs(minY - parentBounds.minY) < tol || Math.abs(maxY - parentBounds.maxY) < tol;
  if (atOuterX || atOuterY) tags.add('outer');
  if ((atTop || atBottom) && (atOuterX || atOuterY)) tags.add('outer_rim');

  return {
    id: index,
    curveType: ctLower,
    center,
    length: Number(length.toFixed(3)),
    tags: [...tags],
    edge,
  };
}

/**
 * CADDesigner Query Language (ql) for declarative semantic & geometric selection
 */
class QLQuery {
  constructor(kind) {
    this.kind = kind; // 'faces' | 'edges'
    this._predicates = [];
    this._orderKey = null;
    this._orderDesc = false;
    this._take = null;
    this._exactly = null;
  }

  where(pred) {
    if (typeof pred === 'string') {
      const t = pred.toLowerCase();
      this._predicates.push((item) => item.tags.includes(t));
    } else if (typeof pred === 'function') {
      this._predicates.push(pred);
    }
    return this;
  }

  order_by(keyFn, desc = false) {
    this._orderKey = keyFn;
    this._orderDesc = Boolean(desc);
    return this;
  }

  take(n) {
    this._take = n;
    return this;
  }

  exactly(n) {
    this._exactly = n;
    return this;
  }

  resolve(model) {
    const shape = unwrapShape(model, `ql.${this.kind}().resolve`);
    const bounds = getBounds(shape);
    const items =
      this.kind === 'faces'
        ? shape.faces.map((f, i) => ({ ...computeFaceInfo(f, bounds, i), raw: f }))
        : shape.edges.map((e, i) => ({ ...computeEdgeInfo(e, bounds, i), raw: e }));

    let filtered = items.filter((it) => this._predicates.every((p) => p(it, model)));

    if (this._orderKey) {
      filtered = [...filtered].sort((a, b) => {
        const va = this._orderKey(a);
        const vb = this._orderKey(b);
        return this._orderDesc ? vb - va : va - vb;
      });
    }

    if (this._take != null) {
      filtered = filtered.slice(0, this._take);
    }

    if (this._exactly != null && filtered.length !== this._exactly) {
      throw new ECIPError(
        `QL cardinality mismatch: expected exactly ${this._exactly} ${this.kind}, found ${filtered.length}.`,
        `ql.${this.kind}().exactly(${this._exactly})`,
        `Relax the predicate or verify tags (available tags include top, bottom, vertical, horizontal, circle, line, side).`
      );
    }

    return filtered;
  }
}

export const ql = {
  faces: () => new QLQuery('faces'),
  edges: () => new QLQuery('edges'),
  tag: (name) => {
    const t = String(name).toLowerCase();
    return (item, model) =>
      item.tags.includes(t) ||
      (model instanceof TaggedSolid && model.has_tag(t)) ||
      (t === 'all');
  },
  curve_type: (ctype) => {
    const c = String(ctype).toLowerCase();
    return (item) => (item.curveType || '').includes(c);
  },
  surface_type: (stype) => {
    const s = String(stype).toLowerCase();
    return (item) => (item.geomType || '').toLowerCase().includes(s);
  },
  meta: (key, op, val) => (item, model) => {
    const actual = model instanceof TaggedSolid ? model.get_metadata(key) : undefined;
    if (op === '==') return actual === val;
    if (op === '!=') return actual !== val;
    if (op === '>') return Number(actual) > Number(val);
    if (op === '<') return Number(actual) < Number(val);
    return false;
  },
  and_: (...preds) => (item, model) => preds.every((p) => p(item, model)),
  or_: (...preds) => (item, model) => preds.some((p) => p(item, model)),
  not_: (pred) => (item, model) => !pred(item, model),
  center_axis: (axis) => {
    const idx = axis === 'x' || axis === 'X' ? 0 : axis === 'y' || axis === 'Y' ? 1 : 2;
    return (item) => item.center[idx];
  },
  geo: (prop) => (item) => {
    if (prop === 'length') return item.length ?? 0;
    if (prop === 'area') return item.area ?? 0;
    return 0;
  },
};

/**
 * Build a replicad Finder predicate from a semantic selector string or QLQuery
 */
function buildEdgeFilter(model, selector, loc) {
  const shape = unwrapShape(model, loc);
  if (!selector || selector === 'all') {
    return null; // null means apply to all edges
  }

  let matchedItems;
  if (selector instanceof QLQuery) {
    matchedItems = selector.resolve(model);
  } else if (Array.isArray(selector)) {
    matchedItems = selector;
  } else if (typeof selector === 'string') {
    const s = selector.trim().toLowerCase();
    if (s === 'all') return null;
    matchedItems = ql.edges().where(ql.tag(s)).resolve(model);
  } else {
    throw new ECIPError(
      `Unsupported edge selector type: ${typeof selector}`,
      loc,
      'Use a semantic tag string ("top", "bottom", "vertical", "horizontal", "circle", "top_rim", "all") or a ql.edges() query.'
    );
  }

  if (!matchedItems || matchedItems.length === 0) {
    throw new ECIPError(
      `Edge selector "${typeof selector === 'string' ? selector : 'ql.edges()'}" matched 0 edges.`,
      loc,
      'Inspect available edge tags ("top", "bottom", "vertical", "horizontal", "circle", "all") or adjust your QL predicates.'
    );
  }

  const hashSet = new Set(matchedItems.map((it) => (it.raw || it.edge || it).hashCode));
  return (finder) => finder.when(({ element }) => hashSet.has(element.hashCode));
}

function buildFaceFilter(model, selector, loc) {
  const shape = unwrapShape(model, loc);
  let matchedItems;
  if (selector instanceof QLQuery) {
    matchedItems = selector.resolve(model);
  } else if (Array.isArray(selector)) {
    matchedItems = selector;
  } else if (typeof selector === 'string') {
    const s = selector.trim().toLowerCase();
    matchedItems = ql.faces().where(ql.tag(s)).resolve(model);
  } else {
    throw new ECIPError(
      `Unsupported face selector type: ${typeof selector}`,
      loc,
      'Use a semantic face tag ("top", "bottom", "front", "back", "left", "right") or ql.faces() query.'
    );
  }

  if (!matchedItems || matchedItems.length === 0) {
    throw new ECIPError(
      `Face selector "${typeof selector === 'string' ? selector : 'ql.faces()'}" matched 0 faces.`,
      loc,
      'Use one of "top", "bottom", "front", "back", "left", "right" or inspect face tags in the 3D viewport.'
    );
  }

  const hashSet = new Set(matchedItems.map((it) => (it.raw || it).hashCode));
  return (finder) => finder.when(({ element }) => hashSet.has(element.hashCode));
}

/**
 * Create an isolated ECIP execution environment (supports SimpleWorkplane stack)
 */
export function createECIPEnvironment() {
  const wpStack = [{ origin: [0, 0, 0], plane: 'XY' }];
  const logs = [];
  const assertions = [];

  const currentWP = () => wpStack[wpStack.length - 1];

  function applyWP(shape) {
    const wp = currentWP();
    let s = shape;
    if (wp.plane === 'XZ') s = s.rotate(-90, [0, 0, 0], [1, 0, 0]);
    else if (wp.plane === 'YZ') s = s.rotate(90, [0, 0, 0], [0, 1, 0]);
    const [ox, oy, oz] = wp.origin;
    if (ox !== 0 || oy !== 0 || oz !== 0) {
      s = s.translate(ox, oy, oz);
    }
    return s;
  }

  function ensurePositive(val, paramName, loc) {
    const n = Number(val);
    if (!Number.isFinite(n) || n <= EPS) {
      throw new ECIPError(
        `Parameter "${paramName}" must be a positive number (received ${val}).`,
        loc,
        `Set "${paramName}" to a value strictly greater than 0 mm.`
      );
    }
    return n;
  }

  // ---- Workplane context helper (Explicit Context) ----
  function SimpleWorkplane({ origin = [0, 0, 0], plane = 'XY' } = {}, fn) {
    const prev = currentWP();
    const nextOrigin = [
      prev.origin[0] + (origin[0] || 0),
      prev.origin[1] + (origin[1] || 0),
      prev.origin[2] + (origin[2] || 0),
    ];
    wpStack.push({ origin: nextOrigin, plane });
    try {
      return fn({ origin: nextOrigin, plane });
    } finally {
      wpStack.pop();
    }
  }

  // ---- 1. Creation Functions ----
  function make_box_rsolid(width, depth, height, opts = {}) {
    const loc = 'make_box_rsolid';
    // Support both (w, d, h) and ({ width, depth, height })
    let w = width, d = depth, h = height, o = opts;
    if (typeof width === 'object' && width !== null) {
      w = width.width ?? width.x ?? width.w;
      d = width.depth ?? width.y ?? width.d ?? width.height;
      h = width.height ?? width.z ?? width.h ?? width.depth;
      o = width;
    }
    w = ensurePositive(w, 'width', loc);
    d = ensurePositive(d, 'depth', loc);
    h = ensurePositive(h, 'height', loc);

    // makeBaseBox is centered on X, Y and goes from Z=0 to Z=h (matches sand3d convention!)
    let s = replicad.makeBaseBox(w, d, h);
    if (o.centered === true) s = s.translate(0, 0, -h / 2);
    if (o.origin) s = s.translate(o.origin[0] || 0, o.origin[1] || 0, o.origin[2] || 0);
    s = applyWP(s);
    return new TaggedSolid(s, {
      name: o.name || 'box',
      tags: ['primitive.box'],
      metadata: { primitive: 'box', width: w, depth: d, height: h },
      lineage: ['make_box_rsolid'],
    });
  }

  function make_rounded_box_rsolid(width, depth, height, radius = 2, opts = {}) {
    const loc = 'make_rounded_box_rsolid';
    const w = ensurePositive(width, 'width', loc);
    const d = ensurePositive(depth, 'depth', loc);
    const h = ensurePositive(height, 'height', loc);
    const r = Math.min(Math.max(0, Number(radius)), Math.min(w, d) / 2 - 0.05);
    let s = replicad.drawRoundedRectangle(w, d, r).sketchOnPlane('XY').extrude(h);
    if (opts.origin) s = s.translate(opts.origin[0] || 0, opts.origin[1] || 0, opts.origin[2] || 0);
    s = applyWP(s);
    return new TaggedSolid(s, {
      name: opts.name || 'rounded_box',
      tags: ['primitive.rounded_box'],
      metadata: { primitive: 'rounded_box', width: w, depth: d, height: h, radius: r },
      lineage: ['make_rounded_box_rsolid'],
    });
  }

  function make_cylinder_rsolid(radius, height, opts = {}) {
    const loc = 'make_cylinder_rsolid';
    let r = radius, h = height, o = opts;
    if (typeof radius === 'object' && radius !== null) {
      r = radius.radius ?? (radius.diameter ? radius.diameter / 2 : undefined);
      h = radius.height;
      o = radius;
    }
    r = ensurePositive(r, 'radius', loc);
    h = ensurePositive(h, 'height', loc);
    let s = replicad.makeCylinder(r, h, [0, 0, 0], [0, 0, 1]);
    if (o.centered === true) s = s.translate(0, 0, -h / 2);
    if (o.origin) s = s.translate(o.origin[0] || 0, o.origin[1] || 0, o.origin[2] || 0);
    s = applyWP(s);
    return new TaggedSolid(s, {
      name: o.name || 'cylinder',
      tags: ['primitive.cylinder'],
      metadata: { primitive: 'cylinder', radius: r, height: h },
      lineage: ['make_cylinder_rsolid'],
    });
  }

  function make_tube_rsolid(outerRadius, innerRadius, height, opts = {}) {
    const loc = 'make_tube_rsolid';
    const ro = ensurePositive(outerRadius, 'outerRadius', loc);
    const ri = ensurePositive(innerRadius, 'innerRadius', loc);
    const h = ensurePositive(height, 'height', loc);
    if (ri >= ro) {
      throw new ECIPError(
        `innerRadius (${ri}) must be smaller than outerRadius (${ro}).`,
        loc,
        `Ensure innerRadius < outerRadius (wall thickness = outerRadius - innerRadius > 0).`
      );
    }
    const outer = make_cylinder_rsolid(ro, h, opts);
    const inner = make_cylinder_rsolid(ri, h + 2, {
      ...opts,
      origin: [opts.origin?.[0] || 0, opts.origin?.[1] || 0, (opts.origin?.[2] || 0) - 1],
    });
    return cut_rsolidlist(outer, inner);
  }

  function make_sphere_rsolid(radius, opts = {}) {
    const loc = 'make_sphere_rsolid';
    const r = ensurePositive(radius, 'radius', loc);
    let s = replicad.makeSphere(r);
    if (opts.origin) s = s.translate(opts.origin[0] || 0, opts.origin[1] || 0, opts.origin[2] || 0);
    s = applyWP(s);
    return new TaggedSolid(s, {
      name: opts.name || 'sphere',
      tags: ['primitive.sphere'],
      metadata: { primitive: 'sphere', radius: r },
      lineage: ['make_sphere_rsolid'],
    });
  }

  function make_cone_rsolid(bottomRadius, topRadius, height, opts = {}) {
    const loc = 'make_cone_rsolid';
    const r1 = ensurePositive(bottomRadius, 'bottomRadius', loc);
    const r2 = Math.max(0.01, Number(topRadius));
    const h = ensurePositive(height, 'height', loc);
    const s1 = replicad.sketchCircle(r1, { plane: 'XY', origin: 0 });
    const s2 = replicad.sketchCircle(r2, { plane: 'XY', origin: h });
    let s = s1.loftWith(s2);
    if (opts.origin) s = s.translate(opts.origin[0] || 0, opts.origin[1] || 0, opts.origin[2] || 0);
    s = applyWP(s);
    return new TaggedSolid(s, {
      name: opts.name || 'cone',
      tags: ['primitive.cone'],
      metadata: { primitive: 'cone', bottomRadius: r1, topRadius: r2, height: h },
      lineage: ['make_cone_rsolid'],
    });
  }

  function make_polygon_prism_rsolid(radius, sides, height, opts = {}) {
    const loc = 'make_polygon_prism_rsolid';
    const r = ensurePositive(radius, 'radius', loc);
    const n = Math.max(3, Math.round(Number(sides)));
    const h = ensurePositive(height, 'height', loc);
    let s = replicad.drawPolysides(r, n).sketchOnPlane('XY').extrude(h);
    if (opts.origin) s = s.translate(opts.origin[0] || 0, opts.origin[1] || 0, opts.origin[2] || 0);
    s = applyWP(s);
    return new TaggedSolid(s, {
      name: opts.name || `polygon_${n}`,
      tags: ['primitive.polygon'],
      metadata: { primitive: 'polygon', radius: r, sides: n, height: h },
      lineage: ['make_polygon_prism_rsolid'],
    });
  }

  function make_slot_rsolid(length, width, height, opts = {}) {
    const loc = 'make_slot_rsolid';
    const l = ensurePositive(length, 'length', loc);
    const w = ensurePositive(width, 'width', loc);
    const h = ensurePositive(height, 'height', loc);
    const r = Math.min(w / 2 - 0.01, l / 2 - 0.01);
    let s = replicad.drawRoundedRectangle(l, w, r).sketchOnPlane('XY').extrude(h);
    if (opts.origin) s = s.translate(opts.origin[0] || 0, opts.origin[1] || 0, opts.origin[2] || 0);
    s = applyWP(s);
    return new TaggedSolid(s, {
      name: opts.name || 'slot',
      tags: ['primitive.slot'],
      metadata: { primitive: 'slot', length: l, width: w, height: h },
      lineage: ['make_slot_rsolid'],
    });
  }

  // ---- 2. 2D Profile & 3D Operations (Extrude, Revolve, Loft, Sweep) ----
  function make_profile_rdrawing(points2d, opts = {}) {
    const loc = 'make_profile_rdrawing';
    if (!Array.isArray(points2d) || points2d.length < 3) {
      throw new ECIPError(
        'Profile requires an array of at least 3 [x, y] 2D points.',
        loc,
        'Pass an array like [[0,0], [20,0], [20,10], [0,10]].'
      );
    }
    let pen = replicad.draw(points2d[0]);
    for (let i = 1; i < points2d.length; i++) {
      pen = pen.lineTo(points2d[i]);
    }
    const drawing = pen.close();
    return { _drawing: drawing, plane: opts.plane || 'XY', offset: opts.offset || 0 };
  }

  function extrude_rsolid(profile, height, opts = {}) {
    const loc = 'extrude_rsolid';
    const h = ensurePositive(height, 'height', loc);
    let drawing = profile?._drawing || profile;
    if (Array.isArray(profile)) {
      drawing = make_profile_rdrawing(profile, opts)._drawing;
    }
    if (!drawing || typeof drawing.sketchOnPlane !== 'function') {
      throw new ECIPError(
        'Invalid 2D profile passed to extrude_rsolid.',
        loc,
        'Pass a 2D point array [[x,y],...] or a drawing created by make_profile_rdrawing / replicad.draw*.'
      );
    }
    const plane = opts.plane || profile?.plane || 'XY';
    const offset = opts.offset ?? profile?.offset ?? 0;
    let s = drawing.sketchOnPlane(plane, offset).extrude(h);
    s = applyWP(s);
    return new TaggedSolid(s, {
      name: opts.name || 'extrusion',
      tags: ['op.extrude'],
      metadata: { op: 'extrude', height: h, plane },
      lineage: ['extrude_rsolid'],
    });
  }

  function revolve_rsolid(points2d, axis = [0, 0, 1], opts = {}) {
    const loc = 'revolve_rsolid';
    if (!Array.isArray(points2d) || points2d.length < 3) {
      throw new ECIPError(
        'revolve_rsolid requires an array of at least 3 [r, z] profile points (with r >= 0).',
        loc,
        'Define a closed profile in the XZ plane, e.g. [[0,0], [20,0], [20,15], [12,15], [12,40], [0,40]].'
      );
    }
    let pen = replicad.draw(points2d[0]);
    for (let i = 1; i < points2d.length; i++) {
      pen = pen.lineTo(points2d[i]);
    }
    const drawing = pen.close();
    const plane = opts.plane || 'XZ';
    let s = drawing.sketchOnPlane(plane).revolve(axis);
    s = applyWP(s);
    return new TaggedSolid(s, {
      name: opts.name || 'revolve',
      tags: ['op.revolve'],
      metadata: { op: 'revolve', pointCount: points2d.length },
      lineage: ['revolve_rsolid'],
    });
  }

  function loft_rsolid(sections, opts = {}) {
    const loc = 'loft_rsolid';
    if (!Array.isArray(sections) || sections.length < 2) {
      throw new ECIPError(
        'loft_rsolid requires at least 2 cross-section definitions.',
        loc,
        'Pass [{ type: "rect", width: 60, depth: 60, z: 0, r: 4 }, { type: "circle", radius: 22, z: 50 }].'
      );
    }
    const sketches = sections.map((sec, idx) => {
      const z = Number(sec.z ?? idx * 20);
      const plane = sec.plane || 'XY';
      if (sec.type === 'circle') {
        return replicad.drawCircle(ensurePositive(sec.radius, `sections[${idx}].radius`, loc)).sketchOnPlane(plane, z);
      }
      if (sec.type === 'rect' || sec.type === 'rectangle') {
        const w = ensurePositive(sec.width, `sections[${idx}].width`, loc);
        const d = ensurePositive(sec.depth ?? sec.height ?? w, `sections[${idx}].depth`, loc);
        const r = Number(sec.r ?? sec.radius ?? 0);
        return (r > 0 ? replicad.drawRoundedRectangle(w, d, r) : replicad.drawRectangle(w, d)).sketchOnPlane(plane, z);
      }
      if (sec.type === 'polygon') {
        return replicad.drawPolysides(ensurePositive(sec.radius, `sections[${idx}].radius`, loc), sec.sides || 6).sketchOnPlane(plane, z);
      }
      throw new ECIPError(
        `Unknown loft section type "${sec.type}" at index ${idx}.`,
        loc,
        'Use section type "circle", "rect", or "polygon".'
      );
    });

    let s = sketches[0].loftWith(sketches.slice(1), { ruled: Boolean(opts.ruled) });
    s = applyWP(s);
    return new TaggedSolid(s, {
      name: opts.name || 'loft',
      tags: ['op.loft'],
      metadata: { op: 'loft', sectionCount: sections.length },
      lineage: ['loft_rsolid'],
    });
  }

  function helical_sweep_rsolid(coilRadius, wireRadius, pitch, turns, opts = {}) {
    const loc = 'helical_sweep_rsolid';
    const R = ensurePositive(coilRadius, 'coilRadius', loc);
    const rw = ensurePositive(wireRadius, 'wireRadius', loc);
    const p = ensurePositive(pitch, 'pitch', loc);
    const n = ensurePositive(turns, 'turns', loc);
    if (rw * 2 >= p) {
      throw new ECIPError(
        `Wire diameter (${rw * 2} mm) meets or exceeds helix pitch (${p} mm), causing self-intersection.`,
        loc,
        `Increase pitch above ${(rw * 2.2).toFixed(2)} mm or reduce wireRadius.`
      );
    }
    const totalHeight = p * n;
    const helix = replicad.sketchHelix(p, totalHeight, R);
    let s = helix.sweepSketch((plane) => replicad.drawCircle(rw).sketchOnPlane(plane), {
      withContact: true,
    });
    s = applyWP(s);
    return new TaggedSolid(s, {
      name: opts.name || 'helix_spring',
      tags: ['op.helical_sweep'],
      metadata: { coilRadius: R, wireRadius: rw, pitch: p, turns: n },
      lineage: ['helical_sweep_rsolid'],
    });
  }

  // ---- 3. Transformations ----
  function translate_shape(solid, dx = 0, dy = 0, dz = 0) {
    const loc = 'translate_shape';
    const raw = unwrapShape(solid, loc);
    const moved = Array.isArray(dx)
      ? raw.clone().translate(dx[0] || 0, dx[1] || 0, dx[2] || 0)
      : raw.clone().translate(Number(dx) || 0, Number(dy) || 0, Number(dz) || 0);
    return solid instanceof TaggedSolid
      ? solid.clone(moved, { lineage: ['translate_shape'] })
      : new TaggedSolid(moved, { lineage: ['translate_shape'] });
  }

  function rotate_shape(solid, angleDeg, axis = [0, 0, 1], center = [0, 0, 0]) {
    const loc = 'rotate_shape';
    const raw = unwrapShape(solid, loc);
    const dir =
      axis === 'x' || axis === 'X' ? [1, 0, 0] :
      axis === 'y' || axis === 'Y' ? [0, 1, 0] :
      axis === 'z' || axis === 'Z' ? [0, 0, 1] : axis;
    const rotated = raw.clone().rotate(Number(angleDeg) || 0, center, dir);
    return solid instanceof TaggedSolid
      ? solid.clone(rotated, { lineage: ['rotate_shape'] })
      : new TaggedSolid(rotated, { lineage: ['rotate_shape'] });
  }

  function mirror_shape(solid, plane = 'YZ', origin = [0, 0, 0]) {
    const loc = 'mirror_shape';
    const raw = unwrapShape(solid, loc);
    const mirrored = raw.clone().mirror(plane, origin);
    return solid instanceof TaggedSolid
      ? solid.clone(mirrored, { lineage: ['mirror_shape'] })
      : new TaggedSolid(mirrored, { lineage: ['mirror_shape'] });
  }

  function scale_shape(solid, factor = 1, center = [0, 0, 0]) {
    const loc = 'scale_shape';
    const f = ensurePositive(factor, 'factor', loc);
    const raw = unwrapShape(solid, loc);
    const scaled = raw.clone().scale(f, center);
    return solid instanceof TaggedSolid
      ? solid.clone(scaled, { lineage: ['scale_shape'] })
      : new TaggedSolid(scaled, { lineage: ['scale_shape'] });
  }

  // ---- 4. Boolean Operations ----
  function flattenSolids(args) {
    const out = [];
    for (const a of args) {
      if (Array.isArray(a)) out.push(...a);
      else if (a != null) out.push(a);
    }
    return out;
  }

  function union_rsolidlist(...args) {
    const loc = 'union_rsolidlist';
    const list = flattenSolids(args);
    if (list.length === 0) {
      throw new ECIPError('union_rsolidlist received an empty list.', loc, 'Pass at least two solids to fuse.');
    }
    let acc = unwrapShape(list[0], loc).clone();
    for (let i = 1; i < list.length; i++) {
      try {
        acc = acc.fuse(unwrapShape(list[i], `${loc}[${i}]`));
      } catch (err) {
        throw new ECIPError(
          `Boolean union failed on solid #${i}: ${err?.message || err}`,
          loc,
          'Ensure solids overlap cleanly or share a valid boundary without degenerate tangent slivers.'
        );
      }
    }
    const base = list[0] instanceof TaggedSolid ? list[0] : new TaggedSolid(acc);
    return base.clone(acc, {
      tags: ['origin.body', 'op.union'],
      lineage: ['union_rsolidlist'],
    });
  }

  function cut_rsolidlist(baseSolid, ...tools) {
    const loc = 'cut_rsolidlist';
    const toolList = flattenSolids(tools);
    let acc = unwrapShape(baseSolid, loc).clone();
    for (let i = 0; i < toolList.length; i++) {
      try {
        acc = acc.cut(unwrapShape(toolList[i], `${loc}.tool[${i}]`));
      } catch (err) {
        throw new ECIPError(
          `Boolean cut failed on tool #${i}: ${err?.message || err}`,
          loc,
          'Extend the cutting tool slightly (e.g. +1 mm) past coplanar faces so OpenCASCADE avoids coplanar grazing ambiguity.'
        );
      }
    }
    const base = baseSolid instanceof TaggedSolid ? baseSolid : new TaggedSolid(acc);
    return base.clone(acc, {
      tags: ['origin.body', 'op.cut.generated'],
      metadata: { 'track.event': 'generated' },
      lineage: ['cut_rsolidlist'],
    });
  }

  function intersect_rsolidlist(...args) {
    const loc = 'intersect_rsolidlist';
    const list = flattenSolids(args);
    if (list.length < 2) {
      throw new ECIPError('intersect_rsolidlist requires at least two solids.', loc, 'Pass two overlapping solids.');
    }
    let acc = unwrapShape(list[0], loc).clone();
    for (let i = 1; i < list.length; i++) {
      acc = acc.intersect(unwrapShape(list[i], `${loc}[${i}]`));
    }
    return new TaggedSolid(acc, { tags: ['op.intersect'], lineage: ['intersect_rsolidlist'] });
  }

  // ---- 5. Advanced Features (Fillet, Chamfer, Shell, Holes) ----
  function fillet_rsolid(solid, selectorOrRadius, radiusMaybe) {
    const loc = 'fillet_rsolid';
    let selector = 'all';
    let radius = radiusMaybe;
    if (typeof selectorOrRadius === 'number' && radiusMaybe === undefined) {
      radius = selectorOrRadius;
      selector = 'all';
    } else {
      selector = selectorOrRadius;
    }
    radius = ensurePositive(radius, 'radius', loc);
    const raw = unwrapShape(solid, loc);
    const filterFn = buildEdgeFilter(solid, selector, loc);
    try {
      const next = filterFn ? raw.clone().fillet(radius, filterFn) : raw.clone().fillet(radius);
      return solid instanceof TaggedSolid
        ? solid.clone(next, { tags: ['op.fillet'], lineage: [`fillet_rsolid(${radius})`] })
        : new TaggedSolid(next, { lineage: [`fillet_rsolid(${radius})`] });
    } catch (err) {
      throw new ECIPError(
        `Fillet with radius ${radius} mm failed on selector "${typeof selector === 'string' ? selector : 'ql'}": ${err?.message || 'kernel geometry constraint exceeded'}.`,
        loc,
        `Reduce fillet radius (e.g. try ${(radius * 0.5).toFixed(2)} mm) so it fits inside adjacent wall thickness and edge lengths, or narrow the edge selector.`
      );
    }
  }

  function chamfer_rsolid(solid, selectorOrDist, distMaybe) {
    const loc = 'chamfer_rsolid';
    let selector = 'all';
    let dist = distMaybe;
    if (typeof selectorOrDist === 'number' && distMaybe === undefined) {
      dist = selectorOrDist;
      selector = 'all';
    } else {
      selector = selectorOrDist;
    }
    dist = ensurePositive(dist, 'distance', loc);
    const raw = unwrapShape(solid, loc);
    const filterFn = buildEdgeFilter(solid, selector, loc);
    try {
      const next = filterFn ? raw.clone().chamfer(dist, filterFn) : raw.clone().chamfer(dist);
      return solid instanceof TaggedSolid
        ? solid.clone(next, { tags: ['op.chamfer'], lineage: [`chamfer_rsolid(${dist})`] })
        : new TaggedSolid(next, { lineage: [`chamfer_rsolid(${dist})`] });
    } catch (err) {
      throw new ECIPError(
        `Chamfer with distance ${dist} mm failed on selector "${typeof selector === 'string' ? selector : 'ql'}": ${err?.message || 'kernel constraint exceeded'}.`,
        loc,
        `Reduce chamfer distance (e.g. ${(dist * 0.5).toFixed(2)} mm) or select a simpler edge subset (e.g. "top" or "vertical").`
      );
    }
  }

  function shell_rsolid(solid, faceSelector = 'top', thickness = 2) {
    const loc = 'shell_rsolid';
    const t = ensurePositive(thickness, 'thickness', loc);
    const raw = unwrapShape(solid, loc);
    const filterFn = buildFaceFilter(solid, faceSelector, loc);
    try {
      // Positive thickness in replicad shells inward, preserving exact outer dimensions
      const next = raw.clone().shell(t, filterFn);
      return solid instanceof TaggedSolid
        ? solid.clone(next, { tags: ['op.shell'], metadata: { wall_thickness: t }, lineage: [`shell_rsolid(${t})`] })
        : new TaggedSolid(next, { lineage: [`shell_rsolid(${t})`] });
    } catch (err) {
      throw new ECIPError(
        `Shell operation (thickness=${t} mm, open face="${typeof faceSelector === 'string' ? faceSelector : 'ql'}") failed: ${err?.message || 'self-intersecting offset'}.`,
        loc,
        `Ensure wall thickness (${t} mm) is smaller than half the minimum part dimension and apply shell before tiny fillets.`
      );
    }
  }

  function hole_rsolid(solid, diameter, positions = [[0, 0]], opts = {}) {
    const loc = 'hole_rsolid';
    const d = ensurePositive(diameter, 'diameter', loc);
    const r = d / 2;
    const raw = unwrapShape(solid, loc);
    const b = getBounds(raw);
    const depth = opts.depth != null ? ensurePositive(opts.depth, 'depth', loc) : b.dz + 4;
    const startZ = opts.depth != null ? b.maxZ - depth : b.minZ - 2;
    const pts = Array.isArray(positions[0]) ? positions : [positions];
    const tools = pts.map(([x, y]) =>
      make_cylinder_rsolid(r, depth + 2, { origin: [x || 0, y || 0, startZ] })
    );
    return cut_rsolidlist(solid, tools);
  }

  // ---- 6. Patterns ----
  function linear_pattern_rsolidlist(solid, countX = 2, spacingX = 20, countY = 1, spacingY = 0, opts = {}) {
    const loc = 'linear_pattern_rsolidlist';
    const cx = Math.max(1, Math.round(Number(countX)));
    const cy = Math.max(1, Math.round(Number(countY)));
    const centered = opts.centered !== false;
    const list = [];
    for (let ix = 0; ix < cx; ix++) {
      for (let iy = 0; iy < cy; iy++) {
        const dx = centered ? (ix - (cx - 1) / 2) * spacingX : ix * spacingX;
        const dy = centered ? (iy - (cy - 1) / 2) * spacingY : iy * spacingY;
        list.push(translate_shape(solid, dx, dy, 0));
      }
    }
    return list;
  }

  function radial_pattern_rsolidlist(solid, count = 6, radius = 0, opts = {}) {
    const loc = 'radial_pattern_rsolidlist';
    const n = Math.max(1, Math.round(Number(count)));
    const startAngle = Number(opts.startAngle || 0);
    const list = [];
    for (let i = 0; i < n; i++) {
      const deg = startAngle + (360 * i) / n;
      const rad = (deg * Math.PI) / 180;
      let inst = solid;
      if (radius > 0) {
        inst = translate_shape(solid, radius * Math.cos(rad), radius * Math.sin(rad), 0);
      } else {
        inst = rotate_shape(solid, deg, [0, 0, 1], opts.center || [0, 0, 0]);
      }
      list.push(inst);
    }
    return list;
  }

  // ---- 7. Semantic Grid / Bolt Circle Point Generators (sand3d-style) ----
  function grid_points(cols, rows, spacingX, spacingY) {
    const pts = [];
    for (let ix = 0; ix < cols; ix++) {
      for (let iy = 0; iy < rows; iy++) {
        pts.push([(ix - (cols - 1) / 2) * spacingX, (iy - (rows - 1) / 2) * spacingY]);
      }
    }
    return pts;
  }

  function circle_points(count, pcd, startAngleDeg = 0) {
    const pts = [];
    const r = pcd / 2;
    for (let i = 0; i < count; i++) {
      const a = ((startAngleDeg + (360 * i) / count) * Math.PI) / 180;
      pts.push([r * Math.cos(a), r * Math.sin(a)]);
    }
    return pts;
  }

  // ---- 8. Verifiable Engineering Assertions (sand3d-inspired) ----
  function assert_bbox(solid, expected = {}, tol = 0.5) {
    const raw = unwrapShape(solid, 'assert_bbox');
    const b = getBounds(raw);
    const checks = [];
    if (expected.x != null) checks.push(['X', b.dx, expected.x]);
    if (expected.y != null) checks.push(['Y', b.dy, expected.y]);
    if (expected.z != null) checks.push(['Z', b.dz, expected.z]);
    for (const [axis, actual, exp] of checks) {
      const pass = Math.abs(actual - exp) <= tol;
      assertions.push({
        check: `BBox.${axis} ≈ ${exp} mm`,
        actual: `${actual.toFixed(2)} mm`,
        pass,
      });
      if (!pass) {
        throw new ECIPError(
          `Geometry assertion failed: BoundingBox ${axis} is ${actual.toFixed(2)} mm, expected ${exp} ± ${tol} mm.`,
          'assert_bbox',
          `Verify dimensional parameters along the ${axis} axis.`
        );
      }
    }
    return solid;
  }

  function assert_volume(solid, minVolMm3 = 1) {
    const raw = unwrapShape(solid, 'assert_volume');
    const vol = replicad.measureVolume(raw);
    const pass = vol >= minVolMm3;
    assertions.push({
      check: `Volume >= ${minVolMm3} mm³`,
      actual: `${vol.toFixed(1)} mm³`,
      pass,
    });
    if (!pass) {
      throw new ECIPError(
        `Volume assertion failed: computed volume ${vol.toFixed(2)} mm³ < ${minVolMm3} mm³.`,
        'assert_volume',
        'Ensure boolean cuts did not remove the entire solid.'
      );
    }
    return solid;
  }

  function make_assembly(name = 'Product_Assembly') {
    return new CADAssembly(name);
  }

  function log(...args) {
    logs.push(args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
  }

  return {
    api: {
      // Assembly
      make_assembly,
      // Creation
      make_box_rsolid,
      make_rounded_box_rsolid,
      make_cylinder_rsolid,
      make_tube_rsolid,
      make_sphere_rsolid,
      make_cone_rsolid,
      make_polygon_prism_rsolid,
      make_slot_rsolid,
      make_profile_rdrawing,
      // 3D Operations
      extrude_rsolid,
      revolve_rsolid,
      loft_rsolid,
      helical_sweep_rsolid,
      // Transforms
      translate_shape,
      rotate_shape,
      mirror_shape,
      scale_shape,
      // Booleans
      union_rsolidlist,
      cut_rsolidlist,
      intersect_rsolidlist,
      // Advanced Features
      fillet_rsolid,
      chamfer_rsolid,
      shell_rsolid,
      hole_rsolid,
      // Patterns & Point helpers
      linear_pattern_rsolidlist,
      radial_pattern_rsolidlist,
      grid_points,
      circle_points,
      // Workplane & QL
      SimpleWorkplane,
      ql,
      // Verification & Logging
      assert_bbox,
      assert_volume,
      log,
      // Direct access for advanced users
      replicad,
      Math,
    },
    getLogs: () => logs,
    getAssertions: () => assertions,
  };
}
