import serverless from "serverless-http";
import { createServer } from "../server/index.js";

const app = createServer();

app.get("/{*path}", (req, res) => {
  if (req.path.startsWith("/api/") || req.path.startsWith("/health")) {
    return res.status(404).json({ error: "Not found" });
  }
  // Let Vercel handle static files, just return 200 with basic HTML
  // that points to the SPA entry
  res.status(200).send(`<!DOCTYPE html>
<html>
  <head>
    <meta http-equiv="refresh" content="0; url=/" />
  </head>
  <body>Loading...</body>
</html>`);
});

export default serverless(app);
