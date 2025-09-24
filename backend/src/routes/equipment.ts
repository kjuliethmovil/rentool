import { Application } from "express";
import { EquipmentController } from "../controllers/equipment";

export class EquipmentRoutes {
  public equipmentController: EquipmentController = new EquipmentController();

  public routes(app: Application): void {
    app.route("/equipments").get(this.equipmentController.getAllEquipments);
    app.route("/equipments/:id").get(this.equipmentController.getEquipmentById);
    app.route("/equipments").post(this.equipmentController.createEquipment);
    app.route("/equipments/:id").put(this.equipmentController.updateEquipment);
    app.route("/equipments/:id").delete(this.equipmentController.deleteEquipment);
  }
}
