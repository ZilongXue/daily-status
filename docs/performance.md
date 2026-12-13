# 性能

## 基线
- 作者手机：OnePlus Ace 3（骁龙 8 Gen 2，120Hz）。v36 真机 `?perf`：22fps、497 draw calls、48 万三角形、
  渲染 CPU 18ms，自动降到 q2（dpr 1.25）。**瓶颈是 draw call 的 CPU 提交，不是 GPU。**
- 帧节拍：v37 起按 60fps 节拍（nextAt 累加），以前的 45fps 上限实际是隔帧跳。

## 动态合批 `site/rigid3d.js`（v37）
- 会动的零件按渲染状态合并，零件的矩阵 / 颜色 / 显隐每帧写进浮点贴图（"刚体蒙皮"）。原零件放到图层 5
  （raycaster 要 `enable(5)`）。demo 场景 434+138 影子 → 120+18 calls。`?norigid` 关掉对比。
- **能合批的条件**：MeshToon / MeshBasic；不加自定义 `onBeforeCompile`（描边和 rim 除外）；运行时不改顶点。
  要风吹之类的顶点动画用 InstancedMesh。合批状态里含 vertexColors（v56 起），带顶点色的模型能和纯色件分开合批。
- 合批材质的新着色器变体先放图层 6 用 `renderer.compileAsync` 编译，编好再替换（v40 修开局卡 5–6 秒）。
  headless 没有 `KHR_parallel_shader_compile`，测不出卡顿时长，只能数"渲染时新建的程序"个数。

## 其他已做
- 画质可自动升降档；实时通道连着时 `/events` 轮询改 2 分钟；云 40×20。
- 小岛手机开着时 3D 降到 20fps，开合动画 0.42s 内暂停。
- Blender 模型第二版让场景多了约 9.5 万面、下载 1.4MB，draw call 不变。

## 未做
- 启动建地形（island3d SDF，桌面 CPU 约 2 秒）、着色器预热最多 6 秒、地面 7.2 万面。

## 测法
- 本地环境见 deploy-and-testing.md；Playwright + swiftshader 下 FPS 不可信，calls / tris 可信。
- 真机：作者在手机上开 `?perf` 截图。
