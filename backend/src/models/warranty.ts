// src/models/warranty.ts
// Autor: Karyn
// Fecha: 23/09/2025


import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";

/**
 * Interfaz de Garantía
 */
export interface WarrantyI {
  id?: number;
  description: string;
  contractId: number;
}

/**
 * Modelo de Garantía
 * Relación 1:1 con Contrato.
 */
export class Warranty extends Model {
  public id!: number;
  public description!: string;
  public contractId!: number;
}

Warranty.init(
  {
    description: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Warranty",
    tableName: "warranties",
    timestamps: false,
  }
);
