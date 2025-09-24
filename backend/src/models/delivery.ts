// src/models/delivery.ts
// Autor: Karyn
// Fecha: 23/09/2025


import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";

/**
 * Interfaz de Entrega
 */
export interface DeliveryI {
  id?: number;
  contractId: number;
  date: Date;
  status: "PENDING" | "DELIVERED";
}

/**
 * Modelo de Entrega
 * Relación 1:1 con Contrato.
 */
export class Delivery extends Model {
  public id!: number;
  public contractId!: number;
  public date!: Date;
  public status!: "PENDING" | "DELIVERED";
}

Delivery.init(
  {
    date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("PENDING", "DELIVERED"),
      defaultValue: "PENDING",
    },
  },
  {
    sequelize,
    modelName: "Delivery",
    tableName: "deliveries",
    timestamps: false,
  }
);

