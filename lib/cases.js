/**
 * Structured Parametric Case Knowledge Base (CADDesigner `Case` ⊆ K)
 * Product-level Multi-Part Assemblies + Industrial Mechanical Parts:
 *  1. 工业移动工具柜 (Rolling Tool Cabinet — Multi-Part Assembly)
 *  2. 钢木重型工作台 (Industrial Workbench / Desk — Multi-Part Assembly)
 *  3. 重型多层仓储货架 (Industrial Storage Rack — Multi-Part Assembly)
 *  4. 工业控制配电柜 (Industrial Control Cabinet — Multi-Part Assembly)
 *  5. 工业 8 孔法兰盘 (Bolt Flange)
 *  6. 开发板参数化外壳 (Dev Board Enclosure)
 *  7. L 型加强筋安装支架 (L-Bracket with Rib)
 *  8. 精密阶梯传动轴 (Stepped Shaft)
 *  9. 多翅片铝合金散热器 (Finned Heatsink)
 * 10. 内六角圆柱头螺钉 (Socket Cap Screw)
 * 11. 天圆地方过渡管道 (Loft Transition Duct)
 * 12. 参数化螺旋压缩弹簧 (Helical Spring)
 */

const STORAGE_KEY = 'paramcad_user_cases_v2';

export const BUILTIN_CASES = [
  {
    id: 'tool_cabinet',
    name: '工业移动工具柜 (Rolling Tool Cabinet)',
    category: '整机产品/工业家具',
    emoji: '🗄️',
    tags: ['工具柜', '抽屉柜', '储物柜', '柜子', 'tool', 'cabinet', 'drawer', '推车', '工具车', '装配体'],
    description: '多零件参数化整机装配体：含钢板主柜体、N 层联动抽屉、铝合金拉手、顶部防滑围边工作台、侧推钢管扶手与 4 只重型万向脚轮，改尺寸或抽屉层数全自动重算，支持爆炸图与多实体 STEP 导出。',
    mode: 'ecip',
    params: [
      { key: 'cab_w', label: '柜体总宽 (X)', value: 680, min: 420, max: 1200, step: 20, unit: 'mm' },
      { key: 'cab_d', label: '柜体进深 (Y)', value: 460, min: 340, max: 700, step: 10, unit: 'mm' },
      { key: 'cab_h', label: '柜体箱高 (Z)', value: 760, min: 480, max: 1100, step: 20, unit: 'mm' },
      { key: 'drawer_n', label: '抽屉层数', value: 5, min: 2, max: 8, step: 1, unit: 'cnt' },
      { key: 'wall_t', label: '箱体侧壁厚', value: 18, min: 10, max: 32, step: 2, unit: 'mm' },
      { key: 'wheel_d', label: '万向脚轮直径', value: 100, min: 60, max: 150, step: 10, unit: 'mm' },
      { key: 'top_lip_h', label: '顶面围边高', value: 24, min: 10, max: 50, step: 2, unit: 'mm' },
      { key: 'handle_w', label: '拉手长度', value: 360, min: 160, max: 600, step: 20, unit: 'mm' },
    ],
    features: [],
    pipeCode: `box(cab_w, cab_d, cab_h) | shell("front", wall_t)`,
    ecipCode: `// 工业移动工具柜 — 多零件参数化 B-Rep 装配体 (支持爆炸图 + 多实体 STEP AP214)
const asm = make_assembly("Industrial_Tool_Cabinet");
const z0 = wheel_d + 22; // 底部脚轮总抬升高度

// 1. 底部 4 只重型万向脚轮 + 支架底座
const wx = cab_w / 2 - 68;
const wy = cab_d / 2 - 64;
const wheel_pts = [[-wx, -wy], [wx, -wy], [-wx, wy], [wx, wy]];
const caster_mounts = [];
const caster_wheels = [];
for (const [px, py] of wheel_pts) {
  caster_mounts.push(make_box_rsolid(76, 76, 16, { origin: [px, py, z0 - 16] }));
  const fork = make_box_rsolid(34, 46, wheel_d * 0.55, { origin: [px, py, wheel_d / 2] });
  caster_mounts.push(fork);
  const wheel = rotate_shape(
    make_cylinder_rsolid(wheel_d / 2, 32, { centered: true }),
    90, "Y"
  );
  caster_wheels.push(translate_shape(wheel, px, py, wheel_d / 2));
}
asm.add(union_rsolidlist(caster_mounts), { name: "Caster_Brackets", color: "#64748b", material: "镀锌碳钢", explodeDir: [0, 0, -1] });
asm.add(union_rsolidlist(caster_wheels), { name: "Swivel_Casters_x4", color: "#111827", material: "聚氨酯脚轮", explodeDir: [0, 0, -1.6] });

// 2. 柜体主钢壳（前侧开口用于容纳抽屉组）
const outer_shell = make_box_rsolid(cab_w, cab_d, cab_h, { origin: [0, 0, z0] });
const cavity_w = cab_w - wall_t * 2;
const cavity_h = cab_h - wall_t * 2;
const cavity = make_box_rsolid(cavity_w, cab_d - wall_t + 10, cavity_h, {
  origin: [0, -wall_t / 2 - 5, z0 + wall_t],
});
const cabinet_body = cut_rsolidlist(outer_shell, cavity);
asm.add(cabinet_body, { name: "Cabinet_Steel_Shell", color: "#b91c1c", material: "SPCC 冷轧钢板", explodeDir: [0, 0.4, 0] });

// 3. 顶部防滑围边工作台 + 橡胶垫
const lip_outer = make_box_rsolid(cab_w, cab_d, top_lip_h, { origin: [0, 0, z0 + cab_h] });
const lip_inner = make_box_rsolid(cab_w - 28, cab_d - 28, top_lip_h + 4, { origin: [0, 0, z0 + cab_h + 6] });
const top_tray = cut_rsolidlist(lip_outer, lip_inner);
asm.add(top_tray, { name: "Top_Workbench_Tray", color: "#1e293b", material: "防滑钢质围边", explodeDir: [0, 0, 1.1] });

const rubber_mat = make_box_rsolid(cab_w - 34, cab_d - 34, 8, { origin: [0, 0, z0 + cab_h + 6] });
asm.add(rubber_mat, { name: "Top_Rubber_Mat", color: "#0f172a", material: "EVA 防滑胶垫", explodeDir: [0, 0, 1.5] });

// 4. 侧推钢管扶手（右侧壁）
const bar_y = cab_d * 0.62;
const bar_z = z0 + cab_h - 90;
const post1 = make_box_rsolid(56, 22, 22, { origin: [cab_w / 2 + 28, -bar_y / 2 + 12, bar_z] });
const post2 = make_box_rsolid(56, 22, 22, { origin: [cab_w / 2 + 28, bar_y / 2 - 12, bar_z] });
const grip = rotate_shape(make_cylinder_rsolid(13, bar_y, { centered: true }), 90, "X");
const push_handle = union_rsolidlist(post1, post2, translate_shape(grip, cab_w / 2 + 54, 0, bar_z + 11));
asm.add(push_handle, { name: "Side_Push_Handle", color: "#cbd5e1", material: "304 不锈钢管", explodeDir: [1.3, 0, 0] });

// 5. N 层联动参数化抽屉 + 铝合金拉手（底层加高用于大工具）
const n = Math.max(2, Math.round(drawer_n));
const gap = 8;
const usable_h = cavity_h - gap * (n + 1);
const weights = [];
for (let i = 0; i < n; i++) weights.push(i === 0 ? 1.55 : i === 1 && n >= 4 ? 1.25 : 1.0);
const wSum = weights.reduce((a, b) => a + b, 0);

let curZ = z0 + wall_t + gap;
const hw = Math.min(handle_w, cavity_w - 60);
for (let i = 0; i < n; i++) {
  const dh = (usable_h * weights[i]) / wSum;
  // 抽屉箱体 + 前面板
  const box_d = cab_d - wall_t - 26;
  const drawer_box = make_box_rsolid(cavity_w - 16, box_d, dh - 6, {
    origin: [0, 12, curZ + 3],
  });
  const front_face = make_box_rsolid(cavity_w - 8, 18, dh, {
    origin: [0, -cab_d / 2 + 10, curZ],
  });
  const drawer = union_rsolidlist(drawer_box, front_face);
  const pullFactor = 0.7 + (n - i) * 0.25;
  asm.add(drawer, {
    name: \`Drawer_\${i + 1}\`,
    color: "#334155",
    material: "冷轧钢抽屉",
    explodeDir: [0, -pullFactor, 0],
  });

  // 铝合金拉手条
  const pull = make_box_rsolid(hw, 16, 20, {
    origin: [0, -cab_d / 2 - 6, curZ + dh - 30],
  });
  asm.add(pull, {
    name: \`Drawer_Handle_\${i + 1}\`,
    color: "#e2e8f0",
    material: "阳极氧化铝合金",
    explodeDir: [0, -pullFactor - 0.35, 0],
  });

  curZ += dh + gap;
}

return asm;`,
  },

  {
    id: 'industrial_workbench',
    name: '钢木重型实验工作台 (Industrial Workbench)',
    category: '整机产品/工业家具',
    emoji: '🛠️',
    tags: ['工作台', '办公桌', '实验台', '桌子', 'workbench', 'desk', 'table', '洞洞板', '装配体'],
    description: '多零件参数化工业工作台：含圆角实木/防静电桌面、重型钢制 H 型桌腿与横梁、右侧吊柜双抽屉及后置工具洞洞背板。',
    mode: 'ecip',
    params: [
      { key: 'desk_w', label: '台面长度 (X)', value: 1400, min: 900, max: 2200, step: 50, unit: 'mm' },
      { key: 'desk_d', label: '台面宽度 (Y)', value: 720, min: 500, max: 1000, step: 20, unit: 'mm' },
      { key: 'desk_h', label: '台面总高 (Z)', value: 780, min: 650, max: 1000, step: 20, unit: 'mm' },
      { key: 'top_t', label: '桌面厚度', value: 38, min: 20, max: 60, step: 2, unit: 'mm' },
      { key: 'leg_w', label: '方管腿截面', value: 50, min: 35, max: 80, step: 5, unit: 'mm' },
      { key: 'back_h', label: '工具背板高', value: 340, min: 160, max: 600, step: 20, unit: 'mm' },
    ],
    features: [],
    pipeCode: `rbox(desk_w, desk_d, top_t, 8)`,
    ecipCode: `// 钢木重型工业实验工作台 — 多零件参数化装配体
const asm = make_assembly("Industrial_Workbench");
const leg_h = desk_h - top_t;

// 1. 圆角厚桌面
const tabletop = make_rounded_box_rsolid(desk_w, desk_d, top_t, 12, {
  origin: [0, 0, leg_h],
});
asm.add(tabletop, { name: "Solid_Tabletop", color: "#b45309", material: "复合防静电木台面", explodeDir: [0, 0, 1.0] });

// 2. 钢制 H 型机架（4 根立柱 + 两侧横梁 + 后纵梁）
const lx = desk_w / 2 - leg_w / 2 - 45;
const ly = desk_d / 2 - leg_w / 2 - 45;
const legs = [
  make_box_rsolid(leg_w, leg_w, leg_h, { origin: [-lx, -ly, 0] }),
  make_box_rsolid(leg_w, leg_w, leg_h, { origin: [lx, -ly, 0] }),
  make_box_rsolid(leg_w, leg_w, leg_h, { origin: [-lx, ly, 0] }),
  make_box_rsolid(leg_w, leg_w, leg_h, { origin: [lx, ly, 0] }),
  make_box_rsolid(leg_w, ly * 2, leg_w, { origin: [-lx, 0, 160] }),
  make_box_rsolid(leg_w, ly * 2, leg_w, { origin: [lx, 0, 160] }),
  make_box_rsolid(lx * 2, leg_w, leg_w, { origin: [0, ly, 160] }),
  make_box_rsolid(lx * 2, leg_w, leg_w, { origin: [0, ly, leg_h - leg_w] }),
  make_box_rsolid(lx * 2, leg_w, leg_w, { origin: [0, -ly, leg_h - leg_w] }),
];
asm.add(union_rsolidlist(legs), { name: "Steel_H_Frame", color: "#1e293b", material: "方钢喷塑机架", explodeDir: [0, 0, -0.8] });

// 3. 桌下右侧双层吊柜
const cab_w = Math.min(420, desk_w * 0.34);
const cab_d = desk_d - 160;
const cab_h = 300;
const cab_x = lx - cab_w / 2 - leg_w / 2 - 12;
const cab_z = leg_h - cab_h - 10;
const cab_shell = make_box_rsolid(cab_w, cab_d, cab_h, { origin: [cab_x, 0, cab_z] });
asm.add(cab_shell, { name: "UnderDesk_Cabinet", color: "#334155", material: "冷轧钢吊柜", explodeDir: [0.6, 0, -0.4] });

for (let i = 0; i < 2; i++) {
  const dz = cab_z + 16 + i * (cab_h / 2 - 12);
  const face = make_box_rsolid(cab_w - 24, 18, cab_h / 2 - 26, { origin: [cab_x, -cab_d / 2 - 9, dz] });
  const pull = make_box_rsolid(cab_w * 0.45, 14, 16, { origin: [cab_x, -cab_d / 2 - 22, dz + cab_h / 4 - 22] });
  asm.add(face, { name: \`Desk_Drawer_\${i + 1}\`, color: "#475569", material: "抽屉面板", explodeDir: [0.6, -1.0, -0.4] });
  asm.add(pull, { name: \`Desk_Handle_\${i + 1}\`, color: "#e2e8f0", material: "铝合金拉手", explodeDir: [0.6, -1.3, -0.4] });
}

// 4. 后置工具背板与顶部置物搁板
const bp_post1 = make_box_rsolid(36, 36, back_h, { origin: [-lx, desk_d / 2 - 30, desk_h] });
const bp_post2 = make_box_rsolid(36, 36, back_h, { origin: [lx, desk_d / 2 - 30, desk_h] });
const bp_panel = make_box_rsolid(lx * 2 - 20, 18, back_h - 40, { origin: [0, desk_d / 2 - 30, desk_h + 20] });
const top_shelf = make_box_rsolid(desk_w - 60, 180, 22, { origin: [0, desk_d / 2 - 95, desk_h + back_h] });
asm.add(union_rsolidlist(bp_post1, bp_post2, bp_panel), { name: "Tool_Pegboard_Back", color: "#2563eb", material: "冲孔工具背板", explodeDir: [0, 0.8, 1.2] });
asm.add(top_shelf, { name: "Upper_Tool_Shelf", color: "#475569", material: "顶部钢搁板", explodeDir: [0, 0.6, 1.7] });

return asm;`,
  },

  {
    id: 'storage_rack',
    name: '重型多层仓储货架 (Industrial Storage Rack)',
    category: '整机产品/仓储设备',
    emoji: '🏗️',
    tags: ['货架', '置物架', '物料架', 'rack', 'shelf', '仓储', '层架', '装配体'],
    description: '多零件参数化重型仓储货架：支持自由调节货架宽深高与层数，自动联动重算 4 根立柱、安全橙横梁与钢制层板。',
    mode: 'ecip',
    params: [
      { key: 'rack_w', label: '货架总宽 (X)', value: 1200, min: 600, max: 2400, step: 50, unit: 'mm' },
      { key: 'rack_d', label: '货架进深 (Y)', value: 500, min: 300, max: 900, step: 25, unit: 'mm' },
      { key: 'rack_h', label: '货架总高 (Z)', value: 1600, min: 800, max: 2600, step: 50, unit: 'mm' },
      { key: 'tier_n', label: '层板数量', value: 4, min: 2, max: 7, step: 1, unit: 'cnt' },
      { key: 'post_w', label: '立柱方管宽', value: 45, min: 30, max: 70, step: 5, unit: 'mm' },
      { key: 'beam_h', label: '横梁高度', value: 52, min: 30, max: 90, step: 4, unit: 'mm' },
    ],
    features: [],
    pipeCode: `box(rack_w, rack_d, beam_h)`,
    ecipCode: `// 重型多层工业仓储货架 — 多零件参数化装配体
const asm = make_assembly("Industrial_Storage_Rack");
const px = rack_w / 2 - post_w / 2;
const py = rack_d / 2 - post_w / 2;

// 1. 4 根蓝色重型立柱 + 底部地脚板
const posts = [
  make_box_rsolid(post_w, post_w, rack_h, { origin: [-px, -py, 0] }),
  make_box_rsolid(post_w, post_w, rack_h, { origin: [px, -py, 0] }),
  make_box_rsolid(post_w, post_w, rack_h, { origin: [-px, py, 0] }),
  make_box_rsolid(post_w, post_w, rack_h, { origin: [px, py, 0] }),
];
const feet = [
  make_box_rsolid(post_w + 30, post_w + 30, 12, { origin: [-px, -py, 0] }),
  make_box_rsolid(post_w + 30, post_w + 30, 12, { origin: [px, -py, 0] }),
  make_box_rsolid(post_w + 30, post_w + 30, 12, { origin: [-px, py, 0] }),
  make_box_rsolid(post_w + 30, post_w + 30, 12, { origin: [px, py, 0] }),
];
asm.add(union_rsolidlist(posts), { name: "Upright_Columns_x4", color: "#1d4ed8", material: "Q235 冷弯型钢", explodeDir: [0, 0, -0.5] });
asm.add(union_rsolidlist(feet), { name: "Base_Foot_Plates", color: "#334155", material: "加厚地脚钢板", explodeDir: [0, 0, -1.2] });

// 2. N 层横梁（安全橙）与钢制层板
const n = Math.max(2, Math.round(tier_n));
const startZ = 140;
const endZ = rack_h - beam_h - 30;
const stepZ = n > 1 ? (endZ - startZ) / (n - 1) : 0;

for (let i = 0; i < n; i++) {
  const z = startZ + i * stepZ;
  const front_beam = make_box_rsolid(rack_w - post_w * 2, 24, beam_h, { origin: [0, -py, z] });
  const back_beam = make_box_rsolid(rack_w - post_w * 2, 24, beam_h, { origin: [0, py, z] });
  const side_l = make_box_rsolid(24, rack_d - post_w * 2, beam_h, { origin: [-px, 0, z] });
  const side_r = make_box_rsolid(24, rack_d - post_w * 2, beam_h, { origin: [px, 0, z] });
  asm.add(union_rsolidlist(front_beam, back_beam, side_l, side_r), {
    name: \`Tier_\${i + 1}_Beams\`,
    color: "#ea580c",
    material: "P型横梁钢",
    explodeDir: [0, -0.6, (i - (n - 1) / 2) * 0.45],
  });

  const deck = make_box_rsolid(rack_w - post_w * 2 - 8, rack_d - 44, 18, {
    origin: [0, 0, z + beam_h - 14],
  });
  asm.add(deck, {
    name: \`Tier_\${i + 1}_Deck\`,
    color: "#cbd5e1",
    material: "镀锌钢层板",
    explodeDir: [0, 0.5, (i - (n - 1) / 2) * 0.55 + 0.3],
  });
}

return asm;`,
  },

  {
    id: 'control_cabinet',
    name: '工业配电控制机柜 (Control Cabinet)',
    category: '整机产品/电气机柜',
    emoji: '⚡',
    tags: ['机柜', '配电箱', '控制柜', '电气柜', '机箱', 'cabinet', 'rack', 'panel', '装配体'],
    description: '多零件参数化工业电气控制机柜：含主箱体、带 HMI 触控屏与门锁的前门板、内部安装背板、散热百叶及可调地脚。',
    mode: 'ecip',
    params: [
      { key: 'cab_w', label: '机柜宽度 (X)', value: 600, min: 350, max: 1000, step: 20, unit: 'mm' },
      { key: 'cab_d', label: '机柜进深 (Y)', value: 420, min: 240, max: 800, step: 20, unit: 'mm' },
      { key: 'cab_h', label: '机柜高度 (Z)', value: 960, min: 500, max: 1800, step: 20, unit: 'mm' },
      { key: 'wall_t', label: '柜体壁厚', value: 16, min: 8, max: 30, step: 2, unit: 'mm' },
      { key: 'foot_h', label: '底座支脚高', value: 70, min: 30, max: 140, step: 10, unit: 'mm' },
    ],
    features: [],
    pipeCode: `box(cab_w, cab_d, cab_h) | shell("front", wall_t)`,
    ecipCode: `// 工业配电/自动化控制机柜 — 多零件参数化装配体
const asm = make_assembly("Industrial_Control_Cabinet");

// 1. 底部防潮底座
const plinth = make_box_rsolid(cab_w - 24, cab_d - 24, foot_h, { origin: [0, 0, 0] });
asm.add(plinth, { name: "Cabinet_Plinth_Base", color: "#1e293b", material: "喷塑钢底座", explodeDir: [0, 0, -1.0] });

// 2. 主柜体（前开口 + 两侧散热风口）
const outer = make_box_rsolid(cab_w, cab_d, cab_h, { origin: [0, 0, foot_h] });
const inner = make_box_rsolid(cab_w - wall_t * 2, cab_d - wall_t + 10, cab_h - wall_t * 2, {
  origin: [0, -wall_t / 2 - 5, foot_h + wall_t],
});
let shell = cut_rsolidlist(outer, inner);
const louver = make_box_rsolid(cab_w + 20, cab_d * 0.48, 12, { origin: [0, 0, foot_h + cab_h * 0.22] });
for (let i = 0; i < 5; i++) {
  shell = cut_rsolidlist(shell, translate_shape(louver, 0, 0, i * 26));
}
asm.add(shell, { name: "Main_Enclosure_Body", color: "#cbd5e1", material: "RAL7035 喷塑冷轧钢", explodeDir: [0, 0.5, 0] });

// 3. 内部镀锌/橙色电气元件安装背板
const mount_plate = make_box_rsolid(cab_w - 70, 12, cab_h - 80, {
  origin: [0, cab_d / 2 - wall_t - 26, foot_h + 40],
});
asm.add(mount_plate, { name: "Internal_Mounting_Plate", color: "#f59e0b", material: "2.5mm 镀锌安装板", explodeDir: [0, 0.1, 0] });

// 4. 前门板 + HMI 触摸屏面板 + 门锁拉手
const door = make_box_rsolid(cab_w - 12, 22, cab_h - 12, {
  origin: [0, -cab_d / 2 - 11, foot_h + 6],
});
asm.add(door, { name: "Front_Hinged_Door", color: "#94a3b8", material: "冷轧钢前门", explodeDir: [0, -1.2, 0] });

const hmi_bezel = make_box_rsolid(Math.min(280, cab_w * 0.52), 18, Math.min(200, cab_h * 0.24), {
  origin: [0, -cab_d / 2 - 26, foot_h + cab_h * 0.6],
});
asm.add(hmi_bezel, { name: "HMI_Touch_Display", color: "#0284c7", material: "工业触控屏模组", explodeDir: [0, -1.7, 0] });

const lock_handle = make_box_rsolid(32, 26, 120, {
  origin: [cab_w / 2 - 58, -cab_d / 2 - 30, foot_h + cab_h * 0.45],
});
asm.add(lock_handle, { name: "Door_Lock_Handle", color: "#0f172a", material: "工业转舌门锁", explodeDir: [0, -1.8, 0] });

return asm;`,
  },

  {
    id: 'flange_8hole',
    name: '工业 8 孔法兰盘 (Bolt Flange)',
    category: '标准连接件',
    emoji: '⚙️',
    tags: ['法兰', 'flange', '螺栓孔', '圆周阵列', '管道', '倒角', 'revolve'],
    description: '对应 CADDesigner Fig.1 经典案例：带中心凸台、通孔与均匀分布螺栓孔的工业法兰盘，可直接导出 STEP 至主流 CAD 装配。',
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
      { id: 'f1', name: '法兰底座盘', type: 'cylinder', suppressed: false, props: { radius: 'd_out / 2', height: 'flange_t', x: '0', y: '0', z: '0', operation: 'union' } },
      { id: 'f2', name: '中心加强凸台', type: 'cylinder', suppressed: false, props: { radius: 'hub_d / 2', height: 'hub_h', x: '0', y: '0', z: '0', operation: 'union' } },
      { id: 'f3', name: '中心轴通孔', type: 'cylinder', suppressed: false, props: { radius: 'd_in / 2', height: 'hub_h + 10', x: '0', y: '0', z: '-5', operation: 'cut' } },
      { id: 'f4', name: '圆周螺栓孔阵列', type: 'hole_pattern', suppressed: false, props: { patternType: 'radial', diameter: 'hole_d', count: 'hole_n', pcd: 'pcd' } },
      { id: 'f5', name: '顶面边倒斜角', type: 'chamfer', suppressed: false, props: { selector: 'top', distance: 'chamfer_d' } },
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

const bore = make_cylinder_rsolid(d_in / 2, hub_h + 10, { origin: [0, 0, -5] });
model = cut_rsolidlist(model, bore);

const bolt_pts = circle_points(hole_n, pcd);
model = hole_rsolid(model, hole_d, bolt_pts);

const top_edges = ql.edges().where(ql.tag("top"));
model = chamfer_rsolid(model, top_edges, chamfer_d);

assert_volume(model, 1000);
return model;`,
  },

  {
    id: 'devboard_enclosure',
    name: '开发板参数化外壳 (Dev Board Box)',
    category: '硬件外壳',
    emoji: '📦',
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
    ecipCode: `// 开发板参数化外壳 (SolidCraft 场景 + ECIP)
const outer_w = board_w + wall_t * 2;
const outer_d = board_d + wall_t * 2;

const raw_body = make_rounded_box_rsolid(outer_w, outer_d, box_h, corner_r);
let enclosure = shell_rsolid(raw_body, "top", wall_t);

const mount_pts = grid_points(2, 2, hole_sx, hole_sy);
const bosses = mount_pts.map(([x, y]) =>
  make_cylinder_rsolid(3.8, boss_h, { origin: [x, y, wall_t] })
);
enclosure = union_rsolidlist(enclosure, bosses);

const screw_holes = mount_pts.map(([x, y]) =>
  make_cylinder_rsolid(1.6, wall_t + boss_h + 4, { origin: [x, y, -1] })
);
enclosure = cut_rsolidlist(enclosure, screw_holes);

const usb_cut = make_box_rsolid(port_w, wall_t * 4, 10, {
  origin: [-board_w * 0.18, -outer_d / 2, wall_t + boss_h],
});
const hdmi_cut = make_box_rsolid(14, wall_t * 4, 8, {
  origin: [board_w * 0.2, -outer_d / 2, wall_t + boss_h],
});
enclosure = cut_rsolidlist(enclosure, usb_cut, hdmi_cut);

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
    emoji: '📐',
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
    pipeCode: `rbox(w, d, t, 4) | add_box(w, t, h, 0, -(d - t) / 2, 0) | hole(hole_d, -pitch / 2, 8) | hole(hole_d, pitch / 2, 8)`,
    ecipCode: `// L 型加强筋安装支架
const base_plate = make_rounded_box_rsolid(w, d, t, 5);
const back_plate = make_box_rsolid(w, t, h, { origin: [0, -(d - t) / 2, 0] });

const rib_profile = [
  [-(d / 2 - t), t],
  [d / 2 - 8, t],
  [-(d / 2 - t), h - 8],
];
const rib = translate_shape(extrude_rsolid(rib_profile, rib_t, { plane: "YZ" }), -rib_t / 2, 0, 0);
let bracket = union_rsolidlist(base_plate, back_plate, rib);

const base_holes = [[-pitch / 2, 8], [pitch / 2, 8]];
bracket = hole_rsolid(bracket, hole_d, base_holes);

const wall_hole_1 = rotate_shape(
  make_cylinder_rsolid(hole_d / 2, t + 10, { origin: [-pitch / 2, 0, h * 0.62] }),
  90, "X", [-pitch / 2, 0, h * 0.62]
);
const wall_hole_1_pos = translate_shape(wall_hole_1, 0, -(d / 2) + 2, 0);
const wall_hole_2_pos = translate_shape(wall_hole_1_pos, pitch, 0, 0);
bracket = cut_rsolidlist(bracket, wall_hole_1_pos, wall_hole_2_pos);

bracket = fillet_rsolid(bracket, ql.edges().where(ql.tag("top")), fillet_r);
assert_bbox(bracket, { x: w, y: d, z: h });
return bracket;`,
  },

  {
    id: 'stepped_shaft',
    name: '精密阶梯传动轴 (Stepped Shaft)',
    category: '轴类回转件',
    emoji: '🔩',
    tags: ['轴', 'shaft', '阶梯轴', '旋转', 'revolve', '键槽', '传动'],
    description: '使用 revolve_rsolid 旋转成形的多级阶梯传动轴，集成平键槽切削与端部倒斜角。',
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
    ecipCode: `// 精密阶梯传动轴
const r1 = d1 / 2, r2 = d2 / 2, r3 = d3 / 2;
const total_l = l1 + l2 + l3;
const profile = [
  [0, 0], [r1 - 1.2, 0], [r1, 1.2], [r1, l1],
  [r2 - 1, l1], [r2, l1 + 1], [r2, l1 + l2 - 1], [r2 - 1, l1 + l2],
  [r3, l1 + l2], [r3, total_l - 1.2], [r3 - 1.2, total_l], [0, total_l],
];
let shaft = revolve_rsolid(profile, [0, 0, 1], { name: "stepped_shaft" });
const key_len = Math.max(12, l1 - 10);
const key_tool = make_box_rsolid(key_depth + 4, key_w, key_len, { origin: [r1 - key_depth + 2, 0, 5] });
shaft = cut_rsolidlist(shaft, key_tool);
shaft = rotate_shape(shaft, 90, "Y", [0, 0, 0]);
shaft = translate_shape(shaft, -total_l / 2, 0, r2);
assert_volume(shaft, 5000);
return shaft;`,
  },

  {
    id: 'finned_heatsink',
    name: '多翅片铝合金散热器 (Finned Heatsink)',
    category: '热管理/型材',
    emoji: '🌡️',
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
    ecipCode: `// 多翅片铝合金散热器
const base = make_rounded_box_rsolid(width, depth, base_h, 3);
const usable_w = width - 18;
const pitch = fin_n > 1 ? usable_w / (fin_n - 1) : 0;
const single_fin = make_box_rsolid(fin_t, depth - 4, fin_h, { origin: [0, 0, base_h - 0.5] });
const fins = linear_pattern_rsolidlist(single_fin, fin_n, pitch, 1, 0);
let heatsink = union_rsolidlist(base, fins);
const mount_pts = grid_points(2, 2, width - 10, depth - 14);
heatsink = hole_rsolid(heatsink, hole_d, mount_pts);
assert_bbox(heatsink, { x: width, y: depth, z: base_h + fin_h - 0.5 });
return heatsink;`,
  },

  {
    id: 'socket_cap_screw',
    name: '内六角圆柱头螺钉 (Socket Cap Screw)',
    category: '标准紧固件',
    emoji: '🔧',
    tags: ['螺钉', '螺丝', 'screw', 'bolt', '内六角', '紧固件', '六角'],
    description: '国标 DIN 912 内六角圆柱头螺钉，含六角沉孔、头部倒角、光杆与底端倒角。',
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
screw = chamfer_rsolid(screw, ql.edges().where(ql.tag("top")), Math.min(1.5, head_h * 0.14));
const hex_r = hex_s / Math.sqrt(3);
const hex_tool = make_polygon_prism_rsolid(hex_r, 6, hex_t + 2, { origin: [0, 0, shank_l + head_h - hex_t] });
screw = cut_rsolidlist(screw, hex_tool);
screw = chamfer_rsolid(screw, ql.edges().where(ql.tag("bottom")), Math.min(1.2, d_nom * 0.12));
assert_volume(screw, 500);
return screw;`,
  },

  {
    id: 'loft_transition_duct',
    name: '天圆地方过渡管道 (Loft Transition Duct)',
    category: '管道/放样件',
    emoji: '🌀',
    tags: ['放样', 'loft', '管道', '天圆地方', '风管', '抽壳', '接头'],
    description: '多截面平滑放样 + 法兰安装底座 + 内腔贯通切除，常用于风机、进气道与工业管道转接。',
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
    ecipCode: `// 天圆地方过渡接头
const outer_loft = loft_rsolid([
  { type: "rect", width: sq_w, depth: sq_w, r: sq_r, z: 0 },
  { type: "circle", radius: out_d / 2, z: total_h - 12 },
  { type: "circle", radius: out_d / 2, z: total_h },
]);
const base_flange = make_rounded_box_rsolid(sq_w + 22, sq_w + 22, flange_h, sq_r + 3);
let duct = union_rsolidlist(base_flange, outer_loft);
const inner_loft = loft_rsolid([
  { type: "rect", width: sq_w - wall_t * 2, depth: sq_w - wall_t * 2, r: Math.max(1, sq_r - wall_t), z: -2 },
  { type: "circle", radius: out_d / 2 - wall_t, z: total_h - 12 },
  { type: "circle", radius: out_d / 2 - wall_t, z: total_h + 2 },
]);
duct = cut_rsolidlist(duct, inner_loft);
const bolt_pts = grid_points(2, 2, sq_w + 8, sq_w + 8);
duct = hole_rsolid(duct, 5.5, bolt_pts);
assert_volume(duct, 1000);
return duct;`,
  },

  {
    id: 'helical_spring',
    name: '参数化螺旋压缩弹簧 (Helical Spring)',
    category: '弹性/扫掠件',
    emoji: '➰',
    tags: ['弹簧', 'spring', '螺旋', 'sweep', 'helix'],
    description: '通过 helical_sweep_rsolid 参数化控制中径、线径、节距与有效圈数。',
    mode: 'ecip',
    params: [
      { key: 'coil_r', label: '弹簧中径半径', value: 18, min: 8, max: 40, step: 1, unit: 'mm' },
      { key: 'wire_r', label: '钢丝半径', value: 2.2, min: 1.0, max: 4.5, step: 0.2, unit: 'mm' },
      { key: 'pitch', label: '螺旋节距', value: 10, min: 5, max: 22, step: 0.5, unit: 'mm' },
      { key: 'turns', label: '有效圈数', value: 4, min: 2, max: 8, step: 0.5, unit: 'cnt' },
    ],
    features: [],
    pipeCode: `tube(coil_r + wire_r, coil_r - wire_r, pitch * turns)`,
    ecipCode: `// 参数化螺旋压缩弹簧
const spring = helical_sweep_rsolid(coil_r, wire_r, pitch, turns, { name: "compression_spring" });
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
