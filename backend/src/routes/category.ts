import { Application } from "express";
import { CategoryController } from "../controllers/category";

export class CategoryRoutes {
  public categoryController: CategoryController = new CategoryController();

  public routes(app: Application): void {
    app.route("/categories").get(this.categoryController.getAllCategories);
    app.route("/categories/:id").get(this.categoryController.getCategoryById);
    app.route("/categories").post(this.categoryController.createCategory);
    app.route("/categories/:id").put(this.categoryController.updateCategory);
    app.route("/categories/:id").delete(this.categoryController.deleteCategory);
  }
}
