# 已知坑

## 发布 / 协作
- **`?v=` 撞号**：多个 PR 同时排队时版本号会撞。合并前 `git fetch origin main`，`git merge -X theirs origin/main`，
  再把全站 `?v=N` 改成下一个空号，然后合并。
- 曾有并行工作在同一目录误提交别人的 WIP：只提交自己的 hunk（`git apply --cached`）。
- App 页面可能几天不重载：新功能要兼容"从不重载"的旧页面和新后端同时存在。

## 前端
- `view.js`（普通脚本）比 `scene3d.js`（模块）先跑：启动时发的事件 scene3d 收不到，要在模块末尾补发（如 enterGame）。
- 小岛手机：`layout()` 里写 DOM 会触发 `#social` 的 MutationObserver 再排 layout，写之前必须比较"变没变"，否则每帧死循环。
  `#social-main` 是 flex 滚动容器，子元素要 `flex-shrink: 0`，否则带 overflow 的子块被压成嵌套滚动框。
- WebGL 画布上方不要用 `backdrop-filter`（安卓闪黑、卡）。
- 采集点靠近热点会抢点击，锚到 `residents[]`。地图视角前景的高屋顶会挡点击。
- 不描边画风下 `outlined()` 不加子网格：任何取 `children[0]` 当描边外壳的旧代码都会抛错
  （v58 图鉴退回 emoji、v59 三座外岛进不去，都是这个原因）。
- 新加的世界坐标别忘了乘 `ISLE_K`，`worker/src/games.js` 的 `ISLE_K` 同步改。
- 合批约束见 performance.md；违反了会让模型不合批或渲染异常。

## 测试
- headless 帧率很低，小游戏计时用墙钟；走路要等久一点。
- 本地静态服务（8765）可能中途挂，挂了重起。
- 钓鱼前 localStorage 必须有 `nest.who`，否则 `goFish` 报错。
- `rigid3d` 每帧覆盖可见性，截图强制显示要用 `setInterval` 反复设。

## 本机 / 发布物
- Android APK 签名 key 在本机 `state/android/`（不在仓库），丢了就无法原地升级。
- 主线曾有 16 条 `fishgen3d` `Object3D.add` 报错（来源未查）。
