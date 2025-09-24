import { Application } from "express";
import { PaymentController } from "../controllers/payment";

export class PaymentRoutes {
  public paymentController: PaymentController = new PaymentController();

  public routes(app: Application): void {
    app.route("/payments").get(this.paymentController.getAllPayments);
    app.route("/payments/:id").get(this.paymentController.getPaymentById);
    app.route("/payments").post(this.paymentController.createPayment);
    app.route("/payments/:id").put(this.paymentController.updatePayment);
    app.route("/payments/:id").delete(this.paymentController.deletePayment);
  }
}
