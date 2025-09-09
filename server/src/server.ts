import { InMemoryVehicleRepository } from "./repositories/InMemoryVehicleRepository";
import { VehicleService } from "./services/VehicleService";
import { createVehicleRouter } from "./controllers/vehicleController";
import { createApp } from "./app";

const repo = new InMemoryVehicleRepository();
const service = new VehicleService(repo);
const router = createVehicleRouter(service);
const app = createApp(router);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running http://localhost:${PORT}`));
