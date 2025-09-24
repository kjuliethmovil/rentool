import { Application } from "express";
import { ContractDetailController } from "../controllers/contractDetail";

export class ContractDetailRoutes {
  public contractDetailController: ContractDetailController = new ContractDetailController();

  public routes(app: Application): void {
    app.route("/contract-details").get(this.contractDetailController.getAllContractDetails);
    app.route("/contract-details/:id").get(this.contractDetailController.getContractDetailById);
    app.route("/contract-details").post(this.contractDetailController.createContractDetail);
    app.route("/contract-details/:id").put(this.contractDetailController.updateContractDetail);
    app.route("/contract-details/:id").delete(this.contractDetailController.deleteContractDetail);
  }
}
