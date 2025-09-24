import { Request, Response } from "express";
import { Returns, ReturnsI } from "../models/returns";

export class ReturnsController {
  // Get all returns
  public async getAllReturns(req: Request, res: Response) {
    try {
      const returns: ReturnsI[] = await Returns.findAll();
      res.status(200).json({ returns });
    } catch (error) {
      res.status(500).json({ error: "Error fetching returns" });
    }
  }

  // Get return by ID
  public async getReturnById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const returnItem = await Returns.findByPk(id);
      if (returnItem) res.status(200).json(returnItem);
      else res.status(404).json({ error: "Return not found" });
    } catch (error) {
      res.status(500).json({ error: "Error fetching return" });
    }
  }

  // Create return
  public async createReturn(req: Request, res: Response) {
    try {
      const newReturn = await Returns.create(req.body);
      res.status(201).json(newReturn);
    } catch (error) {
      res.status(500).json({ error: "Error creating return" });
    }
  }

  // Update return
  public async updateReturn(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const [updated] = await Returns.update(req.body, { where: { id } });
      if (updated) {
        const updatedReturn = await Returns.findByPk(id);
        res.status(200).json(updatedReturn);
      } else {
        res.status(404).json({ error: "Return not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating return" });
    }
  }

  // Delete return
  public async deleteReturn(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deleted = await Returns.destroy({ where: { id } });
      if (deleted) res.status(200).json({ message: "Return deleted" });
      else res.status(404).json({ error: "Return not found" });
    } catch (error) {
      res.status(500).json({ error: "Error deleting return" });
    }
  }
}
