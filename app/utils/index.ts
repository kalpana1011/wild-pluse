import { Animal } from "../models/Animal";

export function getHoursSinceLastFed(lastFed: string): number {
  const lastFedDate = new Date(lastFed);
  const now = new Date();
  const hoursSinceFed =
    (now.getTime() - lastFedDate.getTime()) / (1000 * 60 * 60);
  return hoursSinceFed;
}

export const getAnimalBackgroundColor = (animal: Animal) => {
  const hoursSinceLastFeed = getHoursSinceLastFed(animal.lastFed);
  if (hoursSinceLastFeed >= 4) {
    return "bg-red-200";
  } else if (hoursSinceLastFeed >= 3 && hoursSinceLastFeed < 4) {
    return "bg-orange-400";
  } else {
    return "bg-emerald-400";
  }
};
