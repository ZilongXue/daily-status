# 发布和测试

## 发布（推 main 即上线）
- `.github/workflows/pages.yml`：main 上 `site/**` 有改动 → 用这次提交的 `site/` + gh-pages 上已有的 `data.enc.json`
  拼一个孤儿提交，强推 gh-pages。
- `.github/workflows/worker.yml`：main 上 `worker/**` 或 Worker 引用的 `site/` 数据文件有改动 → `wrangler deploy`。
  需要仓库 secrets `CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID`（已配好）。
- 作者 Mac 上原本有 launchd 每 10 分钟跑 `publish.py` 推加密数据；WHOOP 停用后这条线不再重要。
- 协作习惯：每一版开一个 PR，PR 标题形如 `v62: …`，作者同意后 squash 合并。合并后用
  `gh api repos/ZilongXue/daily-status/actions/runs` 看两个 workflow 是否成功。
- GitHub Pages 有最多 ~10 分钟缓存；SW 缓存 6 小时内不重复请求，所以一定要加 `?v=`。

## 本地测试环境（和线上完全隔离）
```sh
cd worker && npm ci && cd ..
./dev.sh          # 本地 Worker（8787，本地 SQLite 版 D1）+ 静态页面（8765）；首次自动建表
./dev.sh reset    # 清空本地库
```
- `worker/.dev.vars`（gitignore，自己写）放测试值：
  - `ACCESS_HASH` = sha256hex(测试令牌的 hex 字符串)，测试令牌 = sha256hex( sha256raw("nest-dev") + "nest-api-v1" )
  - `SYS_HASH` = sha256hex(64 个 `a`)
  - `DEV=1`（开调试接口，如 `debug_skill`、钓鱼 `force` 指定鱼、`rush:1` 让机器 / 菜立即就绪）
- 本地库需要依次执行 `schema.sql`、`migrate_v15.sql`、`migrate_sys.sql`（`npx wrangler d1 execute nest --local --file …`）。
- 打开 `http://localhost:8765/?demo=green&perf`。先在 localStorage 设 `nest.who`（`me` / `her`）和 `nest.view`，
  否则钓鱼等会报错。两个窗口各选一个身份可测联机。

## 调试钩子（URL 加 `?perf`）
- `__go(spotId)` 走到热点、`__spots()` 列热点、`__me()` 当前角色、`__isle()`、`__nav.stats()` 可走面积、`__pet()`。
- `NEST3D.goIsle('sakura'|'snow'|'volcano')` 去外岛（看返回值判断能否进岛）。
- `NEST3D.fishThumbs([...ids])` 现场拍鱼图。
- 其他开关：`?norigid`（关动态合批）、`?nomodels`（不用 glb）、`?style=outline`（旧描边画风）、`?head`（鱼头特写预览）、`?xmas`。

## Playwright（云端自带 Chromium）
- headless 用 swiftshader：FPS 只有 ~5，不可信；draw calls / 三角形数可信。走路要等 15 秒以上，小游戏计时用墙钟。
- 测恐龙作息要设 `timezoneId: "Asia/Shanghai"`。
- 多点触控：CDP `Input.dispatchTouchEvent`。
- `rigid3d` 每帧覆盖可见性：截图时想强制显示某物，要在 `setInterval` 里反复设。
- 前后对比：`git worktree add /tmp/before origin/main`，另起一个端口（如 8766）服务，同机位各截一张。
- 云端和作者电脑的 VM 都访问不到线上域名，只能测本地。
