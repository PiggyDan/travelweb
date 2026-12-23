import type { VehicleClass } from "@/types/journey";
import type { VehicleModel } from "./kit";
import { createLandCruiser } from "./land-cruiser";
import { createMusso } from "./musso";
import { createPrius } from "./prius";

/** The vehicle drawn for each choice in the planner's Vehicle list. */
export const VEHICLES: Record<VehicleClass, () => VehicleModel> = { car: createPrius, suv: createMusso, "4x4": createLandCruiser };
