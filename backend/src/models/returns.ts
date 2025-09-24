// src/models/returns.ts
// Autor: Karyn
// Fecha: 12/09/2025

import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";

/**
 * Interfaz de Devolución
 */
export interface ReturnsI {
  id?: number;
  contractId: number;
  date: Date;
  condition: string;
}

/**
 * Modelo de Devolución
 * Relación 1:1 con Contrato.
 */
export class Returns extends Model {
  public id!: number;
  public contractId!: number;
  public date!: Date;
  public condition!: string;
}

Returns.init(
  {
    date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    condition: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Return",
    tableName: "returns",
    timestamps: false,
  }
);
