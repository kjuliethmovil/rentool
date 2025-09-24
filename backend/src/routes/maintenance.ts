import { Application } from "express";
import { MaintenanceController } from "../controllers/maintenance";

export class MaintenanceRoutes {
  public maintenanceController: MaintenanceController = new MaintenanceController();

  public routes(app: Application): void {
    app.route("/maintenances").get(this.maintenanceController.getAllMaintenances);
    app.route("/maintenances/:id").get(this.maintenanceController.getMaintenanceById);
    app.route("/maintenances").post(this.maintenanceController.createMaintenance);
    app.route("/maintenances/:id").put(this.maintenanceController.updateMaintenance);
    app.route("/maintenances/:id").delete(this.maintenanceController.deleteMaintenance);
  }
}
