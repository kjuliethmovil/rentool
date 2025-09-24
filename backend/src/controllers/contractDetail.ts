import { Request, Response } from "express";
import { ContractDetailI, ContractDetail } from "../models/contractDetail";


export class ContractDetailController {
  // Get all contract details
  public async getAllContractDetails(req: Request, res: Response) {
    try {
      const details: ContractDetailI[] = await ContractDetail.findAll();
      res.status(200).json({ details });
    } catch (error) {
      res.status(500).json({ error: "Error fetching contract details" });
    }
  }

  // Get contract detail by ID
  public async getContractDetailById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const detail = await ContractDetail.findByPk(id);
      if (detail) res.status(200).json(detail);
      else res.status(404).json({ error: "Contract detail not found" });
    } catch (error) {
      res.status(500).json({ error: "Error fetching contract detail" });
    }
  }

  // Create contract detail
  public async createContractDetail(req: Request, res: Response) {
    try {
      const newDetail = await ContractDetail.create(req.body);
      res.status(201).json(newDetail);
    } catch (error) {
      res.status(500).json({ error: "Error creating contract detail" });
    }
  }

  // Update contract detail
  public async updateContractDetail(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const [updated] = await ContractDetail.update(req.body, { where: { id } });
      if (updated) {
        const updatedDetail = await ContractDetail.findByPk(id);
        res.status(200).json(updatedDetail);
      } else {
        res.status(404).json({ error: "Contract detail not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating contract detail" });
    }
  }

  // Delete contract detail
  public async deleteContractDetail(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deleted = await ContractDetail.destroy({ where: { id } });
      if (deleted) res.status(200).json({ message: "Contract detail deleted" });
      else res.status(404).json({ error: "Contract detail not found" });
    } catch (error) {
      res.status(500).json({ error: "Error deleting contract detail" });
    }
  }
}
