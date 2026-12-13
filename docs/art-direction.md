# 美术规范与 Blender 管线

## 画风（2026-12-06 定）
- **不描边、柔和明暗**（对标动森 / 塞尔达）。`scene3d` 的 `SOFT` 默认开：`outlined()` 不加外壳、32 级平滑 gradientMap。
  `?style=outline` 可回到旧描边画风做对比。
- 色调：NeutralToneMapping + 按时段的天空表；CSS `.scene3d::after` 做暗角和时段色。
- 防"显平"：接触阴影、木纹贴图、顶点色 AO。草叶法线朝上 + 正反面同光 + 叶尖暖黄，避免塑料感。
- 树冠调色别往白里调（会发灰）；积雪只盖顶部。夜里太阳阴影强度降到 0.3，避免糊团。

## Blender 管线（tools/blender/）
- 思路：Python 脚本程序化建模 → Cycles CPU 烘焙 AO 到顶点色（顶点色 = 底色 × AO）→ 导出 glb →
  `quantize.py` 做 KHR_mesh_quantization（文件约减半）→ 放进 `site/models/`，`site/models3d.js` 加载。
- 运行：`blender -b -P tools/blender/<脚本>.py -- <输出目录>`（脚本取 `sys.argv[-1]` 作输出目录）。
  作者 Mac 上装了 Blender 5.3.1；云端可以 `pip download bpy` 装进 venv（约 427MB）。
- 脚本：
  - `common.py` / `parts.py`：共用函数（重置场景、合并、烘焙、导出）
  - `assets.py`：树 tree_a/b/c、松树、灌木、石头、桃树（灰度 × 季节色）
  - `house.py`：小屋 cabin、码头下部结构 dock
  - `flowers.py`：花和草丛
  - `cliffs.py`：后山崖段 cliff_a/b/c（游戏里按崖高拉伸）
  - `pebbles.py`：鹅卵石
  - `props.py`：近景道具（出货箱、告示板、工坊机器、树桩、蘑菇、梯子、踏脚石）
  - `bed.py`：双人床
  - `isles.py`：三座外岛的石头形状（只存 AO，游戏里乘各岛颜色）、盆景松、灯笼、灌木、火把
- 规则：
  - 玻璃、发光、烟、流水、白沫等动态效果仍用代码 / shader 做；模型只做形状和烘焙。
  - 贴图（如码头木板木纹）比顶点色好看时就用贴图。
  - 一组同类模型共用一个材质，合批后一次绘制（见 performance.md）。
  - 加了新的 glb，记得在 `models3d.js` 注册，并保留 `?nomodels` 的代码回退。
- 早期样品（tree / rock / peach 的单独脚本）已经并进 `assets.py`。

## 进度
- 已完成：树石、小屋码头、花草、后山崖壁 + 溪流瀑布 shader、鹅卵石、近景道具、双人床、三座外岛。
- 朝海大崖试过铺崖段，只出零星几块像柱子，决定不动。
- 剩：角色（连动画）单独做。
