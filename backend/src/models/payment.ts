// src/models/payment.ts
// Autor: Karyn
// Fecha: 23/09/2025


import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";

/**
 * Interfaz de Pago
 */
export interface PaymentI {
  id?: number;
  contractId: number;
  amount: number;
  date: Date;
  method: "CASH" | "CARD" | "TRANSFER";
}

/**
 * Modelo de Pago
 * Un contrato puede tener múltiples pagos.
 */
export class Payment extends Model {
  public id!: number;
  public contractId!: number;
  public amount!: number;
  public date!: Date;
  public method!: "CASH" | "CARD" | "TRANSFER";
}

Payment.init(
  {
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    method: {
      type: DataTypes.ENUM("CASH", "CARD", "TRANSFER"),
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Payment",
    tableName: "payments",
    timestamps: false,
  }
);

