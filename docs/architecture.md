# 架构

## 总览
```
site/      纯静态前端（ES 模块 + 几个普通脚本），GitHub Pages（gh-pages 分支）托管
worker/    Cloudflare Worker "nest-api"（api.hizilo.com）+ D1 数据库 "nest"：钱包、钓鱼抽奖、背包、农场、实时联机等
tools/     离线工具：tools/blender/（Blender 建模脚本 → site/models/*.glb）、tools/fishatlas/（鱼图集）
android/   Android WebView 壳（加载线上页面），签名 key 在本机 state/android/，不在仓库
*.py, hourly.sh   WHOOP 时代的本机发布脚本（publish.py 加密数据推 gh-pages）；WHOOP 已停用
```
- 玩家用 Android 壳或 PWA 打开线上页；网页一发布就等于更新，不用重装 App。
- 一切概率、货币、价格都在 Worker 里算，前端改不了。

## 前端主要模块（site/）
| 模块 | 职责 |
|---|---|
| `index.html` / `app.js` / `view.js` | 页面骨架、数据加载、界面；`view.js` 是普通脚本，管"小岛手机" UI 和布局 |
| `scene3d.js` | 3D 入口：渲染器、镜头（地图 / 游戏模式第三人称）、床、热点 hotspots、画风开关 SOFT |
| `island3d.js` | 主岛地形（COAST / MEADOW / UPPER 三条样条 → SDF 高度场），`ISLE_K` 主岛缩放（现 1.55） |
| `world3d.js` | 海、天、日月、水、树 / 灌木 / 石头 / 崖段等布景 |
| `cast3d.js` | 角色编排、钓鱼动作（甩竿、浮漂、走开自动收竿） |
| `life3d.js` / `life-ui.js` / `lifedata.js` | 岛上生活：背包、出货箱、烹饪、任务数据 |
| `loop3d.js` / `loop-ui.js` | 收集 / 成长循环：出货箱、工坊机器、心愿告示板等岛上实物和按钮 |
| `revive3d.js` | 小岛复兴相关模型 |
| `social.js` | 钱包、菜地、钓鱼请求等与后端交互 |
| `reelgame.js` | 稀有以上鱼的拉竿小游戏 |
| `ambient.js` | 合成的环境音和四首按时段切换的曲子 |
| `models3d.js` | 加载 `site/models/*.glb`（Blender 产物），外岛模型去岛时才下载；`?nomodels` 回退代码模型 |
| `foliage3d.js` | 代码版蓬松树冠（季节色树仍用它） |
| `batch3d.js` / `rigid3d.js` | 静态合批 / 动态合批（见 performance.md） |
| `navgrid.js` | 寻路网格 |
| `sakura3d.js` / `snow3d.js` / `volcano3d.js` / `isles.js` | 三座外岛 |
| `fish3d.js` / `fishgen3d.js` / `fishv2.js` / `fishlooks.js` / `fishdata.js` / `fishatlas.*` / `fishicons.js` | 鱼（见 fish.md） |
| `*-preview.html` | 各模型的单独预览页 |
| `sw.js` / `manifest.webmanifest` | PWA |

## 约定
- 角色：`"me"` = 恐龙（作者），`"her"` = 小猫。`localStorage nest.who` 存当前身份。
- 草地平面 y = 0；主岛上新加的世界坐标要乘 `ISLE_K`（v26 写死的坐标用 `V26 = ISLE_K/1.25` 换算）。
  `worker/src/games.js` 里也有一份 `ISLE_K`，要同步。
- 所有 import 带同一个 `?v=N`。
- 新模型优先 Blender 出 glb（见 art-direction.md），材质要满足合批约束（见 performance.md）。

## 后端（worker/）
- `src/index.js` 路由与通用接口，`src/life.js` 岛上生活逻辑，`src/games.js` 小游戏 / 联机。
- 数据库：`schema.sql` + `migrate_v15.sql` + `migrate_sys.sql`。
- 密钥（ACCESS_HASH、VAPID 等）存在 Cloudflare secrets，仓库和本地都拿不到线上值；本地用测试值（见 deploy-and-testing.md）。
- Worker 会读 `site/fishdata.js`、`site/lifedata.js`、`site/derbydata.js`，所以改这些也会触发 Worker 部署。
