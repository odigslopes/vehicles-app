import express from "express";
import cors from "cors";

export function createApp(vehicleRouter: any) {
  const app = express();
  app.use(cors({ origin: "http://localhost:3000" })); // frontend dev
  app.use(express.json());
  app.use("/vehicles", vehicleRouter);

  // error handler simples
  app.use((err: any, _req: any, res: any, _next: any) => {
    console.error(err);
    res.status(500).json({ error: err.message ?? "Internal error" });
  });

  return app;
}
