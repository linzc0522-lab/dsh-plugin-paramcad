/**
 * Compact ECIP (SimpleCADAPI) Reference Specification (`Anno` ⊆ K)
 * Designed following sand3d (3.6k-token compact vocabulary) + CADDesigner (Section 4.4 structured annotations)
 * so any LLM can write valid parametric B-Rep CAD scripts in one shot.
 */

export const ECIP_API_DOCS = `# ECIP Parametric CAD API (OpenCASCADE B-Rep, Units: mm)
Rules:
1. Units are millimeters (mm). Every primitive starts at Z=0 and is centered on X and Y (unless origin=[x,y,z] is passed).
2. Explicit Context Imperative Paradigm: every operation takes explicit solid(s) and returns a new TaggedSolid. Always end with \`return model;\`.
3. Never hardcode dimensions inside geometry calls when they should be parameters — reference parameter variable names directly (they are injected into scope).
4. Use semantic selectors via \`ql\` or tag strings ("top", "bottom", "vertical", "horizontal", "circle", "top_rim", "all") instead of brittle indices.
5. Extend boolean cutting tools by +1..2 mm past outer faces to avoid coplanar grazing issues.

## Multi-Part Product Assemblies (Tool Cabinets, Desks, Racks, Equipment Cabinets)
For multi-component products, ALWAYS use \`make_assembly(name)\` instead of fusing everything into one monochrome solid so that:
- Each sub-part has its own name, industrial color, material, and optional \`explodeDir: [dx, dy, dz]\` for Exploded View!
- Exported STEP AP214 preserves named multi-body assemblies in SolidWorks / UG NX / Creo / Fusion 360 / CATIA / AutoCAD!
\`\`\`js
const asm = make_assembly("Tool_Cabinet");
asm.add(shell_solid, { name: "Cabinet_Body", color: "#b91c1c", material: "SPCC钢板", explodeDir: [0, 0.4, 0] });
asm.add(drawer_solid, { name: "Drawer_1", color: "#334155", material: "抽屉", explodeDir: [0, -1.2, 0] });
return asm;
\`\`\`

## Creation Functions
- make_box_rsolid(width, depth, height, { origin?: [x,y,z], centered?: bool, name?: string }) -> Solid
- make_rounded_box_rsolid(width, depth, height, radius, { origin?: [x,y,z] }) -> Solid
- make_cylinder_rsolid(radius, height, { origin?: [x,y,z], centered?: bool }) -> Solid
- make_tube_rsolid(outerRadius, innerRadius, height, { origin?: [x,y,z] }) -> Solid
- make_sphere_rsolid(radius, { origin?: [x,y,z] }) -> Solid
- make_cone_rsolid(bottomRadius, topRadius, height, { origin?: [x,y,z] }) -> Solid
- make_polygon_prism_rsolid(radius, sides, height, { origin?: [x,y,z] }) -> Solid
- make_slot_rsolid(length, width, height, { origin?: [x,y,z] }) -> Solid

## 3D Modeling Operations
- extrude_rsolid(points2d, height, { plane?: "XY"|"XZ"|"YZ", offset?: number }) -> Solid
  // points2d: [[x1,y1], [x2,y2], ...] closed polygon
- revolve_rsolid(points2d_rz, axis=[0,0,1], { plane?: "XZ" }) -> Solid
  // points2d_rz: [[r,z], ...] with r >= 0, revolved 360 deg around Z
- loft_rsolid(sections, { ruled?: bool }) -> Solid
  // section: { type: "rect", width, depth, r?, z } | { type: "circle", radius, z } | { type: "polygon", radius, sides, z }
- helical_sweep_rsolid(coilRadius, wireRadius, pitch, turns) -> Solid

## Transformations & Booleans
- translate_shape(solid, dx, dy, dz) -> Solid
- rotate_shape(solid, angleDeg, axis="Z"|"X"|"Y"|[x,y,z], center=[0,0,0]) -> Solid
- mirror_shape(solid, plane="YZ"|"XZ"|"XY", origin=[0,0,0]) -> Solid
- union_rsolidlist(s1, s2, ... | arrayOfSolids) -> Solid
- cut_rsolidlist(baseSolid, tool1, tool2, ... | arrayOfTools) -> Solid
- intersect_rsolidlist(s1, s2) -> Solid

## Features, Patterns & Workplanes
- fillet_rsolid(solid, selectorOrQL, radius) -> Solid
- chamfer_rsolid(solid, selectorOrQL, distance) -> Solid
- shell_rsolid(solid, faceTag="top"|"bottom"|"front"|"back"|"left"|"right", thickness) -> Solid
- hole_rsolid(solid, diameter, positions2d, { depth?: number }) -> Solid
- linear_pattern_rsolidlist(solid, countX, spacingX, countY=1, spacingY=0) -> Solid[]
- radial_pattern_rsolidlist(solid, count, radius=0, { startAngle?: 0 }) -> Solid[]
- grid_points(cols, rows, spacingX, spacingY) -> [x,y][]
- circle_points(count, pcd, startAngleDeg=0) -> [x,y][]
- SimpleWorkplane({ origin: [x,y,z], plane: "XY"|"XZ"|"YZ" }, (_wp) => { ... })

## Query Language (ql) & Assertions
- ql.edges().where(ql.tag("top"|"bottom"|"vertical"|"horizontal"|"circle"|"top_rim"|"all")).order_by(ql.center_axis("z"), true).take(1)
- ql.faces().where(ql.tag("top"|"bottom"|"side"|"cylindrical"))
- assert_bbox(solid, { x?, y?, z? }, tol=0.5)
- assert_volume(solid, minVolMm3)
`;
