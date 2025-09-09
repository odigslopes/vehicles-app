import { Router, Request, Response, NextFunction } from "express";
import { VehicleService } from "../services/VehicleService";

export function createVehicleRouter(service: VehicleService) {
  const router = Router();

  router.get("/", async (req, res, next: NextFunction) => {
    try { res.json(await service.list()); } catch (e) { next(e); }
  });

  router.get("/:id", async (req, res, next) => {
    try { res.json(await service.get(req.params.id)); } catch (e) { next(e); }
  });

  router.post("/", async (req, res, next) => {
    try { const created = await service.create(req.body); res.status(201).json(created); } catch (e) { next(e); }
  });

  router.put("/:id", async (req, res, next) => {
    try { res.json(await service.update(req.params.id, req.body)); } catch (e) { next(e); }
  });

  router.delete("/:id", async (req, res, next) => {
    try { await service.remove(req.params.id); res.status(204).send(); } catch (e) { next(e); }
  });

  return router;
}
