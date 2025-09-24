import { Request, Response } from "express";
import { Maintenance, MaintenanceI } from "../models/maintenance";

export class MaintenanceController {
  // Get all maintenances
  public async getAllMaintenances(req: Request, res: Response) {
    try {
      const maintenances: MaintenanceI[] = await Maintenance.findAll();
      res.status(200).json({ maintenances });
    } catch (error) {
      res.status(500).json({ error: "Error fetching maintenances" });
    }
  }

  // Get maintenance by ID
  public async getMaintenanceById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const maintenance = await Maintenance.findByPk(id);
      if (maintenance) res.status(200).json(maintenance);
      else res.status(404).json({ error: "Maintenance not found" });
    } catch (error) {
      res.status(500).json({ error: "Error fetching maintenance" });
    }
  }

  // Create maintenance
  public async createMaintenance(req: Request, res: Response) {
    try {
      const newMaintenance = await Maintenance.create(req.body);
      res.status(201).json(newMaintenance);
    } catch (error) {
      res.status(500).json({ error: "Error creating maintenance" });
    }
  }

  // Update maintenance
  public async updateMaintenance(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const [updated] = await Maintenance.update(req.body, { where: { id } });
      if (updated) {
        const updatedMaintenance = await Maintenance.findByPk(id);
        res.status(200).json(updatedMaintenance);
      } else {
        res.status(404).json({ error: "Maintenance not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating maintenance" });
    }
  }

  // Delete maintenance
  public async deleteMaintenance(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deleted = await Maintenance.destroy({ where: { id } });
      if (deleted) res.status(200).json({ message: "Maintenance deleted" });
      else res.status(404).json({ error: "Maintenance not found" });
    } catch (error) {
      res.status(500).json({ error: "Error deleting maintenance" });
    }
  }
}
