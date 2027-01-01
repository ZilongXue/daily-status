# tools/g：site/g/ 这个独立页面的源码

- 页面 `site/g/`（`index.html`、`g.js`、`a.bin`）都是生成的，改这里的 `src/` 再打包：
  `mkdir -p /tmp/gdep && cd /tmp/gdep && npm init -y && npm i esbuild three@0.170`，然后 `node tools/g/build.mjs /tmp/gdep`。
- 文字全部加密在 `a.bin` 里（AES-256-GCM），仓库和网页源码里都没有原文。钥匙在链接 `#` 后面，浏览器不会把它发给服务器。**钥匙和原文不要提交进仓库。**
- 改文字：`python3 fonts.py …`（裁字体，用法见文件头）→ `node seal.mjs 文案.json 字体目录 钥匙文件` → `node build.mjs …`。用同一把钥匙，已经发出去的链接就继续有效。
- 换钥匙：换一个新的钥匙文件再跑 `seal.mjs`，把打印出来的 `TOKEN_HASH` 填进 `worker/src/gift.js`；旧链接从此打不开。
- 清单的勾选和新增存在后端 `/gift`（D1 的 meta 表，键 `g27:`），内容是密文。没网时先存本机，下次打开补发。
- 模型是 `site/models/` 的副本（`site/g/models/`），以后主游戏换模型不影响这一页。
- 打成一个普通脚本、不用 importmap，照顾 QQ / 微信自带的浏览器；没有 WebGL2 时退回静态背景图 `bg.webp`，流程照样能走完。`?flat` 可以强制看这个版本。
- 字体：霞鹜文楷、ZCOOL KuaiLe、Grand Hotel，都是 SIL OFL 1.1。

## 回小岛的转场

点「回小岛」→ 放玻璃球（没看过就完整放）→ 镜头冲进玻璃球、天亮 → 铺满 `#fff6ec` 后换页。换页前在 sessionStorage 写 `nest.in`，`site/index.html` 开头的小脚本看到它才会铺同一个底色、再从玻璃球里展开；平时打开不执行。换页要用的文件在组队那一页就开始后台预取。
