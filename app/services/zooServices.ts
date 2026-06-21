import { get } from "./serviceBase";
import { Animal } from "../models/Animal";

export const LS_KEY = "animals";
const BASE_URL = "https://animals.azurewebsites.net/api";

export const getZooAnimals = async () => {
  const animalData = await get<Animal[]>(`${BASE_URL}/animals`);
  localStorage.setItem(LS_KEY, JSON.stringify(animalData));
  return animalData;
};
export const getZooAnimalById = async (id: string) => {
  const animals = JSON.parse(localStorage.getItem(LS_KEY) || "[]");
  const animalFromLS = animals.find(
    (animal: Animal) => animal.id === parseInt(id),
  );
  if (animalFromLS) {
    return animalFromLS;
  }
  return await get<Animal>(`${BASE_URL}/animals/${id}`);
};

export const updateAnimalInStorage = (updatedAnimal: Animal) => {
  const animals = JSON.parse(localStorage.getItem(LS_KEY) || "[]");
  const newAnimals = animals.map((animalInLS: Animal) =>
    animalInLS.id === updatedAnimal.id ? updatedAnimal : animalInLS,
  );
  localStorage.setItem(LS_KEY, JSON.stringify(newAnimals));
};
