import { Vehicle } from "../models/vehicle";

export interface VehicleRepository {
  findAll(): Promise<Vehicle[]>;
  findById(id: string): Promise<Vehicle | null>;
  create(payload: Omit<Vehicle, "id" | "createdAt">): Promise<Vehicle>;
  update(id: string, updates: Partial<Omit<Vehicle, "id" | "createdAt">>): Promise<Vehicle | null>;
  delete(id: string): Promise<boolean>;
}
