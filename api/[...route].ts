import serverless from "serverless-http";
import { createServer } from "../server/index";
import * as express from "express";
import path from "path";
import fs from "fs";

const app = createServer();

// Debug: log all path attempts
const cwd = process.cwd();
const dirName = __dirname;
const distPathFromCwd = path.join(cwd, "dist/spa");
const distPathFromDir = path.join(dirName, "../dist/spa");

console.log("=== DEBUG INFO ===");
console.log("process.cwd():", cwd);
console.log("__dirname:", dirName);
console.log("distPath (cwd):", distPathFromCwd, "| exists:", fs.existsSync(distPathFromCwd));
console.log("distPath (dir):", distPathFromDir, "| exists:", fs.existsSync(distPathFromDir));

// List what's actually in the function bundle
try {
  console.log("Files in __dirname:", fs.readdirSync(dirName));
  console.log("Files in cwd:", fs.readdirSync(cwd));
} catch (e) {
  console.log("Error reading dirs:", e);
}

const distPath = fs.existsSync(distPathFromDir) ? distPathFromDir : distPathFromCwd;
console.log("Using distPath:", distPath, "| exists:", fs.existsSync(distPath));

if (fs.existsSync(distPath)) {
  console.log("dist/spa contents:", fs.readdirSync(distPath));
  app.use(express.static(distPath));
}

app.get("*", (req, res) => {
  console.log("Request path:", req.path);

  if (req.path.startsWith("/api/")) {
    return res.status(404).json({ error: "Not found" });
  }

  const indexPath = path.join(distPath, "index.html");
  console.log("index.html path:", indexPath, "| exists:", fs.existsSync(indexPath));

  if (fs.existsSync(indexPath)) {
    return res.sendFile(indexPath, (err) => {
      if (err) {
        console.log("sendFile error:", err);
        res.status(500).json({ error: "Failed to serve app" });
      }
    });
  }

  res.status(404).json({ error: "index.html not found" });
});

export default serverless(app);
