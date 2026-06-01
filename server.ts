import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Graceful JSON parsing for API requests
  app.use(express.json());

  // API Route for Lua clients and browser inspection
  app.get("/api/hello", (req, res) => {
    // Provide plain text as standard Lua clients often prefer raw text over complex parsed JSON,
    // but also support a query string parameter like format=json for custom requirements.
    if (req.query.format === "json") {
      res.json({ message: "Hello, World!", status: "ready" });
    } else {
      res.set("Content-Type", "text/plain");
      res.send("Hello, World!");
    }
  });

  // Vite integration middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static files serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Lua Server] Online and listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start the Lua Client Server:", err);
});
