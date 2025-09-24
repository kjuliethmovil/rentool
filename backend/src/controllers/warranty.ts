import { Request, Response } from "express";
import { Warranty, WarrantyI } from "../models/warranty";

export class WarrantyController {
  // Get all warranties
  public async getAllWarranties(req: Request, res: Response) {
    try {
      const warranties: WarrantyI[] = await Warranty.findAll();
      res.status(200).json({ warranties });
    } catch (error) {
      res.status(500).json({ error: "Error fetching warranties" });
    }
  }

  // Get warranty by ID
  public async getWarrantyById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const warranty = await Warranty.findByPk(id);
      if (warranty) res.status(200).json(warranty);
      else res.status(404).json({ error: "Warranty not found" });
    } catch (error) {
      res.status(500).json({ error: "Error fetching warranty" });
    }
  }

  // Create warranty
  public async createWarranty(req: Request, res: Response) {
    try {
      const newWarranty = await Warranty.create(req.body);
      res.status(201).json(newWarranty);
    } catch (error) {
      res.status(500).json({ error: "Error creating warranty" });
    }
  }

  // Update warranty
  public async updateWarranty(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const [updated] = await Warranty.update(req.body, { where: { id } });
      if (updated) {
        const updatedWarranty = await Warranty.findByPk(id);
        res.status(200).json(updatedWarranty);
      } else {
        res.status(404).json({ error: "Warranty not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating warranty" });
    }
  }

  // Delete warranty
  public async deleteWarranty(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deleted = await Warranty.destroy({ where: { id } });
      if (deleted) res.status(200).json({ message: "Warranty deleted" });
      else res.status(404).json({ error: "Warranty not found" });
    } catch (error) {
      res.status(500).json({ error: "Error deleting warranty" });
    }
  }
}
