import { Vehicle } from "../models/vehicle";
import { VehicleRepository } from "./VehicleRepository";
import { v4 as uuidv4 } from "uuid";

export class InMemoryVehicleRepository implements VehicleRepository {
  private items: Vehicle[] = [];

  async findAll(): Promise<Vehicle[]> {
    return [...this.items];
  }

  async findById(id: string): Promise<Vehicle | null> {
    return this.items.find(v => v.id === id) ?? null;
  }

  async create(payload: Omit<Vehicle, "id" | "createdAt">): Promise<Vehicle> {
    const vehicle: Vehicle = { id: uuidv4(), createdAt: new Date().toISOString(), ...payload };
    this.items.push(vehicle);
    return vehicle;
  }

  async update(id: string, updates: Partial<Omit<Vehicle, "id" | "createdAt">>): Promise<Vehicle | null> {
    const idx = this.items.findIndex(v => v.id === id);
    if (idx === -1) return null;
    this.items[idx] = { ...this.items[idx], ...updates };
    return this.items[idx];
  }

  async delete(id: string): Promise<boolean> {
    const idx = this.items.findIndex(v => v.id === id);
    if (idx === -1) return false;
    this.items.splice(idx, 1);
    return true;
  }
}
