export default function handler(_req, res) {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.status(410).send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <title>410 Gone — StudyAbroadFinder.com</title>
  </head>
  <body style="font-family:system-ui,-apple-system,sans-serif;max-width:640px;margin:4rem auto;padding:0 1.25rem;color:#0f172a;">
    <h1>410 Gone</h1>
    <p>This legacy URL from a prior site configuration has been permanently removed.</p>
    <p><a href="https://www.studyabroadfinder.com/" style="color:#1d4ed8;">Go to StudyAbroadFinder.com →</a></p>
  </body>
</html>`);
}
