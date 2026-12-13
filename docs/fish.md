# 鱼类图鉴

## 决定（2026-12-06）
- 不要拿食物 / 物件当身体的奇怪鱼，图鉴全部对齐真实鱼类，规模超过星露谷。
- 共 137 条：120 种鱼 + 11 种其他水生生物（虾蟹水母等，单列）+ 6 件杂物（靴子等，单列）。
- **id 不变只换名字和模型**：收集进度、lifedata 任务 / 菜谱都挂在 id 上。

## 代码
- `site/fishdata.js`：鱼的数据（Worker 也读它，改了会触发 Worker 部署）。
- 模型：`fish3d.js`（老 15 种）、`fishgen3d.js`（参数表 G）、`fishv2.js`（新生成器：轮廓扫身体、顶点色花纹、
  带鳍条的扇形鳍，8 类体型）、`fishlooks.js`（每种外观；末尾 `EYE_FIX` 逐种调眼睛）。
- 眼睛是真鱼式（无眼白、暗眼眶、渐变虹膜），`fishv2.js` 的 `EYE_STYLES` 8 类。
- 海里游的鱼用 `lod: "low"`。
- 预览：`site/fishv2-preview.html`，`?head` 看头部特写。

## 图集（v60）
- 图鉴 / 详情 / 钓到卡片 / 背包等用预拍图集 `site/fishatlas.webp` + `site/fishatlas.js`；
  `site/fishicons.js` 的 `fishIcon` / `itemIcon`（`window.NEST_FISHICON`）。图集里没有的才现场 3D 拍。
- **改了鱼的外观或加了鱼，必须重跑** `node tools/fishatlas/build.js`。
