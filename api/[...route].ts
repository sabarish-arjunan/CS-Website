import serverless from "serverless-http";
import { createServer } from "../server";
import * as express from "express";
import path from "path";
import fs from "fs";

const app = createServer();

// Serve static files from dist/spa
// In Vercel, the working directory is the project root
const distPath = path.join(process.cwd(), "dist/spa");

if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
}

// Handle React Router - serve index.html for all non-API routes
app.get("*", (req, res) => {
  const indexPath = path.join(distPath, "index.html");

  // Don't serve index.html for API routes
  if (!req.path.startsWith("/api/")) {
    if (fs.existsSync(indexPath)) {
      res.sendFile(indexPath, (err) => {
        if (err) {
          res.status(404).json({ error: "Not found" });
        }
      });
      return;
    }
  }

  res.status(404).json({ error: "Not found" });
});

export default serverless(app);
