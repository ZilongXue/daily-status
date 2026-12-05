#!/usr/bin/env python3
"""每天一次：把线上 D1（小窝的互动、背包、相册密文…）逐表导出成 JSON，存到 state/backup/（不进 git），只留最近 14 天。
hourly.sh 每 10 分钟调一次，今天已经备份过就什么都不做。（wrangler 3 的 d1 export 鉴权会失败，所以用 SELECT * 逐表导；恢复时按表写回，先确认再做。）"""
import datetime, json, os, pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent
OUT = ROOT / "state" / "backup"
NODE_BIN = pathlib.Path.home() / ".nvm/versions/node/v22.13.1/bin"
KEEP = 14
TABLES = ["events", "meta", "catches", "photos"]  # subs（推送订阅）不备份
# launchd 里 wrangler 的 OAuth 刷新会失效（2026-11-23 起 400），所以非交互备份用一个只有 D1 Read 的
# API token：存在 Keychain（service 见下），账号 ID 放在 gitignore 的 state/ 里（仓库是公开的）。
KEYCHAIN_SERVICE = "cloudflare-d1-backup"
ACCOUNT_ID_FILE = ROOT / "state" / "cloudflare_account_id"
FAIL_STAMP = OUT / ".last_fail"
RETRY_MIN = 60  # 失败后至少隔这么久再试，别每 10 分钟刷一次日志


def cloudflare_env() -> dict:
    r = subprocess.run(["/usr/bin/security", "find-generic-password", "-s", KEYCHAIN_SERVICE, "-w"],
                       capture_output=True, text=True)
    token = r.stdout.strip() if r.returncode == 0 else ""
    if not token:
        return {}  # 没配 token 就退回 wrangler 自己的 OAuth 登录（交互环境里 `wrangler login` 后可用）
    env = {"CLOUDFLARE_API_TOKEN": token}
    if ACCOUNT_ID_FILE.exists():
        env["CLOUDFLARE_ACCOUNT_ID"] = ACCOUNT_ID_FILE.read_text().strip()
    return env


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    day = datetime.date.today().isoformat()
    dest = OUT / f"nest-{day}.json"
    if dest.exists() and dest.stat().st_size > 0:
        return 0
    if "--force" not in sys.argv and FAIL_STAMP.exists() and \
            datetime.datetime.now().timestamp() - FAIL_STAMP.stat().st_mtime < RETRY_MIN * 60:
        return 0
    env = {**os.environ, "PATH": f"{NODE_BIN}:{os.environ.get('PATH', '/usr/bin:/bin')}", **cloudflare_env()}
    out = {"day": day}
    for table in TABLES:
        r = subprocess.run(["npx", "wrangler", "d1", "execute", "nest", "--remote", "--json", "--command", f"SELECT * FROM {table}"],
                           cwd=ROOT / "worker", env=env, capture_output=True, text=True, timeout=300)
        try:
            out[table] = json.loads(r.stdout)[0]["results"]
        except Exception:
            if "no such table" in r.stdout + r.stderr:
                out[table] = []
                continue
            print(f"备份失败（{table}）：", (r.stderr or r.stdout)[-400:], file=sys.stderr)
            if "CLOUDFLARE_API_TOKEN" not in env:
                print(f"  提示：Keychain 里没有 {KEYCHAIN_SERVICE} 的 token，launchd 下 OAuth 会失效。", file=sys.stderr)
            FAIL_STAMP.touch()
            return 1
    FAIL_STAMP.unlink(missing_ok=True)
    tmp = dest.with_suffix(".tmp")
    tmp.write_text(json.dumps(out, ensure_ascii=False))
    tmp.replace(dest)
    print(f"已备份 -> {dest.relative_to(ROOT)} ({dest.stat().st_size // 1024} KB, " + ", ".join(f"{t} {len(out[t])}" for t in TABLES) + ")")
    for old in sorted(OUT.glob("nest-*.json"))[:-KEEP]:
        old.unlink()
    return 0


if __name__ == "__main__":
    sys.exit(main())
