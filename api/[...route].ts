import serverless from "serverless-http";
import { createServer } from "../dist/server/production.mjs";
import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = createServer();

const distPath = path.join(__dirname, "../dist/spa");

if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
}

app.get("*", (req, res) => {
  if (req.path.startsWith("/api/") || req.path.startsWith("/health")) {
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
