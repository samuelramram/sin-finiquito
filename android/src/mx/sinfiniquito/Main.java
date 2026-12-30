package mx.sinfiniquito;
import android.app.Activity; import android.content.res.AssetManager; import android.graphics.Color; import android.os.Build; import android.os.Bundle; import android.view.View; import android.view.WindowManager; import android.webkit.*; import android.widget.Toast; import java.io.*; import java.util.*;
/** Muestra el juego guardado en la app. Con internet, baja la version nueva de GitHub. */
public class Main extends Activity {
  static final String HOST = "sinfiniquito.local", REPO = "https://raw.githubusercontent.com/samuelramram/sin-finiquito/main/web/"; WebView w; Actualizador act; volatile File dir; long rev; boolean buscando;
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    if (Build.VERSION.SDK_INT >= 28) getWindow().getAttributes().layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    int inc = 0; try { inc = Actualizador.version(Actualizador.leer(getAssets().open("lista.txt"), 1 << 20)); } catch (IOException e) { }
    act = new Actualizador(new File(getFilesDir(), "juego"), REPO, inc); act.limpiar(); dir = act.activa();
    w = new WebView(this); w.setBackgroundColor(Color.rgb(125, 12, 28)); w.setOverScrollMode(View.OVER_SCROLL_NEVER); w.setVerticalScrollBarEnabled(false);
    WebSettings s = w.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false); s.setAllowFileAccess(false); s.setAllowContentAccess(false); s.setTextZoom(100); s.setBlockNetworkLoads(true);
    w.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
        if (!HOST.equals(r.getUrl().getHost())) return vacio();
        String p = r.getUrl().getPath(); p = p == null || p.equals("/") ? "index.html" : p.substring(1);
        try { String t = p.endsWith(".html") ? "text/html" : p.endsWith(".js") ? "text/javascript" : p.endsWith(".woff2") ? "font/woff2" : "application/octet-stream"; return new WebResourceResponse(t, t.startsWith("text") ? "utf-8" : null, abrir(p)); } catch (IOException e) { return vacio(); }
      }
      WebResourceResponse vacio() { return new WebResourceResponse("text/plain", "utf-8", 404, "No", new HashMap<String, String>(), new ByteArrayInputStream(new byte[0])); }
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return !HOST.equals(r.getUrl().getHost()); }
    });
    setContentView(w); w.loadUrl("https://" + HOST + "/index.html"); revisar();
  }
  InputStream abrir(String p) throws IOException { File d = dir; if (d == null) return getAssets().open(p); File f = new File(d, p); if (!f.getCanonicalPath().startsWith(d.getCanonicalPath() + File.separator)) throw new IOException("fuera"); return new FileInputStream(f); }
  /** Si la version bajada no arranca, regresa a la incluida. */
  void revisar() { if (dir != null) w.postDelayed(() -> { if (!isDestroyed()) w.evaluateJavascript("!!window.__ub", v -> { if (!"true".equals(v) && dir != null) { act.descartar(); dir = null; w.reload(); } }); }, 12000); }
  void buscar() {
    if (buscando || System.currentTimeMillis() - rev < 600000) return; buscando = true; rev = System.currentTimeMillis();
    new Thread(() -> { boolean ok = act.buscar(); runOnUiThread(() -> { buscando = false; if (!ok || isDestroyed()) return;
      w.evaluateJavascript("!!(window.__enMenu&&window.__enMenu())", v -> { if ("true".equals(v)) { dir = act.activa(); w.reload(); revisar(); Toast.makeText(this, "Sin Finiquito actualizado", Toast.LENGTH_SHORT).show(); } else Toast.makeText(this, "Hay versión nueva. Entra al cerrar y volver a abrir la app.", Toast.LENGTH_LONG).show(); }); }); }).start();
  }
  void full() { getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY); }
  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) full(); }
  @Override protected void onResume() { super.onResume(); w.onResume(); w.resumeTimers(); buscar(); }
  @Override protected void onPause() { w.onPause(); w.pauseTimers(); super.onPause(); }
  @Override public void onBackPressed() { w.evaluateJavascript("window.__atras?__atras():false", v -> { if (!"true".equals(v)) moveTaskToBack(true); }); }
  @Override protected void onDestroy() { w.destroy(); super.onDestroy(); }
}
