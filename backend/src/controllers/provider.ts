import { Request, Response } from "express";
import { Provider, ProviderI } from "../models/provider";

export class ProviderController {
  // Get all providers
  public async getAllProviders(req: Request, res: Response) {
    try {
      const providers: ProviderI[] = await Provider.findAll();
      res.status(200).json({ providers });
    } catch (error) {
      res.status(500).json({ error: "Error fetching providers" });
    }
  }

  // Get provider by ID
  public async getProviderById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const provider = await Provider.findByPk(id);
      if (provider) res.status(200).json(provider);
      else res.status(404).json({ error: "Provider not found" });
    } catch (error) {
      res.status(500).json({ error: "Error fetching provider" });
    }
  }

  // Create provider
  public async createProvider(req: Request, res: Response) {
    try {
      const newProvider = await Provider.create(req.body);
      res.status(201).json(newProvider);
    } catch (error) {
      res.status(500).json({ error: "Error creating provider" });
    }
  }

  // Update provider
  public async updateProvider(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const [updated] = await Provider.update(req.body, { where: { id } });
      if (updated) {
        const updatedProvider = await Provider.findByPk(id);
        res.status(200).json(updatedProvider);
      } else {
        res.status(404).json({ error: "Provider not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating provider" });
    }
  }

  // Delete provider
  public async deleteProvider(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deleted = await Provider.destroy({ where: { id } });
      if (deleted) res.status(200).json({ message: "Provider deleted" });
      else res.status(404).json({ error: "Provider not found" });
    } catch (error) {
      res.status(500).json({ error: "Error deleting provider" });
    }
  }
}
