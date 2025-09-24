// src/models/category.ts
// Autor: Karyn
// Fecha: 23/09/2025

import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";

/**
 * Interfaz de Categoría
 */
export interface CategoryI {
  id?: number;
  name: string;
  description: string;
}

/**
 * Modelo de Categoría
 * Una categoría puede tener varios equipos asociados.
 */
export class Category extends Model {
  public id!: number;
  public name!: string;
  public description!: string;
}

Category.init(
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Category",
    tableName: "categories",
    timestamps: false,
  }
);
