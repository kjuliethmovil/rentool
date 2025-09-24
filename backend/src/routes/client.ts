import { Application } from "express";
import { ClientController } from "../controllers/client";

export class ClientRoutes {
  public clientController: ClientController = new ClientController();

  public routes(app: Application): void {
    app.route("/clients").get(this.clientController.getAllClients);
    app.route("/clients/:id").get(this.clientController.getClientById);
    app.route("/clients").post(this.clientController.createClient);
    app.route("/clients/:id").put(this.clientController.updateClient);
    app.route("/clients/:id").delete(this.clientController.deleteClient);
  }
}
