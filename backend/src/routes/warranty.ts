import { Application } from "express";
import { WarrantyController } from "../controllers/warranty";

export class WarrantyRoutes {
  public warrantyController: WarrantyController = new WarrantyController();

  public routes(app: Application): void {
    app.route("/warranties").get(this.warrantyController.getAllWarranties);
    app.route("/warranties/:id").get(this.warrantyController.getWarrantyById);
    app.route("/warranties").post(this.warrantyController.createWarranty);
    app.route("/warranties/:id").put(this.warrantyController.updateWarranty);
    app.route("/warranties/:id").delete(this.warrantyController.deleteWarranty);
  }
}
