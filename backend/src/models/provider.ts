// src/models/provider.ts
// Autor: Karyn
// Fecha: 23/09/2025


import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";

/**
 * Interfaz de Proveedor
 */
export interface ProviderI {
  id?: number;
  name: string;
  contact: string;
  phone: string;
  email: string;
}

/**
 * Modelo de Proveedor
 * Un proveedor puede tener múltiples equipos.
 */
export class Provider extends Model {
  public id!: number;
  public name!: string;
  public contact!: string;
  public phone!: string;
  public email!: string;
}

Provider.init(
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    contact: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Provider",
    tableName: "providers",
    timestamps: false,
  }
);

