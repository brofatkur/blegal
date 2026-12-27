const COOKIE = "blegal_cms_oauth_state";

function siteOrigin(req) {
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const proto = req.headers["x-forwarded-proto"] || "https";
  return `${proto}://${host}`;
}

function readCookie(req, name) {
  const raw = req.headers.cookie || "";
  const parts = raw.split(";").map((part) => part.trim());
  const match = parts.find((part) => part.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : "";
}

function htmlPage(message, payload, targetOrigin) {
  const safePayload = JSON.stringify(payload).replace(/</g, "\\u003c");
  return `<!doctype html>
<html lang="id">
  <head><meta charset="utf-8"><title>Login CMS</title></head>
  <body>
    <p>${message}</p>
    <script>
      (function () {
        var payload = ${safePayload};
        var target = ${JSON.stringify(targetOrigin)};
        function send() {
          if (!window.opener) return;
          window.opener.postMessage("authorizing:github", target);
          window.opener.postMessage("authorization:github:" + payload.status + ":" + JSON.stringify(payload.content), target);
        }
        send();
        window.setTimeout(function () { window.close(); }, 400);
      })();
    </script>
  </body>
</html>`;
}

export default async function handler(req, res) {
  const origin = siteOrigin(req);
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  const clientSecret = process.env.GITHUB_OAUTH_CLIENT_SECRET;
  const url = new URL(req.url, origin);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const expected = readCookie(req, COOKIE);

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Set-Cookie", `${COOKIE}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`);

  if (!clientId || !clientSecret) {
    res.statusCode = 503;
    res.end(htmlPage("Login CMS belum dikonfigurasi.", { status: "error", content: { message: "OAuth belum dikonfigurasi" } }, origin));
    return;
  }

  if (!code || !state || !expected || state !== expected) {
    res.statusCode = 400;
    res.end(htmlPage("Login gagal. Tutup jendela ini dan coba lagi.", { status: "error", content: { message: "State tidak valid" } }, origin));
    return;
  }

  try {
    const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: `${origin}/api/callback`,
      }),
    });
    const data = await tokenResponse.json();
    if (!data.access_token) {
      res.statusCode = 401;
      res.end(htmlPage("GitHub menolak login.", { status: "error", content: { message: data.error || "Token tidak diterima" } }, origin));
      return;
    }

    res.statusCode = 200;
    res.end(
      htmlPage("Login berhasil. Jendela ini akan tertutup.", {
        status: "success",
        content: { token: data.access_token, provider: "github" },
      }, origin),
    );
  } catch {
    res.statusCode = 500;
    res.end(htmlPage("Login gagal karena gangguan jaringan.", { status: "error", content: { message: "Gagal menukar kode OAuth" } }, origin));
  }
}
