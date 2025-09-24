// src/models/contract.ts
// Autor: Karyn
// Fecha: 23/09/2025


import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";

/**
 * Interfaz de Contrato
 */
export interface ContractI {
  id?: number;
  startDate: Date;
  endDate: Date;
  clientId: number;
}

/**
 * Modelo de Contrato
 * Un contrato pertenece a un cliente y puede tener detalles, pagos, garantía, entrega y devolución.
 */
export class Contract extends Model {
  public id!: number;
  public startDate!: Date;
  public endDate!: Date;
  public clientId!: number;
}

Contract.init(
  {
    startDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Contract",
    tableName: "contracts",
    timestamps: false,
  }
);
