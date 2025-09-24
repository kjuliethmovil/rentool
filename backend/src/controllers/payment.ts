import { Request, Response } from "express";
import { Payment, PaymentI } from "../models/payment";

export class PaymentController {
  // Get all payments
  public async getAllPayments(req: Request, res: Response) {
    try {
      const payments: PaymentI[] = await Payment.findAll();
      res.status(200).json({ payments });
    } catch (error) {
      res.status(500).json({ error: "Error fetching payments" });
    }
  }

  // Get payment by ID
  public async getPaymentById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const payment = await Payment.findByPk(id);
      if (payment) res.status(200).json(payment);
      else res.status(404).json({ error: "Payment not found" });
    } catch (error) {
      res.status(500).json({ error: "Error fetching payment" });
    }
  }

  // Create payment
  public async createPayment(req: Request, res: Response) {
    try {
      const newPayment = await Payment.create(req.body);
      res.status(201).json(newPayment);
    } catch (error) {
      res.status(500).json({ error: "Error creating payment" });
    }
  }

  // Update payment
  public async updatePayment(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const [updated] = await Payment.update(req.body, { where: { id } });
      if (updated) {
        const updatedPayment = await Payment.findByPk(id);
        res.status(200).json(updatedPayment);
      } else {
        res.status(404).json({ error: "Payment not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating payment" });
    }
  }

  // Delete payment
  public async deletePayment(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deleted = await Payment.destroy({ where: { id } });
      if (deleted) res.status(200).json({ message: "Payment deleted" });
      else res.status(404).json({ error: "Payment not found" });
    } catch (error) {
      res.status(500).json({ error: "Error deleting payment" });
    }
  }
}
