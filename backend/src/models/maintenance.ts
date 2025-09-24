// src/models/maintenance.ts
// Autor: Karyn
// Fecha: 23/09/2025


import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";

/**
 * Interfaz de Mantenimiento
 */
export interface MaintenanceI {
  id?: number;
  equipmentId: number;
  description: string;
  date: Date;
}

/**
 * Modelo de Mantenimiento
 * Un equipo puede tener múltiples mantenimientos.
 */
export class Maintenance extends Model {
  public id!: number;
  public equipmentId!: number;
  public description!: string;
  public date!: Date;
}

Maintenance.init(
  {
    description: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Maintenance",
    tableName: "maintenances",
    timestamps: false,
  }
);

