package io.github.zilongxue.nest;

import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/**
 * 小窝 App：全屏 WebView，打开线上的小岛页面。
 * - 沉浸式全屏（状态栏、导航栏收起，从边上划一下会临时出来）；玩的时候屏幕不自动锁；
 * - 同一个网站里的链接留在 App 里，别的链接交给浏览器；
 * - 返回键：页面能后退就后退，不能就把 App 放到后台（不退出，下次回来还在原地）；
 * - 网络断了：页面自己的 service worker 会用缓存顶上；第一次打开就断网时显示一个"重试"页。
 * - 网页里的文件选择（唱片机「加歌」）交给系统的文件选择器；
 * 页面通过 User-Agent 里的 "NestApp/2" 知道自己在 App 里（1 = 还没接文件选择器的旧版）。
 */
public class MainActivity extends Activity {
    static final String HOME = "https://zilongxue.github.io/daily-status/?src=app";
    static final String HOST = "zilongxue.github.io";
    static final int PICK = 7;
    WebView web;
    ValueCallback<Uri[]> picking; // 网页正等着的那次选文件

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#FDE8DA"));
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100); // 系统字体调大时页面布局不乱
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setUserAgentString(s.getUserAgentString() + " NestApp/2");
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (picking != null) picking.onReceiveValue(null); // 不回一声，网页的按钮就再也点不动了
                picking = cb;
                // 网页的 accept 里混着后缀名（.mp3），系统选择器只认 MIME，所以这里自己写
                Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("audio/*")
                    .putExtra(Intent.EXTRA_ALLOW_MULTIPLE, p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
                try { startActivityForResult(Intent.createChooser(i, "选一首歌"), PICK); }
                catch (Exception e) { picking = null; return false; }
                return true;
            }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                if (!req.isForMainFrame()) return false; // 唱片机小窗里的 B 站 / 网易云播放器，别把它想打开的 App 链接弹出去
                Uri u = req.getUrl();
                if (HOST.equals(u.getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                return true;
            }
            @Override
            public void onReceivedError(WebView v, WebResourceRequest req, WebResourceError err) {
                if (!req.isForMainFrame()) return;
                v.loadDataWithBaseURL(null, OFFLINE, "text/html", "utf-8", null);
            }
        });
        if (saved != null) web.restoreState(saved); else web.loadUrl(HOME);
        immersive();
    }

    static final String OFFLINE = "<html><head><meta name=viewport content='width=device-width,initial-scale=1'></head>"
        + "<body style='margin:0;height:100vh;display:grid;place-items:center;background:#FDE8DA;font-family:sans-serif;color:#5a4a5c;text-align:center'>"
        + "<div><div style='font-size:64px'>🦖</div><p>网络好像断了…</p>"
        + "<button onclick=\"location.href='" + HOME + "'\" style='font-size:18px;padding:10px 26px;border:0;border-radius:22px;background:#ffe08a'>再试一次</button></div></body></html>";

    void immersive() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false); // 画面铺到摄像头那一圈（页面自己用 safe-area 留边）
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean focus) { super.onWindowFocusChanged(focus); if (focus) immersive(); }

    @Override
    protected void onActivityResult(int req, int result, Intent data) {
        if (req != PICK) { super.onActivityResult(req, result, data); return; }
        if (picking == null) return;
        Uri[] got = null;
        if (result == RESULT_OK && data != null) {
            ClipData many = data.getClipData();
            if (many != null) { got = new Uri[many.getItemCount()]; for (int i = 0; i < got.length; i++) got[i] = many.getItemAt(i).getUri(); }
            else if (data.getData() != null) got = new Uri[] { data.getData() };
        }
        picking.onReceiveValue(got);
        picking = null;
    }

    @Override
    public void onBackPressed() { if (web.canGoBack()) web.goBack(); else moveTaskToBack(true); }

    @Override
    protected void onPause() { super.onPause(); web.onPause(); }

    @Override
    protected void onResume() { super.onResume(); web.onResume(); }

    @Override
    protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }
}
