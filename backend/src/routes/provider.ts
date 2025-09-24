import { Application } from "express";
import { ProviderController } from "../controllers/provider";

export class ProviderRoutes {
  public providerController: ProviderController = new ProviderController();

  public routes(app: Application): void {
    app.route("/providers").get(this.providerController.getAllProviders);
    app.route("/providers/:id").get(this.providerController.getProviderById);
    app.route("/providers").post(this.providerController.createProvider);
    app.route("/providers/:id").put(this.providerController.updateProvider);
    app.route("/providers/:id").delete(this.providerController.deleteProvider);
  }
}
