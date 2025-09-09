import { VehicleRepository } from "../repositories/VehicleRepository";
import { Vehicle } from "../models/vehicle";

export class VehicleService {
  constructor(private repo: VehicleRepository) {} // depende da interface (D in SOLID)

  async list(): Promise<Vehicle[]> {
    return this.repo.findAll();
  }

  async get(id: string): Promise<Vehicle> {
    const v = await this.repo.findById(id);
    if (!v) throw new Error("Vehicle not found");
    return v;
  }

  async create(data: { plate: string; model: string; owner?: string }): Promise<Vehicle> {
    if (!data.plate || !data.model) throw new Error("plate and model are required");
    return this.repo.create(data);
  }

  async update(id: string, updates: Partial<{ plate: string; model: string; owner?: string }>) {
    const updated = await this.repo.update(id, updates);
    if (!updated) throw new Error("Vehicle not found");
    return updated;
  }

  async remove(id: string) {
    const ok = await this.repo.delete(id);
    if (!ok) throw new Error("Vehicle not found");
  }
}
