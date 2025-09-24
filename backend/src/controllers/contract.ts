import { Request, Response } from "express";
import { Contract, ContractI } from "../models/contract";

export class ContractController {
  // Get all contracts
  public async getAllContracts(req: Request, res: Response) {
    try {
      const contracts: ContractI[] = await Contract.findAll();
      res.status(200).json({ contracts });
    } catch (error) {
      res.status(500).json({ error: "Error fetching contracts" });
    }
  }

  // Get contract by ID
  public async getContractById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const contract = await Contract.findByPk(id);
      if (contract) res.status(200).json(contract);
      else res.status(404).json({ error: "Contract not found" });
    } catch (error) {
      res.status(500).json({ error: "Error fetching contract" });
    }
  }

  // Create contract
  public async createContract(req: Request, res: Response) {
    try {
      const newContract = await Contract.create(req.body);
      res.status(201).json(newContract);
    } catch (error) {
      res.status(500).json({ error: "Error creating contract" });
    }
  }

  // Update contract
  public async updateContract(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const [updated] = await Contract.update(req.body, { where: { id } });
      if (updated) {
        const updatedContract = await Contract.findByPk(id);
        res.status(200).json(updatedContract);
      } else {
        res.status(404).json({ error: "Contract not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating contract" });
    }
  }

  // Delete contract
  public async deleteContract(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deleted = await Contract.destroy({ where: { id } });
      if (deleted) res.status(200).json({ message: "Contract deleted" });
      else res.status(404).json({ error: "Contract not found" });
    } catch (error) {
      res.status(500).json({ error: "Error deleting contract" });
    }
  }
}
