import { Application } from "express";
import { ReturnsController } from "../controllers/returns";

export class ReturnsRoutes {
  public returnsController: ReturnsController = new ReturnsController();

  public routes(app: Application): void {
    app.route("/returns").get(this.returnsController.getAllReturns);
    app.route("/returns/:id").get(this.returnsController.getReturnById);
    app.route("/returns").post(this.returnsController.createReturn);
    app.route("/returns/:id").put(this.returnsController.updateReturn);
    app.route("/returns/:id").delete(this.returnsController.deleteReturn);
  }
}
