#!/usr/bin/env python3
"""导出 -> 加密 -> 发布到 GitHub Pages 的 gh-pages 分支。

  python3 publish.py --local          # 只导出并加密到 site/data.enc.json，不推送（本地预览用）
  python3 publish.py                  # 导出 + 加密 + 推送（每次都是一个孤儿提交、强推，公开历史里只有最新一份）
  python3 publish.py --set-password   # 设置/更换页面密码（存进 macOS 钥匙串，不落盘）

数据流：~/Documents/health/whoop/export_status.py 写明文 status.json（只在 whoop/data/ 里，不进这个仓库）
        -> 这里用 AES-256-GCM 加密（密钥 = PBKDF2-SHA256(密码, salt, 600k 轮)）-> site/data.enc.json（只有密文）
浏览器端用 WebCrypto 做同样的推导和解密，密码永远不会离开看的人的设备。

需要 `cryptography`（anaconda 自带）。密码在钥匙串里：service = daily-status-page。
"""
from __future__ import annotations

import argparse
import base64
import getpass
import hashlib
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

ROOT = Path(__file__).resolve().parent
SITE = ROOT / "site"
STATE = ROOT / "state"          # gitignored：salt 等本地状态
SALT_FILE = STATE / "salt.b64"
ENC = SITE / "data.enc.json"
LOCAL_SITE = ROOT / "state" / "site.local"  # 存在时：页面代码用本机工作区的 site/（真机调试用），否则用 origin/main
WHOOP = Path.home() / "Documents" / "health" / "whoop"
EXPORT = WHOOP / "export_status.py"
STATUS = WHOOP / "data" / "status.json"
KEYCHAIN_SERVICE = "daily-status-page"
ITERATIONS = 600_000
BRANCH = "gh-pages"


def b64(b: bytes) -> str:
    return base64.b64encode(b).decode()


def password() -> str:
    pw = os.environ.get("STATUS_PAGE_PASSWORD")  # 只给本地测试用
    if pw:
        return pw
    r = subprocess.run(["/usr/bin/security", "find-generic-password", "-s", KEYCHAIN_SERVICE, "-a", os.environ.get("USER", ""), "-w"],
                       capture_output=True, text=True)
    if r.returncode != 0 or not r.stdout.strip():
        sys.exit("钥匙串里没有页面密码，先跑：python3 publish.py --set-password")
    return r.stdout.rstrip("\n")


def set_password() -> None:
    pw = getpass.getpass("新的页面密码（建议 4 个以上随机词组成的短语）: ")
    if len(pw) < 10:
        sys.exit("太短了：密文是公开的，短密码能被离线暴力破解。至少 10 个字符，最好更长。")
    if getpass.getpass("再输一次: ") != pw:
        sys.exit("两次不一致。")
    subprocess.run(["/usr/bin/security", "add-generic-password", "-U", "-s", KEYCHAIN_SERVICE,
                    "-a", os.environ.get("USER", ""), "-w", pw], check=True)
    STATE.mkdir(exist_ok=True)
    SALT_FILE.write_text(b64(os.urandom(16)))  # 换密码顺便换 salt，旧设备上记住的密钥自动失效
    print("已存进钥匙串。下次发布后，看的人需要输入新密码。")
    print("互动功能的令牌也跟着变了：跑 `python3 publish.py --api-hash | (cd worker && npx wrangler secret put ACCESS_HASH)` 更新 Worker。")


def salt() -> bytes:
    if not SALT_FILE.exists():
        STATE.mkdir(exist_ok=True)
        SALT_FILE.write_text(b64(os.urandom(16)))
    return base64.b64decode(SALT_FILE.read_text())


def derive_key(pw: str) -> bytes:
    return PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt(), iterations=ITERATIONS).derive(pw.encode())


def api_hash(pw: str) -> str:
    """互动 API 的访问令牌 = sha256(页面密钥 || "nest-api-v1")，浏览器端算法相同；Worker 里只存令牌的 sha256。"""
    token = hashlib.sha256(derive_key(pw) + b"nest-api-v1").hexdigest()
    return hashlib.sha256(token.encode()).hexdigest()


def encrypt(plaintext: bytes, pw: str) -> dict:
    s = salt()
    key = derive_key(pw)
    iv = os.urandom(12)
    ct = AESGCM(key).encrypt(iv, plaintext, None)
    return {"v": 1, "kdf": "PBKDF2-SHA256", "iter": ITERATIONS, "salt": b64(s), "iv": b64(iv), "ct": b64(ct)}


# launchd 里跑的时候，网络卡住会让 ssh 一直挂着：不许交互、连接 20 秒超时、每 15 秒心跳
SSH = "ssh -o BatchMode=yes -o ConnectTimeout=20 -o ServerAliveInterval=15 -o ServerAliveCountMax=4"


def git(*args: str, env: dict | None = None, timeout: int = 60) -> str:
    return subprocess.run(["git", "-C", str(ROOT), *args], check=True, capture_output=True, text=True, timeout=timeout,
                          env={**os.environ, "GIT_SSH_COMMAND": SSH, **(env or {})}).stdout.strip()


def deploy() -> None:
    """页面代码取 GitHub 上 main 的 site/（云端改完推 main 就算数，本机不用 git pull），
    本机只提供加密数据 data.enc.json；做成没有父提交的提交，强推到 gh-pages。公开历史里永远只有这一份。
    GitHub Actions（.github/workflows/pages.yml）在 site/ 有改动时也会用同样的方式重建 gh-pages。"""
    with tempfile.TemporaryDirectory() as tmp:
        env = {"GIT_INDEX_FILE": str(Path(tmp) / "index")}
        if LOCAL_SITE.exists():
            # 想把本机工作区里没提交的页面代码发到线上真机调试时才用：touch state/site.local
            git("--work-tree", str(SITE), "add", "-A", "--", ".", ":(exclude,glob)**/.DS_Store", env=env)
        else:
            src = "HEAD"
            try:
                git("fetch", "--quiet", "origin", "main", timeout=60)
                src = "origin/main"
            except (subprocess.TimeoutExpired, subprocess.CalledProcessError):
                print("取 origin/main 失败，这次用本地 HEAD 的页面代码")
            git("read-tree", f"{src}:site", env=env)
            git("--work-tree", str(SITE), "add", "-f", "--", "data.enc.json", env=env)
        tree = git("write-tree", env=env)
        commit = git("commit-tree", tree, "-m", "update", env=env)
    for attempt in (1, 2):
        try:
            git("push", "--force", "--quiet", "origin", f"{commit}:refs/heads/{BRANCH}", timeout=120)
            break
        except (subprocess.TimeoutExpired, subprocess.CalledProcessError):
            if attempt == 2:
                raise
    print(f"已推送 -> {BRANCH} ({commit[:7]})")


def main() -> int:
    ap = argparse.ArgumentParser(description="导出 -> 加密 -> 推送")
    ap.add_argument("--local", action="store_true", help="只生成 site/data.enc.json，不推送")
    ap.add_argument("--set-password", action="store_true")
    ap.add_argument("--api-hash", action="store_true", help="打印互动 API 令牌的 sha256（给 Worker 的 ACCESS_HASH，用管道传，别贴到聊天里）")
    args = ap.parse_args()
    if args.set_password:
        set_password()
        return 0
    if args.api_hash:
        print(api_hash(password()))
        return 0
    subprocess.run([sys.executable, str(EXPORT), "--out", str(STATUS)], check=True)
    # 称呼（比如她的名字）放在加密数据里，不写进公开的代码：state/profile.json，例如 {"her": "..."}
    data = json.loads(STATUS.read_text())
    profile = STATE / "profile.json"
    if profile.exists():
        data["names"] = json.loads(profile.read_text())
    blob = encrypt(json.dumps(data, ensure_ascii=False).encode(), password())
    tmp = ENC.with_suffix(".tmp")
    tmp.write_text(json.dumps(blob))
    tmp.replace(ENC)
    print(f"已加密 -> {ENC.relative_to(ROOT)}")
    if not args.local:
        deploy()
    return 0


if __name__ == "__main__":
    sys.exit(main())
