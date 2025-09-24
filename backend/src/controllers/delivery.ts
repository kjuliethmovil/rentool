import { Request, Response } from "express";
import { Delivery, DeliveryI } from "../models/delivery";

export class DeliveryController {
  // Get all deliveries
  public async getAllDeliveries(req: Request, res: Response) {
    try {
      const deliveries: DeliveryI[] = await Delivery.findAll();
      res.status(200).json({ deliveries });
    } catch (error) {
      res.status(500).json({ error: "Error fetching deliveries" });
    }
  }

  // Get delivery by ID
  public async getDeliveryById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const delivery = await Delivery.findByPk(id);
      if (delivery) res.status(200).json(delivery);
      else res.status(404).json({ error: "Delivery not found" });
    } catch (error) {
      res.status(500).json({ error: "Error fetching delivery" });
    }
  }

  // Create delivery
  public async createDelivery(req: Request, res: Response) {
    try {
      const newDelivery = await Delivery.create(req.body);
      res.status(201).json(newDelivery);
    } catch (error) {
      res.status(500).json({ error: "Error creating delivery" });
    }
  }

  // Update delivery
  public async updateDelivery(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const [updated] = await Delivery.update(req.body, { where: { id } });
      if (updated) {
        const updatedDelivery = await Delivery.findByPk(id);
        res.status(200).json(updatedDelivery);
      } else {
        res.status(404).json({ error: "Delivery not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating delivery" });
    }
  }

  // Delete delivery
  public async deleteDelivery(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deleted = await Delivery.destroy({ where: { id } });
      if (deleted) res.status(200).json({ message: "Delivery deleted" });
      else res.status(404).json({ error: "Delivery not found" });
    } catch (error) {
      res.status(500).json({ error: "Error deleting delivery" });
    }
  }
}
