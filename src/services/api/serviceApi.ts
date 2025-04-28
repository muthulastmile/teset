import { Service } from "@/types/service";
import { BaseApi } from "./baseApi";
import { services } from "@/data/services";

export class ServiceApi extends BaseApi {
  static async getServices(): Promise<Service[]> {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return services.en;
    } catch (error) {
      return this.handleError(error);
    }
  }

  static async getService(id: string): Promise<Service> {
    try {
      const service = services.en.find((s) => s.id === id);
      if (!service) {
        throw new Error("Service not found");
      }
      return service;
    } catch (error) {
      return this.handleError(error);
    }
  }
}
