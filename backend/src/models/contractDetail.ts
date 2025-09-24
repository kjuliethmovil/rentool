// src/app/models/contract-detail.ts
// Autor: Karyn
// Fecha: 12/09/2025


import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";

/**
 * Interfaz de Detalle de Contrato
 */
export interface ContractDetailI {
  id?: number;
  contractId: number;
  equipmentId: number;
  quantity: number;
  price: number;
}

/**
 * Modelo de Detalle de Contrato
 * Un contrato puede tener varios detalles (equipos alquilados).
 */
export class ContractDetail extends Model {
  public id!: number;
  public contractId!: number;
  public equipmentId!: number;
  public quantity!: number;
  public price!: number;
}

ContractDetail.init(
  {
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "ContractDetail",
    tableName: "contract_details",
    timestamps: false,
  }
);
