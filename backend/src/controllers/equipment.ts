import { Request, Response } from "express";
import { Equipment, EquipmentI } from "../models/equipment";


export class EquipmentController {
  // Get all equipments
  public async getAllEquipments(req: Request, res: Response) {
    try {
      const equipments: EquipmentI[] = await Equipment.findAll();
      res.status(200).json({ equipments });
    } catch (error) {
      res.status(500).json({ error: "Error fetching equipments" });
    }
  }

  // Get equipment by ID
  public async getEquipmentById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const equipment = await Equipment.findByPk(id);
      if (equipment) res.status(200).json(equipment);
      else res.status(404).json({ error: "Equipment not found" });
    } catch (error) {
      res.status(500).json({ error: "Error fetching equipment" });
    }
  }

  // Create equipment
  public async createEquipment(req: Request, res: Response) {
    try {
      const newEquipment = await Equipment.create(req.body);
      res.status(201).json(newEquipment);
    } catch (error) {
      res.status(500).json({ error: "Error creating equipment" });
    }
  }

  // Update equipment
  public async updateEquipment(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const [updated] = await Equipment.update(req.body, { where: { id } });
      if (updated) {
        const updatedEquipment = await Equipment.findByPk(id);
        res.status(200).json(updatedEquipment);
      } else {
        res.status(404).json({ error: "Equipment not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating equipment" });
    }
  }

  // Delete equipment
  public async deleteEquipment(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deleted = await Equipment.destroy({ where: { id } });
      if (deleted) res.status(200).json({ message: "Equipment deleted" });
      else res.status(404).json({ error: "Equipment not found" });
    } catch (error) {
      res.status(500).json({ error: "Error deleting equipment" });
    }
  }
}
