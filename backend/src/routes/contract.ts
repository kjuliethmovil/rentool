import { Application } from "express";
import { ContractController } from "../controllers/contract";

export class ContractRoutes {
  public contractController: ContractController = new ContractController();

  public routes(app: Application): void {
    app.route("/contracts").get(this.contractController.getAllContracts);
    app.route("/contracts/:id").get(this.contractController.getContractById);
    app.route("/contracts").post(this.contractController.createContract);
    app.route("/contracts/:id").put(this.contractController.updateContract);
    app.route("/contracts/:id").delete(this.contractController.deleteContract);
  }
}
