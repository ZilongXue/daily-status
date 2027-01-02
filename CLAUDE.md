# 我们的小岛（daily-status）— AI 助手入口

任何 AI 编程助手（Claude Code、Codex 等）接手这个仓库，先读这一页，再按需读 `docs/`。

## 这是什么
一个双人的 3D 浮岛养成小游戏（Three.js，纯静态前端 + Cloudflare Worker 后端），网址
https://zilongxue.github.io/daily-status/ 。最早是 WHOOP 健康状态页，2026-12 起 WHOOP 已停用，
现在方向是纯游戏：星露谷式的收集 / 成长循环（每日结算、技能等级），画风对标动森 / 塞尔达。

两个玩家：作者（代码里是恐龙 `dino` / `"me"`）和另一位主要玩家（小猫 `kitten` / `"her"`，小马是她的坐骑）。

## 必守规则
1. **仓库是公开的。** 不要把任何人的真实姓名、密钥、令牌、哈希、`state/` 里的东西写进代码、文档或提交信息。
   私人资料只在本机 `state/`（已 gitignore）。
2. **推 main 即上线**（GitHub Actions 自动发布页面和 Worker）。所以：开分支 → 开 PR → 等作者点头再合并。
3. **前端缓存版本号**：每次改 `site/` 都把全站 `?v=N` 统一加一（当前 main 是 v61，下一个用 v62）。
   多个 PR 同时排队会撞号，合并前看 [docs/pitfalls.md](docs/pitfalls.md)。
4. 回复作者用**中文**。作者说"全做 / 照这样做"就端到端实现、测试、开 PR，不再反复出方案。
5. 页面不能有任何外部请求（玩家在国内，CDN / Google Fonts 不稳），第三方库都放 `site/vendor/`。
6. 只提交自己的改动（同目录可能有别人的未提交工作）。

## 文档地图
| 文件 | 什么时候读 |
|---|---|
| [docs/architecture.md](docs/architecture.md) | 改代码前：目录、模块分工、坐标约定、后端 |
| [docs/deploy-and-testing.md](docs/deploy-and-testing.md) | 发布流程、本地 / 云端测试、playwright 调试钩子 |
| [docs/preferences.md](docs/preferences.md) | 作者的口味、做过 / 否决过的东西、协作习惯 |
| [docs/art-direction.md](docs/art-direction.md) | 画风规范、Blender 建模管线 |
| [docs/performance.md](docs/performance.md) | 性能基线、动态合批的约束、测法 |
| [docs/fish.md](docs/fish.md) | 鱼类图鉴（137 种）的模型和图集 |
| [docs/pitfalls.md](docs/pitfalls.md) | 已知坑（强烈建议动手前扫一遍） |
| [docs/history.md](docs/history.md) | 版本史 v3–v61 |
| [docs/roadmap.md](docs/roadmap.md) | 待办和等反馈的事项 |

`README.md` 是早期按版本写的长篇设计说明（部分已过时，比如 WHOOP 数据流），细节查它，现状以 `docs/` 为准。

## 更新这些文档
做完一版（合并一个 PR）就顺手更新：`docs/history.md` 加一行，`docs/roadmap.md` 改状态，
新踩的坑写进 `docs/pitfalls.md`。文档跟代码一起进 PR。
