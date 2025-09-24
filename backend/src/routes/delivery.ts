import { Application } from "express";
import { DeliveryController } from "../controllers/delivery";

export class DeliveryRoutes {
  public deliveryController: DeliveryController = new DeliveryController();

  public routes(app: Application): void {
    app.route("/deliveries").get(this.deliveryController.getAllDeliveries);
    app.route("/deliveries/:id").get(this.deliveryController.getDeliveryById);
    app.route("/deliveries").post(this.deliveryController.createDelivery);
    app.route("/deliveries/:id").put(this.deliveryController.updateDelivery);
    app.route("/deliveries/:id").delete(this.deliveryController.deleteDelivery);
  }
}
