import { Application } from "express";
import { ClientRoutes } from "./client";
import { CategoryRoutes } from "./category";
import { EquipmentRoutes } from "./equipment";
import { ProviderRoutes } from "./provider";
import { ContractRoutes } from "./contract";
import { ContractDetailRoutes } from "./contractDetail";
import { WarrantyRoutes } from "./warranty";
import { MaintenanceRoutes } from "./maintenance";
import { DeliveryRoutes } from "./delivery";
import { ReturnsRoutes } from "./returns";
import { PaymentRoutes } from "./payment";

export class Routes {
  public clientRoutes: ClientRoutes = new ClientRoutes();
  public categoryRoutes: CategoryRoutes = new CategoryRoutes();
  public equipmentRoutes: EquipmentRoutes = new EquipmentRoutes();
  public providerRoutes: ProviderRoutes = new ProviderRoutes();
  public contractRoutes: ContractRoutes = new ContractRoutes();
  public contractDetailRoutes: ContractDetailRoutes = new ContractDetailRoutes();
  public warrantyRoutes: WarrantyRoutes = new WarrantyRoutes();
  public maintenanceRoutes: MaintenanceRoutes = new MaintenanceRoutes();
  public deliveryRoutes: DeliveryRoutes = new DeliveryRoutes();
  public returnsRoutes: ReturnsRoutes = new ReturnsRoutes();
  public paymentRoutes: PaymentRoutes = new PaymentRoutes();

  public routes(app: Application): void {
    this.clientRoutes.routes(app);
    this.categoryRoutes.routes(app);
    this.equipmentRoutes.routes(app);
    this.providerRoutes.routes(app);
    this.contractRoutes.routes(app);
    this.contractDetailRoutes.routes(app);
    this.warrantyRoutes.routes(app);
    this.maintenanceRoutes.routes(app);
    this.deliveryRoutes.routes(app);
    this.returnsRoutes.routes(app);
    this.paymentRoutes.routes(app);
  }
}
