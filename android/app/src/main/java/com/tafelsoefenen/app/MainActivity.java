package com.tafelsoefenen.app;

import android.annotation.SuppressLint;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import androidx.activity.ComponentActivity;
import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.core.content.FileProvider;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.WebViewAssetLoader;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

/**
 * Schil om de webapp. index.html zit in het pakket en draait in een WebView; er is geen netwerk nodig.
 * De webapp praat met de schil via window.TafelsApp (zie Bridge) en krijgt antwoord via window.TafelsAppEvent.
 */
public class MainActivity extends ComponentActivity {
    /**
     * NOOIT WIJZIGEN: aan dit adres hangt de opgeslagen voortgang van alle spelers.
     * Het domein is door Google gereserveerd voor bestanden in apps en bestaat niet op internet.
     */
    private static final String HOST = "appassets.androidplatform.net";
    private static final String START = "https://" + HOST + "/index.html";

    private FrameLayout root;
    private WebView web;
    private ValueCallback<Uri[]> fileCallback;
    private String saveName, saveText;
    private String move;   // "code:gegevens" uit de oude app, tot de webapp het ophaalt

    private final ActivityResultLauncher<Intent> openFile =
            registerForActivityResult(new ActivityResultContracts.StartActivityForResult(), r -> {
                if (fileCallback == null) return;
                Uri uri = r.getData() == null ? null : r.getData().getData();
                fileCallback.onReceiveValue(r.getResultCode() == RESULT_OK && uri != null ? new Uri[]{uri} : null);
                fileCallback = null;
            });

    private final ActivityResultLauncher<String> createFile =
            registerForActivityResult(new ActivityResultContracts.CreateDocument("text/plain"), this::writeBackup);

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        root = new FrameLayout(this);
        // De balken van Android en het toetsenbord krijgen een eigen rand; de webapp vult de rest
        ViewCompat.setOnApplyWindowInsetsListener(root, (v, insets) -> {
            Insets i = insets.getInsets(WindowInsetsCompat.Type.systemBars()
                    | WindowInsetsCompat.Type.displayCutout() | WindowInsetsCompat.Type.ime());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsetsCompat.CONSUMED;
        });
        setContentView(root);
        setBar(getColor(R.color.achtergrond));

        if (state != null) {
            saveName = state.getString("saveName");
            saveText = state.getString("saveText");
        } else {
            readMove(getIntent());
        }
        addWeb();

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                // De webapp houdt zelf stappen bij in de geschiedenis; zonder stappen gaat de app dicht
                if (web != null && web.canGoBack()) web.goBack();
                else finish();
            }
        });
    }

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    private void addWeb() {
        WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0);
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.achtergrond));
        web.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);   // de opmaak past precies; grote systeemletters zouden hem breken
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.addJavascriptInterface(new Bridge(), "TafelsApp");

        WebViewAssetLoader assets = new WebViewAssetLoader.Builder()
                .setDomain(HOST)
                .addPathHandler("/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest req) {
                return assets.shouldInterceptRequest(req.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (HOST.equals(u.getHost())) return false;
                if ("https".equals(u.getScheme())) start(new Intent(Intent.ACTION_VIEW, u));
                return true;
            }

            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                // Android heeft de pagina opgeruimd (geheugen): opnieuw beginnen in plaats van crashen
                root.removeView(v);
                v.destroy();
                web = null;
                addWeb();
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = cb;
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");   // sommige apps geven een back-up een ander type; de webapp controleert de inhoud
                try {
                    openFile.launch(i);
                } catch (ActivityNotFoundException e) {
                    fileCallback = null;
                    return false;
                }
                return true;
            }
        });
        root.addView(web, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        web.loadUrl(START);
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        if (readMove(intent)) event("move", true, "");
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onPause() {
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        // Kleine back-ups onthouden terwijl het bewaarvenster open staat; te groot zou Android weigeren
        if (saveText != null && saveText.length() < 200_000) {
            out.putString("saveName", saveName);
            out.putString("saveText", saveText);
        }
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            root.removeView(web);
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }

    private SharedPreferences verhuis() {
        return getSharedPreferences("verhuis", MODE_PRIVATE);
    }

    private boolean readMove(Intent intent) {
        Uri u = intent == null ? null : intent.getData();
        if (u == null || !"tafelsoefenen".equals(u.getScheme()) || !"verhuis".equals(u.getHost())) return false;
        String c = u.getQueryParameter("c"), d = u.getQueryParameter("d");
        if (c == null || d == null || !c.matches("[0-9a-f]{24}") || !d.matches("[A-Za-z0-9_-]+")) return false;
        move = c + ":" + d;
        return true;
    }

    private void writeBackup(Uri uri) {
        String text = saveText, name = saveName;
        saveText = saveName = null;
        if (uri == null) { event("save", false, ""); return; }
        if (text == null) { event("fail", false, ""); return; }
        try (OutputStream o = getContentResolver().openOutputStream(uri, "wt")) {
            o.write(text.getBytes(StandardCharsets.UTF_8));
        } catch (Exception e) {
            event("fail", false, "");
            return;
        }
        event("save", true, name);
    }

    private boolean start(Intent i) {
        try {
            startActivity(i);
            return true;
        } catch (ActivityNotFoundException | SecurityException e) {
            return false;
        }
    }

    private void setBar(int color) {
        root.setBackgroundColor(color);
        boolean light = Color.luminance(color) > 0.5f;
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), root);
        c.setAppearanceLightStatusBars(light);
        c.setAppearanceLightNavigationBars(light);
    }

    private void event(String kind, boolean ok, String name) {
        if (web != null) web.evaluateJavascript("window.TafelsAppEvent && TafelsAppEvent('" + kind + "'," + ok + ","
                + JSONObject.quote(name) + ")", null);
    }

    /** Wat de webapp aan de schil kan vragen. Deze methodes lopen niet op de hoofdthread. */
    private class Bridge {
        /** De browsers op deze telefoon, de standaardbrowser eerst: [{"p": pakket, "n": naam}]. Elke browser heeft eigen opslag. */
        @JavascriptInterface
        public String browsers() {
            JSONArray out = new JSONArray();
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse("https://example.com/")).addCategory(Intent.CATEGORY_BROWSABLE);
            PackageManager pm = getPackageManager();
            ResolveInfo std = pm.resolveActivity(i, PackageManager.MATCH_DEFAULT_ONLY);
            String eerst = std == null ? "" : std.activityInfo.packageName;
            Set<String> gezien = new HashSet<>();
            List<ResolveInfo> alle = new ArrayList<>(pm.queryIntentActivities(i, PackageManager.MATCH_ALL));
            alle.sort(Comparator.comparing(r -> !r.activityInfo.packageName.equals(eerst)));
            for (ResolveInfo r : alle) {
                String p = r.activityInfo.packageName;
                if (!gezien.add(p)) continue;
                try {
                    out.put(new JSONObject().put("p", p).put("n", r.activityInfo.applicationInfo.loadLabel(pm).toString()));
                } catch (JSONException e) {
                    // deze browser overslaan
                }
            }
            return out.toString();
        }

        /** Opent de oude app in de browser, met de code waarmee die de voortgang mag teruggeven. */
        @SuppressLint("ApplySharedPref")
        @JavascriptInterface
        public boolean openOld(String code, String browser) {
            if (code == null || !code.matches("[0-9a-f]{24}")) return false;
            // Meteen op schijf: Android mag de app sluiten zodra de browser in beeld is, en de WebView bewaart pas na enkele seconden
            verhuis().edit().putString("code", code).commit();
            Uri.Builder u = Uri.parse(BuildConfig.OUDE_URL).buildUpon().appendQueryParameter("verhuis", code);
            if (!BuildConfig.OUDE_NAAR.isEmpty()) u.appendQueryParameter("naar", BuildConfig.OUDE_NAAR);
            Intent i = new Intent(Intent.ACTION_VIEW, u.build());
            i.addCategory(Intent.CATEGORY_BROWSABLE);
            if (browser != null && !browser.isEmpty()) i.setPackage(browser);
            return start(i);
        }

        /** De code van de laatste vraag aan de oude app, of leeg. */
        @JavascriptInterface
        public String moveCode() {
            return verhuis().getString("code", "");
        }

        /** De voortgang is binnen: de code geldt niet meer. */
        @JavascriptInterface
        public void moveDone() {
            verhuis().edit().remove("code").apply();
        }

        /** Eén keer op te halen: "code:gegevens", of leeg. */
        @JavascriptInterface
        public String takeMove() {
            synchronized (MainActivity.this) {
                String m = move;
                move = null;
                return m == null ? "" : m;
            }
        }

        @JavascriptInterface
        public void saveFile(String name, String text) {
            runOnUiThread(() -> {
                saveName = name;
                saveText = text;
                try {
                    createFile.launch(name);
                } catch (ActivityNotFoundException e) {
                    event("fail", false, "");
                }
            });
        }

        @JavascriptInterface
        public void shareFile(String name, String text) {
            runOnUiThread(() -> {
                try {
                    File dir = new File(getCacheDir(), "delen");
                    File[] old = dir.listFiles();
                    if (old != null) for (File f : old) f.delete();
                    dir.mkdirs();
                    File f = new File(dir, new File(name).getName());
                    try (OutputStream o = new FileOutputStream(f)) {
                        o.write(text.getBytes(StandardCharsets.UTF_8));
                    }
                    Uri uri = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".bestanden", f);
                    Intent i = new Intent(Intent.ACTION_SEND).setType("text/plain")
                            .putExtra(Intent.EXTRA_STREAM, uri).putExtra(Intent.EXTRA_TITLE, name)
                            .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    i.setClipData(ClipData.newRawUri(name, uri));
                    if (!start(Intent.createChooser(i, null))) event("fail", false, "");
                } catch (Exception e) {
                    event("fail", false, "");
                }
            });
        }

        @JavascriptInterface
        public void setBarColor(String hex) {
            try {
                int c = Color.parseColor(hex);
                runOnUiThread(() -> setBar(c));
            } catch (Exception e) { /* onbekende kleur: laat staan */ }
        }
    }
}
