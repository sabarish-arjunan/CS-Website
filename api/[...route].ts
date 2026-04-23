import serverless from "serverless-http";
import { createServer } from "../server";
import * as express from "express";
import path from "path";
import fs from "fs";

const app = createServer();

// __dirname = api/ folder, so go up one level to reach dist/spa
const distPath = path.join(__dirname, "../dist/spa");

if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
}

app.get("*", (req, res) => {
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({ error: "Not found" });
  }

  const indexPath = path.join(distPath, "index.html");

  if (fs.existsSync(indexPath)) {
    return res.sendFile(indexPath, (err) => {
      if (err) res.status(500).json({ error: "Failed to serve app" });
    });
  }

  res.status(404).json({ error: "index.html not found" });
});

export default serverless(app);
