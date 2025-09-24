import { Request, Response } from "express";
import { Category, CategoryI } from "../models/category";

export class CategoryController {
  // Get all categories
  public async getAllCategories(req: Request, res: Response) {
    try {
      const categories: CategoryI[] = await Category.findAll();
      res.status(200).json({ categories });
    } catch (error) {
      res.status(500).json({ error: "Error fetching categories" });
    }
  }

  // Get category by ID
  public async getCategoryById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const category = await Category.findByPk(id);
      if (category) res.status(200).json(category);
      else res.status(404).json({ error: "Category not found" });
    } catch (error) {
      res.status(500).json({ error: "Error fetching category" });
    }
  }

  // Create category
  public async createCategory(req: Request, res: Response) {
    try {
      const newCategory = await Category.create(req.body);
      res.status(201).json(newCategory);
    } catch (error) {
      res.status(500).json({ error: "Error creating category" });
    }
  }

  // Update category
  public async updateCategory(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const [updated] = await Category.update(req.body, { where: { id } });
      if (updated) {
        const updatedCategory = await Category.findByPk(id);
        res.status(200).json(updatedCategory);
      } else {
        res.status(404).json({ error: "Category not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating category" });
    }
  }

  // Delete category
  public async deleteCategory(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deleted = await Category.destroy({ where: { id } });
      if (deleted) res.status(200).json({ message: "Category deleted" });
      else res.status(404).json({ error: "Category not found" });
    } catch (error) {
      res.status(500).json({ error: "Error deleting category" });
    }
  }
}
