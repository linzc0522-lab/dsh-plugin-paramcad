/**
 * Structured Parametric Case Knowledge Base (CADDesigner `Case` ⊆ K)
 * Built-in industrial templates covering:
 *  - Bolt Flange (CADDesigner Fig. 1)
 *  - Dev Board Parametric Enclosure (SolidCraft Raspberry Pi scenario)
 *  - L-Bracket with Reinforcement Rib (sand3d bracket)
 *  - Stepped Drive Shaft (revolve_rsolid)
 *  - Extruded Finned Heatsink (linear_pattern_rsolidlist)
 *  - Socket Head Cap Screw (standard fastener)
 *  - Square-to-Round Transition Duct (loft_rsolid + shell_rsolid)
 *  - Helical Compression Spring (helical_sweep_rsolid)
 * Plus persistent user-saved cases in localStorage (self-evolving KB!)
 */

const STORAGE_KEY = 'paramcad_user_cases_v1';

export const BUILTIN_CASES = [
  {
    id: 'flange_8hole',
    name: '工业 8 孔法兰盘 (Bolt Flange)',
    category: '标准连接件',
    tags: ['法兰', 'flange', '螺栓孔', '圆周阵列', '管道', '倒角', 'revolve'],
    description: '对应 CADDesigner Fig.1 经典案例：带中心凸台、通孔与均匀分布螺栓孔的工业法兰盘，可直接导出 STEP 至 SolidWorks 装配。',
    mode: 'timeline',
    params: [
      { key: 'd_out', label: '法兰外径', value: 120, min: 60, max: 240, step: 2, unit: 'mm' },
      { key: 'd_in', label: '中心通孔径', value: 46, min: 16, max: 110, step: 2, unit: 'mm' },
      { key: 'flange_t', label: '法兰盘厚度', value: 16, min: 6, max: 40, step: 1, unit: 'mm' },
      { key: 'hub_d', label: '中心凸台外径', value: 68, min: 30, max: 140, step: 2, unit: 'mm' },
      { key: 'hub_h', label: '凸台总高', value: 30, min: 16, max: 70, step: 1, unit: 'mm' },
      { key: 'pcd', label: '螺栓分度圆', value: 94, min: 45, max: 200, step: 2, unit: 'mm' },
      { key: 'hole_d', label: '螺栓孔径', value: 11, min: 4, max: 24, step: 0.5, unit: 'mm' },
      { key: 'hole_n', label: '螺栓孔数量', value: 8, min: 3, max: 16, step: 1, unit: 'cnt' },
      { key: 'chamfer_d', label: '顶部倒斜角', value: 1.5, min: 0.4, max: 4, step: 0.1, unit: 'mm' },
    ],
    features: [
      {
        id: 'f1',
        name: '法兰底座盘',
        type: 'cylinder',
        suppressed: false,
        props: { radius: 'd_out / 2', height: 'flange_t', x: '0', y: '0', z: '0', operation: 'union' },
      },
      {
        id: 'f2',
        name: '中心加强凸台',
        type: 'cylinder',
        suppressed: false,
        props: { radius: 'hub_d / 2', height: 'hub_h', x: '0', y: '0', z: '0', operation: 'union' },
      },
      {
        id: 'f3',
        name: '中心轴通孔',
        type: 'cylinder',
        suppressed: false,
        props: { radius: 'd_in / 2', height: 'hub_h + 10', x: '0', y: '0', z: '-5', operation: 'cut' },
      },
      {
        id: 'f4',
        name: '圆周螺栓孔阵列',
        type: 'hole_pattern',
        suppressed: false,
        props: { patternType: 'radial', diameter: 'hole_d', count: 'hole_n', pcd: 'pcd' },
      },
      {
        id: 'f5',
        name: '顶面边倒斜角',
        type: 'chamfer',
        suppressed: false,
        props: { selector: 'top', distance: 'chamfer_d' },
      },
    ],
    pipeCode: `cyl(d_out / 2, flange_t)
  | add_cyl(hub_d / 2, hub_h, 0, 0, 0)
  | cut_cyl(d_in / 2, hub_h + 10, 0, 0, -5)
  | hole_circle(hole_d, hole_n, pcd)
  | chamfer("top", chamfer_d)`,
    ecipCode: `// 工业 8 孔法兰盘 (ECIP 显式上下文范式)
const disk = make_cylinder_rsolid(d_out / 2, flange_t, { name: "flange_disk" });
const hub = make_cylinder_rsolid(hub_d / 2, hub_h, { name: "center_hub" });
let model = union_rsolidlist(disk, hub);

// 切除中心通孔
const bore = make_cylinder_rsolid(d_in / 2, hub_h + 10, { origin: [0, 0, -5] });
model = cut_rsolidlist(model, bore);

// 圆周螺栓孔阵列
const bolt_pts = circle_points(hole_n, pcd);
model = hole_rsolid(model, hole_d, bolt_pts);

// QL 语义选择顶部边缘并倒斜角
const top_edges = ql.edges().where(ql.tag("top"));
model = chamfer_rsolid(model, top_edges, chamfer_d);

assert_volume(model, 1000);
return model;`,
  },

  {
    id: 'devboard_enclosure',
    name: '开发板参数化外壳 (Dev Board Box)',
    category: '硬件外壳',
    tags: ['外壳', 'enclosure', '树莓派', '盒子', '壳体', '抽壳', '安装柱', '散热孔', 'box'],
    description: '对应 SolidCraft 典型场景：输入主板长宽、外壳高度与壁厚，自动重算抽壳腔体、四角安装柱、螺丝孔与侧壁接口开孔。',
    mode: 'ecip',
    params: [
      { key: 'board_w', label: '主板长度 (X)', value: 92, min: 50, max: 180, step: 2, unit: 'mm' },
      { key: 'board_d', label: '主板宽度 (Y)', value: 64, min: 40, max: 140, step: 2, unit: 'mm' },
      { key: 'box_h', label: '外壳总高 (Z)', value: 26, min: 14, max: 60, step: 1, unit: 'mm' },
      { key: 'wall_t', label: '壳体壁厚', value: 2.5, min: 1.5, max: 6, step: 0.5, unit: 'mm' },
      { key: 'corner_r', label: '外角圆角 R', value: 6, min: 2, max: 14, step: 0.5, unit: 'mm' },
      { key: 'boss_h', label: '安装柱高度', value: 7, min: 3, max: 16, step: 0.5, unit: 'mm' },
      { key: 'hole_sx', label: '安装孔距 X', value: 68, min: 30, max: 150, step: 2, unit: 'mm' },
      { key: 'hole_sy', label: '安装孔距 Y', value: 44, min: 20, max: 110, step: 2, unit: 'mm' },
      { key: 'port_w', label: '侧壁接口宽', value: 18, min: 8, max: 40, step: 1, unit: 'mm' },
    ],
    features: [],
    pipeCode: `rbox(board_w + wall_t * 2, board_d + wall_t * 2, box_h, corner_r)
  | shell("top", wall_t)
  | cut_box(port_w, wall_t * 4, 10, 0, -(board_d / 2 + wall_t), boss_h + 2)
  | hole_grid(3.2, 2, 2, hole_sx, hole_sy)`,
    ecipCode: `// 开发板参数化外壳 (SolidCraft 场景 + ECIP 显式工作平面)
const outer_w = board_w + wall_t * 2;
const outer_d = board_d + wall_t * 2;

// 1. 生成圆角外箱体并向内抽壳 (顶面开口)
const raw_body = make_rounded_box_rsolid(outer_w, outer_d, box_h, corner_r);
let enclosure = shell_rsolid(raw_body, "top", wall_t);

// 2. 在底板内表面 (z = wall_t) 建立四角 PCB 安装柱
const mount_pts = grid_points(2, 2, hole_sx, hole_sy);
const bosses = mount_pts.map(([x, y]) =>
  make_cylinder_rsolid(3.8, boss_h, { origin: [x, y, wall_t] })
);
enclosure = union_rsolidlist(enclosure, bosses);

// 3. 在安装柱中心钻 M3 螺丝孔 (盲孔/底通孔)
const screw_holes = mount_pts.map(([x, y]) =>
  make_cylinder_rsolid(1.6, wall_t + boss_h + 4, { origin: [x, y, -1] })
);
enclosure = cut_rsolidlist(enclosure, screw_holes);

// 4. 切出前侧板 USB/电源接口窗 + 侧面散热通风槽
const usb_cut = make_box_rsolid(port_w, wall_t * 4, 10, {
  origin: [-board_w * 0.18, -outer_d / 2, wall_t + boss_h],
});
const hdmi_cut = make_box_rsolid(14, wall_t * 4, 8, {
  origin: [board_w * 0.2, -outer_d / 2, wall_t + boss_h],
});
enclosure = cut_rsolidlist(enclosure, usb_cut, hdmi_cut);

// 5. 后侧壁一排散热槽 (线性阵列)
const vent_slot = make_box_rsolid(3.5, wall_t * 4, box_h * 0.42, {
  origin: [0, outer_d / 2, wall_t + 5],
});
const vents = linear_pattern_rsolidlist(vent_slot, 6, 9, 1, 0);
enclosure = cut_rsolidlist(enclosure, vents);

assert_bbox(enclosure, { x: outer_w, y: outer_d, z: box_h });
return enclosure;`,
  },

  {
    id: 'l_bracket_rib',
    name: 'L 型加强筋安装支架 (L-Bracket)',
    category: '结构支架',
    tags: ['支架', 'bracket', 'L型', '加强筋', '安装板', '腰型孔', '圆角'],
    description: '对应 sand3d 经典支架案例升级版：带直角底板、立板、三角形加强筋、圆角与双向安装孔，修改参数即刻联动重算。',
    mode: 'ecip',
    params: [
      { key: 'w', label: '支架总宽 (X)', value: 80, min: 40, max: 160, step: 2, unit: 'mm' },
      { key: 'd', label: '底板深 (Y)', value: 52, min: 30, max: 120, step: 2, unit: 'mm' },
      { key: 'h', label: '立板总高 (Z)', value: 58, min: 30, max: 130, step: 2, unit: 'mm' },
      { key: 't', label: '板材厚度', value: 7, min: 3, max: 16, step: 0.5, unit: 'mm' },
      { key: 'hole_d', label: '安装孔径', value: 6.6, min: 3, max: 14, step: 0.2, unit: 'mm' },
      { key: 'pitch', label: '安装孔间距', value: 48, min: 20, max: 120, step: 2, unit: 'mm' },
      { key: 'rib_t', label: '加强筋厚度', value: 6, min: 3, max: 14, step: 0.5, unit: 'mm' },
      { key: 'fillet_r', label: '边缘圆角', value: 2.0, min: 0.5, max: 5, step: 0.5, unit: 'mm' },
    ],
    features: [],
    pipeCode: `rbox(w, d, t, 4)
  | add_box(w, t, h, 0, -(d - t) / 2, 0)
  | hole(hole_d, -pitch / 2, 8)
  | hole(hole_d, pitch / 2, 8)`,
    ecipCode: `// L 型加强筋安装支架 (ECIP + 2D 草图拉伸)
// 1. 水平底板
const base_plate = make_rounded_box_rsolid(w, d, t, 5);

// 2. 垂直背板 (对齐到 Y 后缘)
const back_plate = make_box_rsolid(w, t, h, {
  origin: [0, -(d - t) / 2, 0],
});

// 3. 中央三角形加强筋 (在 YZ 平面草图拉伸并居中)
const rib_profile = [
  [-(d / 2 - t), t],
  [d / 2 - 8, t],
  [-(d / 2 - t), h - 8],
];
const rib = translate_shape(
  extrude_rsolid(rib_profile, rib_t, { plane: "YZ" }),
  -rib_t / 2, 0, 0
);

let bracket = union_rsolidlist(base_plate, back_plate, rib);

// 4. 底板 2 个安装孔 (沿 X 对称)
const base_holes = [[-pitch / 2, 8], [pitch / 2, 8]];
bracket = hole_rsolid(bracket, hole_d, base_holes);

// 5. 立板 2 个水平通孔 (旋转圆柱作为刀具)
const wall_hole_1 = rotate_shape(
  make_cylinder_rsolid(hole_d / 2, t + 10, { origin: [-pitch / 2, 0, h * 0.62] }),
  90, "X", [-pitch / 2, 0, h * 0.62]
);
const wall_hole_1_pos = translate_shape(wall_hole_1, 0, -(d / 2) + 2, 0);
const wall_hole_2_pos = translate_shape(wall_hole_1_pos, pitch, 0, 0);
bracket = cut_rsolidlist(bracket, wall_hole_1_pos, wall_hole_2_pos);

// 6. 顶面边缘倒圆角
bracket = fillet_rsolid(bracket, ql.edges().where(ql.tag("top")), fillet_r);

assert_bbox(bracket, { x: w, y: d, z: h });
return bracket;`,
  },

  {
    id: 'stepped_shaft',
    name: '精密阶梯传动轴 (Stepped Shaft)',
    category: '轴类回转件',
    tags: ['轴', 'shaft', '阶梯轴', '旋转', 'revolve', '键槽', '传动'],
    description: '使用 revolve_rsolid 旋转成形的多级阶梯传动轴，集成平键槽切削与端部倒斜角，适合 SolidWorks 装配与工程图出图。',
    mode: 'ecip',
    params: [
      { key: 'd1', label: '输入轴径 D1', value: 24, min: 12, max: 50, step: 1, unit: 'mm' },
      { key: 'l1', label: '输入段长 L1', value: 36, min: 15, max: 80, step: 2, unit: 'mm' },
      { key: 'd2', label: '轴承肩径 D2', value: 36, min: 20, max: 70, step: 1, unit: 'mm' },
      { key: 'l2', label: '中段长度 L2', value: 44, min: 15, max: 90, step: 2, unit: 'mm' },
      { key: 'd3', label: '输出轴径 D3', value: 28, min: 14, max: 55, step: 1, unit: 'mm' },
      { key: 'l3', label: '输出段长 L3', value: 32, min: 15, max: 80, step: 2, unit: 'mm' },
      { key: 'key_w', label: '键槽宽度', value: 8, min: 4, max: 14, step: 1, unit: 'mm' },
      { key: 'key_depth', label: '键槽深度', value: 4, min: 2, max: 8, step: 0.5, unit: 'mm' },
    ],
    features: [],
    pipeCode: `cyl(d2 / 2, l2) | chamfer("top", 1.5)`,
    ecipCode: `// 精密阶梯传动轴 (Revolve 旋转成形 + 键槽切削)
const r1 = d1 / 2;
const r2 = d2 / 2;
const r3 = d3 / 2;
const total_l = l1 + l2 + l3;

// 在 XZ 平面定义半剖轮廓并绕 Z 轴 360° 旋转
const profile = [
  [0, 0],
  [r1 - 1.2, 0],
  [r1, 1.2],
  [r1, l1],
  [r2 - 1, l1],
  [r2, l1 + 1],
  [r2, l1 + l2 - 1],
  [r2 - 1, l1 + l2],
  [r3, l1 + l2],
  [r3, total_l - 1.2],
  [r3 - 1.2, total_l],
  [0, total_l],
];

let shaft = revolve_rsolid(profile, [0, 0, 1], { name: "stepped_shaft" });

// 切出输入轴段平键槽
const key_len = Math.max(12, l1 - 10);
const key_tool = make_box_rsolid(key_depth + 4, key_w, key_len, {
  origin: [r1 - key_depth + 2, 0, 5],
});
shaft = cut_rsolidlist(shaft, key_tool);

// 卧式放置 (沿 X 轴方向) 便于观察与 SolidWorks 装配
shaft = rotate_shape(shaft, 90, "Y", [0, 0, 0]);
shaft = translate_shape(shaft, -total_l / 2, 0, r2);

assert_volume(shaft, 5000);
return shaft;`,
  },

  {
    id: 'finned_heatsink',
    name: '多翅片铝合金散热器 (Finned Heatsink)',
    category: '热管理/型材',
    tags: ['散热器', 'heatsink', '散热片', '阵列', 'pattern', '铝型材'],
    description: '利用 linear_pattern_rsolidlist 参数化生成任意数量散热翅片，自动均布间距并带四角安装孔。',
    mode: 'ecip',
    params: [
      { key: 'width', label: '底座宽度 (X)', value: 90, min: 40, max: 180, step: 2, unit: 'mm' },
      { key: 'depth', label: '底座长度 (Y)', value: 70, min: 40, max: 160, step: 2, unit: 'mm' },
      { key: 'base_h', label: '基板厚度', value: 7, min: 3, max: 16, step: 0.5, unit: 'mm' },
      { key: 'fin_h', label: '翅片高度', value: 24, min: 10, max: 60, step: 1, unit: 'mm' },
      { key: 'fin_t', label: '单翅厚度', value: 2.2, min: 1.2, max: 5, step: 0.2, unit: 'mm' },
      { key: 'fin_n', label: '翅片数量', value: 11, min: 4, max: 22, step: 1, unit: 'cnt' },
      { key: 'hole_d', label: '安装孔径', value: 4.5, min: 2.5, max: 10, step: 0.5, unit: 'mm' },
    ],
    features: [],
    pipeCode: `box(width, depth, base_h) | hole_grid(hole_d, 2, 2, width - 16, depth - 16)`,
    ecipCode: `// 多翅片铝合金散热器 (线性阵列参数化)
const base = make_rounded_box_rsolid(width, depth, base_h, 3);

// 计算均匀分布的翅片间距
const usable_w = width - 18;
const pitch = fin_n > 1 ? usable_w / (fin_n - 1) : 0;
const single_fin = make_box_rsolid(fin_t, depth - 4, fin_h, {
  origin: [0, 0, base_h - 0.5],
});
const fins = linear_pattern_rsolidlist(single_fin, fin_n, pitch, 1, 0);

let heatsink = union_rsolidlist(base, fins);

// 四角沉孔位
const mount_pts = grid_points(2, 2, width - 10, depth - 14);
heatsink = hole_rsolid(heatsink, hole_d, mount_pts);

assert_bbox(heatsink, { x: width, y: depth, z: base_h + fin_h - 0.5 });
return heatsink;`,
  },

  {
    id: 'socket_cap_screw',
    name: '内六角圆柱头螺钉 (Socket Cap Screw)',
    category: '标准紧固件',
    tags: ['螺钉', '螺丝', 'screw', 'bolt', '内六角', '紧固件', '六角'],
    description: '对应 CADDesigner Fig.1 标准紧固件示例：国标 DIN 912 内六角圆柱头螺钉，含六角沉孔、头部倒角、光杆与螺纹段台阶。',
    mode: 'ecip',
    params: [
      { key: 'd_nom', label: '公称直径 M', value: 12, min: 6, max: 24, step: 1, unit: 'mm' },
      { key: 'shank_l', label: '螺杆总长 L', value: 45, min: 16, max: 100, step: 2, unit: 'mm' },
      { key: 'head_d', label: '螺头外径 Dk', value: 18, min: 10, max: 36, step: 1, unit: 'mm' },
      { key: 'head_h', label: '螺头高度 K', value: 12, min: 6, max: 24, step: 1, unit: 'mm' },
      { key: 'hex_s', label: '内六角对边 S', value: 10, min: 4, max: 20, step: 1, unit: 'mm' },
      { key: 'hex_t', label: '内六角孔深', value: 6.5, min: 3, max: 14, step: 0.5, unit: 'mm' },
    ],
    features: [],
    pipeCode: `cyl(d_nom / 2, shank_l) | add_cyl(head_d / 2, head_h, 0, 0, shank_l) | chamfer("top", 1.0)`,
    ecipCode: `// DIN 912 内六角圆柱头螺钉
const shank = make_cylinder_rsolid(d_nom / 2, shank_l, { name: "shank" });
const head = make_cylinder_rsolid(head_d / 2, head_h, { origin: [0, 0, shank_l] });
let screw = union_rsolidlist(shank, head);

// 头部顶面倒斜角
screw = chamfer_rsolid(screw, ql.edges().where(ql.tag("top")), Math.min(1.5, head_h * 0.14));

// 切除内六角沉孔 (对边 hex_s -> 外接圆半径 hex_s / sqrt(3))
const hex_r = hex_s / Math.sqrt(3);
const hex_tool = make_polygon_prism_rsolid(hex_r, 6, hex_t + 2, {
  origin: [0, 0, shank_l + head_h - hex_t],
});
screw = cut_rsolidlist(screw, hex_tool);

// 螺杆底端倒角
screw = chamfer_rsolid(screw, ql.edges().where(ql.tag("bottom")), Math.min(1.2, d_nom * 0.12));

assert_volume(screw, 500);
return screw;`,
  },

  {
    id: 'loft_transition_duct',
    name: '天圆地方过渡管道 (Loft Transition Duct)',
    category: '管道/放样件',
    tags: ['放样', 'loft', '管道', '天圆地方', '风管', '抽壳', '接头'],
    description: '演示 loft_rsolid 多截面平滑放样 + 法兰安装底座 + 内腔贯通切除，常用于风机、进气道与工业管道转接。',
    mode: 'ecip',
    params: [
      { key: 'sq_w', label: '方形底座宽', value: 74, min: 40, max: 140, step: 2, unit: 'mm' },
      { key: 'sq_r', label: '方形圆角 R', value: 8, min: 2, max: 20, step: 1, unit: 'mm' },
      { key: 'out_d', label: '顶部圆管外径', value: 44, min: 20, max: 90, step: 2, unit: 'mm' },
      { key: 'total_h', label: '过渡总高度', value: 62, min: 30, max: 140, step: 2, unit: 'mm' },
      { key: 'wall_t', label: '管道壁厚', value: 3.5, min: 2, max: 8, step: 0.5, unit: 'mm' },
      { key: 'flange_h', label: '底法兰厚度', value: 8, min: 4, max: 16, step: 1, unit: 'mm' },
    ],
    features: [],
    pipeCode: `rbox(sq_w + 18, sq_w + 18, flange_h, 6)`,
    ecipCode: `// 天圆地方过渡接头 (Loft 多截面放样 + 内腔布尔切除)
// 1. 外部放样实体
const outer_loft = loft_rsolid([
  { type: "rect", width: sq_w, depth: sq_w, r: sq_r, z: 0 },
  { type: "circle", radius: out_d / 2, z: total_h - 12 },
  { type: "circle", radius: out_d / 2, z: total_h },
]);

// 2. 底部方形安装法兰
const base_flange = make_rounded_box_rsolid(sq_w + 22, sq_w + 22, flange_h, sq_r + 3);
let duct = union_rsolidlist(base_flange, outer_loft);

// 3. 内部空腔放样并切除 (精确等壁厚贯通流道)
const inner_loft = loft_rsolid([
  { type: "rect", width: sq_w - wall_t * 2, depth: sq_w - wall_t * 2, r: Math.max(1, sq_r - wall_t), z: -2 },
  { type: "circle", radius: out_d / 2 - wall_t, z: total_h - 12 },
  { type: "circle", radius: out_d / 2 - wall_t, z: total_h + 2 },
]);
duct = cut_rsolidlist(duct, inner_loft);

// 4. 底法兰四角螺栓孔
const bolt_pts = grid_points(2, 2, sq_w + 8, sq_w + 8);
duct = hole_rsolid(duct, 5.5, bolt_pts);

assert_volume(duct, 1000);
return duct;`,
  },

  {
    id: 'helical_spring',
    name: '参数化螺旋压缩弹簧 (Helical Spring)',
    category: '弹性/扫掠件',
    tags: ['弹簧', 'spring', '螺旋', 'sweep', 'helix'],
    description: '对应 CADDesigner Fig.1 螺旋弹簧案例：通过 helical_sweep_rsolid 参数化控制中径、线径、节距与有效圈数。',
    mode: 'ecip',
    params: [
      { key: 'coil_r', label: '弹簧中径半径', value: 18, min: 8, max: 40, step: 1, unit: 'mm' },
      { key: 'wire_r', label: '钢丝半径', value: 2.2, min: 1.0, max: 4.5, step: 0.2, unit: 'mm' },
      { key: 'pitch', label: '螺旋节距', value: 10, min: 5, max: 22, step: 0.5, unit: 'mm' },
      { key: 'turns', label: '有效圈数', value: 4, min: 2, max: 8, step: 0.5, unit: 'cnt' },
    ],
    features: [],
    pipeCode: `tube(coil_r + wire_r, coil_r - wire_r, pitch * turns)`,
    ecipCode: `// 参数化螺旋压缩弹簧 (Helical Sweep)
const spring = helical_sweep_rsolid(coil_r, wire_r, pitch, turns, {
  name: "compression_spring",
});

assert_volume(spring, 100);
return spring;`,
  },
];

export function loadUserCases() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveUserCase(newCase) {
  const existing = loadUserCases();
  const item = {
    ...newCase,
    id: newCase.id || `user_${Date.now()}`,
    isUserCase: true,
    savedAt: new Date().toISOString(),
  };
  const next = [item, ...existing.filter((c) => c.id !== item.id)];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function deleteUserCase(id) {
  const existing = loadUserCases();
  const next = existing.filter((c) => c.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function getAllCases() {
  return [...loadUserCases(), ...BUILTIN_CASES];
}

/**
 * Lightweight RAG-style keyword retrieval over Case Knowledge Base (CADDesigner Section 4.4)
 */
export function retrieveRelevantCases(query, topK = 2) {
  const q = String(query || '').toLowerCase();
  const all = getAllCases();
  const scored = all.map((c) => {
    let score = 0;
    const hay = `${c.name} ${c.category} ${c.description} ${(c.tags || []).join(' ')}`.toLowerCase();
    for (const tag of c.tags || []) {
      if (q.includes(tag.toLowerCase())) score += 4;
    }
    const tokens = q.split(/[\s,，。、；;+-]+/).filter((t) => t.length >= 2);
    for (const tok of tokens) {
      if (hay.includes(tok)) score += 2;
    }
    return { item: c, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.filter((s) => s.score > 0).slice(0, topK).map((s) => s.item);
}
