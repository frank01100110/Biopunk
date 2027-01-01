package com.frank.biopunk;

import android.app.Activity;
import android.os.Bundle;
import android.os.Build;
import android.graphics.Color;
import android.view.View;
import android.view.WindowManager;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.ValueCallback;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.Collections;

public final class MainActivity extends Activity {
    private static final String GAME_URL = "https://app.biopunk.invalid/index.html";
    private WebView game;
    private boolean backPending;

    private String gameVersion() {
        try {
            return getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
        } catch (android.content.pm.PackageManager.NameNotFoundException e) {
            return Long.toString(System.currentTimeMillis());
        }
    }

    @Override public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        immersive();
        game = new WebView(this);
        game.setBackgroundColor(Color.rgb(8,14,16));
        game.setOverScrollMode(View.OVER_SCROLL_NEVER);
        game.setVerticalScrollBarEnabled(false);
        game.setHorizontalScrollBarEnabled(false);
        final String gameUrl = GAME_URL + "?v=" + gameVersion();
        WebSettings settings = game.getSettings();
        settings.setCacheMode(WebSettings.LOAD_NO_CACHE);
        game.clearCache(true); // HTTP cache only; keep localStorage and progress.
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        game.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                return !gameUrl.equals(r.getUrl().toString());
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                if (gameUrl.equals(r.getUrl().toString())) {
                    try {
                        WebResourceResponse response = new WebResourceResponse("text/html", "UTF-8", getAssets().open("index.html"));
                        response.setResponseHeaders(Collections.singletonMap("Cache-Control", "no-store, no-cache, must-revalidate"));
                        return response;
                    } catch (IOException e) {
                        return empty();
                    }
                }
                return empty(); // No external requests.
            }
            private WebResourceResponse empty() {
                return new WebResourceResponse("text/plain", "UTF-8", new ByteArrayInputStream(new byte[0]));
            }
        });
        setContentView(game);
        game.loadUrl(gameUrl);
        if (Build.VERSION.SDK_INT >= 33) Api33Back.register(this);
    }

    private void immersive() {
        getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY |
            View.SYSTEM_UI_FLAG_FULLSCREEN |
            View.SYSTEM_UI_FLAG_HIDE_NAVIGATION |
            View.SYSTEM_UI_FLAG_LAYOUT_STABLE |
            View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN |
            View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override public void onWindowFocusChanged(boolean focused) {
        super.onWindowFocusChanged(focused);
        if (focused) immersive();
    }

    @Override protected void onPause() {
        if (game != null) {
            game.evaluateJavascript("if(typeof mode!=='undefined' && mode==='play')pause()", null);
            game.onPause();
        }
        super.onPause();
    }

    @Override protected void onResume() {
        super.onResume();
        if (game != null) game.onResume();
        immersive();
    }

    // Android 13+ gesture / navigation button, and legacy back on older devices.
    private static final class Api33Back {
        static void register(MainActivity activity) {
            activity.getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT, activity::dispatchBack);
        }
    }

    @Override public void onBackPressed() {
        dispatchBack();
    }

    private void dispatchBack() {
        if (game == null) { finish(); return; }
        if (backPending || isFinishing()) return;
        backPending = true;
        game.evaluateJavascript(
            "(function(){return typeof window.biopunkBack==='function' ? window.biopunkBack() : false;})()",
            new ValueCallback<String>() {
                @Override public void onReceiveValue(String value) {
                    backPending = false;
                    if ("true".equals(value) && !isFinishing()) finish();
                }
            });
    }

    @Override protected void onDestroy() {
        if (game != null) {
            game.destroy();
            game = null;
        }
        super.onDestroy();
    }
}
