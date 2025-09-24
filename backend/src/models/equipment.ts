// src/models/equipment.ts
// Autor: Karyn
// Fecha: 23/09/2025

import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";

/**
 * Interfaz de Equipo
 */
export interface EquipmentI {
  id?: number;
  name: string;
  description: string;
  status: "AVAILABLE" | "RENTED" | "MAINTENANCE";
  categoryId: number;
  providerId: number;
}

/**
 * Modelo de Equipo
 * Un equipo pertenece a una categoría y a un proveedor.
 * Puede estar en mantenimiento o alquilado.
 */
export class Equipment extends Model {
  public id!: number;
  public name!: string;
  public description!: string;
  public status!: "AVAILABLE" | "RENTED" | "MAINTENANCE";
  public categoryId!: number;
  public providerId!: number;
}

Equipment.init(
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
    },
    status: {
      type: DataTypes.ENUM("AVAILABLE", "RENTED", "MAINTENANCE"),
      defaultValue: "AVAILABLE",
    },
  },
  {
    sequelize,
    modelName: "Equipment",
    tableName: "equipments",
    timestamps: false,
  }
);
