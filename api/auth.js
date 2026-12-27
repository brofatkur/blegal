const COOKIE = "blegal_cms_oauth_state";

function siteOrigin(req) {
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const proto = req.headers["x-forwarded-proto"] || "https";
  return `${proto}://${host}`;
}

function randomState() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;
}

export default function handler(req, res) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  if (!clientId) {
    res.statusCode = 503;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(
      "<!doctype html><meta charset=utf-8><title>CMS belum siap</title><p>Login GitHub belum dikonfigurasi. Set <code>GITHUB_OAUTH_CLIENT_ID</code> dan <code>GITHUB_OAUTH_CLIENT_SECRET</code> di Vercel. Lihat README.</p>",
    );
    return;
  }

  const origin = siteOrigin(req);
  const state = randomState();
  const redirectUri = `${origin}/api/callback`;
  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("scope", "repo");
  url.searchParams.set("state", state);

  res.statusCode = 302;
  res.setHeader(
    "Set-Cookie",
    `${COOKIE}=${state}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=600`,
  );
  res.setHeader("Location", url.toString());
  res.end();
}
