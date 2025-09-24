

import { Request, Response } from "express";
import { Client, ClientI } from "../models/client";

export class ClientController {
  // Get all ACTIVE clients
  public async getAllClients(req: Request, res: Response) {
    try {
      const clients: ClientI[] = await Client.findAll({
        where: { status: "ACTIVE" },
      });
      res.status(200).json({ clients });
    } catch (error) {
      res.status(500).json({ error: "Error fetching clients" });
    }
  }

  // Get client by ID
  public async getClientById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const client = await Client.findOne({
        where: { id, status: "ACTIVE" },
      });
      if (client) res.status(200).json(client);
      else res.status(404).json({ error: "Client not found or inactive" });
    } catch (error) {
      res.status(500).json({ error: "Error fetching client" });
    }
  }

  // Create client
  public async createClient(req: Request, res: Response) {
    try {
      const newClient = await Client.create(req.body);
      res.status(201).json(newClient);
    } catch (error) {
      res.status(500).json({ error: "Error creating client" });
    }
  }

  // Update client
  public async updateClient(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const [updated] = await Client.update(req.body, { where: { id } });
      if (updated) {
        const updatedClient = await Client.findByPk(id);
        res.status(200).json(updatedClient);
      } else {
        res.status(404).json({ error: "Client not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating client" });
    }
  }

  // Soft delete (status → INACTIVE)
  public async deleteClient(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const [deleted] = await Client.update(
        { status: "INACTIVE" },
        { where: { id } }
      );
      if (deleted) res.status(200).json({ message: "Client deleted" });
      else res.status(404).json({ error: "Client not found" });
    } catch (error) {
      res.status(500).json({ error: "Error deleting client" });
    }
  }
}
