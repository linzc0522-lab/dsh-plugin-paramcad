# dsh-plugin-paramcad · DeepSeek Harness 参数化 B-Rep CAD 与 SolidWorks 建模插件

将 **ParamCAD Studio**（融合 SolidCraft、sand3d、Sculta 与浙大 CADDesigner ECIP/QL 范式）打包为标准 **DeepSeek Harness (`@deepseek-ai/dsh`) 插件组合包**，安装后任何 DSH 用户都可以在对话中直接让智能体设计精确的工业 3D B-Rep 零件并导出至 **SolidWorks**！

## v2.0 可视化工作台核心能力（参考 `dsh-worktable` 风格）

1. **零侵入 DeepSeek Harness 内嵌分屏停靠栏（`Alt + C` 一键唤出）**：
   - 安装后打开 `dsh web`，页面右下角自动出现 **「🖥️ ParamCAD 工作台」** 悬浮入口；
   - 支持 **分屏联调模式**（左侧可拖拽宽度的 ParamCAD 多窗口工作台 + 右侧保持原生 DeepSeek Harness 对话流实时联动！）与 **全屏工作台模式**，兼容 DSH 0.1.x / 0.2.x / 0.3.x 全版本。
2. **蓝图网格「控制室」+ 可收起侧边栏「应用抽屉」**：
   - 左侧可收起为 `56px` 图标轨的项目抽屉，顶部固定 **「🖥️ 控制室」**，每个零件项目带实时霓虹状态小灯（蓝灯呼吸=构建中 / 绿灯=已完成 / 黄灯=待决定）；
   - 控制室采用工程蓝图网格底纹 + 玻璃拟态霓虹卡片（支持 2/3/4 列切换与 `+ 添加零件项目` 向导），并支持深色蓝图 / 浅色工程双主题。
3. **可停靠多窗口分栏建模工作区**：
   - 内置 **三栏工作台 / 四窗格总览 (2×2) / 双屏设计 / 沉浸 3D** 4 套布局预设，支持任意拖拽分割线缩放、单窗最大化/还原，以及实时 4 视图 OpenCASCADE 消隐工程蓝图窗格。
4. **4 个原生 Agent CAD 工具**（`dsh web` 与 `dsh --profile headless` 均可用）：
   - `cad_build_model`：运行内置 OpenCASCADE WASM 工业内核，执行 ECIP / Sculta-Pipe 脚本或内置工业案例，自动校验水密流形与包围盒，直接向工作区输出：
     - `.step`（ISO 10303-21 AP214 真 B-Rep 解析实体，毫米单位，可直接拖入 SolidWorks 打开）
     - `_SolidWorksMacro.bas`（SolidWorks 参数化 VBA 宏）
     - `_Equations.txt`（SolidWorks 全局变量方程式表）
     - `.stl`（0.04 mm 水密 3D 打印网格）
     - `_Blueprint.svg`（OpenCASCADE 消隐 4 视图矢量工程图纸）
     - `.ecip.js`（可版本控制、可复用的参数化建模源码）
   - `cad_list_cases`：浏览 8 套工业参数化模板（8 孔法兰、开发板外壳、L 型加强筋支架、阶梯传动轴、多翅片散热器、内六角螺钉、天圆地方放样管道、螺旋弹簧）。
   - `cad_get_api_docs`：按需加载紧凑 ECIP + QL + Sculta-Pipe 建模文档。
   - `cad_open_studio`：获取内嵌在 DSH Web 服务中的交互式 3D 参数化建模工作台地址。
2. **自动系统提示词引导**：自动向 Agent 注入 ECIP 建模规范与 `(ErrCau, ErrLoc, CorrAct)` 报错自修复工作流。
3. **内置 3D 交互建模工作台（`/paramcad/`）**：在 `dsh web` 启动后，直接访问 `http://127.0.0.1:3080/paramcad/` 即可打开完整的交互式 3D 视口（与 Agent 在对话中生成的零件自动实时同步！）。

---

## 安装与分发给其他用户

### 方式 1：本地开发 / 本机直接安装
```bash
dsh plugin --profile web add link:F:\产品展示程序\dsh-plugin-paramcad
```

### 方式 2：从 GitHub 一键安装（推荐给所有 DeepSeek Harness 用户）
其他用户只需运行一条命令即可安装到 Web 模式：
```bash
dsh plugin --profile web add github:linzc0522-lab/dsh-plugin-paramcad#main
```
*(若希望命令行无头模式也启用，只需再执行 `dsh plugin --profile headless add github:linzc0522-lab/dsh-plugin-paramcad#main`)*

### 方式 3：发布到 npm（推荐正式分发）
```bash
cd F:\产品展示程序\dsh-plugin-paramcad
npm login
npm publish --access public
```
发布后，其他用户只需一条命令即可安装，也可以提交到社区插件市场（如 `awesome-dsh-plugin` / `dsh-plugin-shop`）：
```bash
dsh plugin --profile web add dsh-plugin-paramcad
```

### 卸载插件
```bash
dsh plugin --profile web remove dsh-plugin-paramcad
```

---

## 使用示例（在 DeepSeek Harness 对话中直接输入）

- “帮我画一个 8 孔工业法兰盘，外径 130mm，内径 50mm，导出 SolidWorks STEP 文件并给我 3D 预览链接”
- “做一个树莓派 5 参数化外壳，长 92 宽 64 高 28 壁厚 2.5，带四角安装柱和散热槽，导出 STEP 和工程图”
- “打开 ParamCAD 3D 建模工作台”
