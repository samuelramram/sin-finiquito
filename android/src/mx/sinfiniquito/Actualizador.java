package mx.sinfiniquito;
import java.io.*; import java.net.*; import java.nio.charset.StandardCharsets; import java.security.MessageDigest; import java.util.*;
/** Baja versiones nuevas del juego. Java puro para poder probarlo fuera del cel.
 *  lista.txt: primera linea = version; luego "sha256 ruta" por archivo. */
public class Actualizador {
  final File base; final String url; final int incluida;
  public Actualizador(File base, String url, int incluida) { this.base = base; this.url = url; this.incluida = incluida; }
  static byte[] leer(InputStream i, int max) throws IOException { try (InputStream in = i) { ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[8192]; int n; while ((n = in.read(b)) > 0) { o.write(b, 0, n); if (o.size() > max) throw new IOException("muy grande"); } return o.toByteArray(); } }
  static int version(byte[] lista) { try { return Integer.parseInt(new String(lista, StandardCharsets.UTF_8).split("\n")[0].trim()); } catch (RuntimeException e) { return -1; } }
  static void borrar(File f) { File[] h = f.listFiles(); if (h != null) for (File x : h) borrar(x); f.delete(); }
  static String sha(byte[] d) throws Exception { StringBuilder s = new StringBuilder(); for (byte b : MessageDigest.getInstance("SHA-256").digest(d)) s.append(String.format(Locale.ROOT, "%02x", b)); return s.toString(); }
  int activaN() { try { return Integer.parseInt(new String(leer(new FileInputStream(new File(base, "activa")), 64), StandardCharsets.UTF_8).trim()); } catch (Exception e) { return -1; } }
  /** Carpeta de la version bajada, o null para usar la incluida. */
  public File activa() { int n = activaN(); File d = new File(base, "v" + n); return n > incluida && new File(d, "index.html").exists() ? d : null; }
  public int version() { return activa() == null ? incluida : activaN(); }
  public void limpiar() { File a = activa(); File[] h = base.listFiles(); if (h != null) for (File x : h) if (x.isDirectory() && !x.equals(a)) borrar(x); }
  int mala() { try { return Integer.parseInt(new String(leer(new FileInputStream(new File(base, "mala")), 64), StandardCharsets.UTF_8).trim()); } catch (Exception e) { return -1; } }
  void escribir(String n, String t) throws IOException { File p = new File(base, n + ".tmp"); try (FileOutputStream o = new FileOutputStream(p)) { o.write(t.getBytes(StandardCharsets.UTF_8)); o.getFD().sync(); } if (!p.renameTo(new File(base, n))) throw new IOException("no se pudo guardar"); }
  /** La version bajada no arranco: se descarta y no se vuelve a bajar. */
  public void descartar() { try { escribir("mala", "" + activaN()); } catch (IOException e) { } new File(base, "activa").delete(); }
  byte[] bajar(String p) throws IOException { HttpURLConnection c = (HttpURLConnection) new URL(url + p).openConnection(); c.setConnectTimeout(8000); c.setReadTimeout(15000); c.setUseCaches(false); try { if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode()); return leer(c.getInputStream(), 8 << 20); } finally { c.disconnect(); } }
  /** true si quedo lista una version nueva completa. */
  public boolean buscar() {
    File d = null;
    try {
      base.mkdirs(); byte[] l = bajar("lista.txt"); int v = version(l); if (v <= version() || v == mala()) return false;
      d = new File(base, "v" + v); borrar(d); int n = 0;
      String[] r = new String(l, StandardCharsets.UTF_8).split("\n");
      for (int i = 1; i < r.length; i++) { String q = r[i].trim(); if (q.isEmpty()) continue; int k = q.indexOf(' '); String h = q.substring(0, k), p = q.substring(k + 1).trim(); if (!p.matches("[A-Za-z0-9_-]+(/[A-Za-z0-9_-]+)*\\.[a-z0-9]+")) throw new IOException("ruta rara"); byte[] b = bajar(p); if (!sha(b).equals(h)) throw new IOException("incompleto: " + p); File f = new File(d, p); f.getParentFile().mkdirs(); try (FileOutputStream o = new FileOutputStream(f)) { o.write(b); } n++; }
      if (n == 0 || !new File(d, "index.html").exists()) throw new IOException("sin juego"); escribir("activa", "" + v); return true;
    } catch (Exception e) { if (d != null && !d.equals(activa())) borrar(d); return false; }
  }
}
