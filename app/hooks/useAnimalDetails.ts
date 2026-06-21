import { useEffect, useState } from "react";
import { Animal } from "@/app/models/Animal";
import { useParams } from "next/navigation";
import {
  getZooAnimalById,
  updateAnimalInStorage,
} from "../services/zooServices";
import useZooAnimals from "./useZooAnimals";

export default function useAnimalDetails() {
  const { animals } = useZooAnimals();
  const [animal, setAnimal] = useState<Animal>();
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    const getAnimalById = async () => {
      if (id) {
        try {
          getZooAnimalById(id as string).then((data) => {
            setAnimal(data);
            setLoading(false);
          });
        } catch (error) {
          console.error("Fetch error:", error);
          setLoading(false);
        }
      }
    };

    if (!animal) {
      getAnimalById();
    }
  }, [id, animal]);

  const feedAnimal = (id: number) => {
    animals.map((animal) => {
      if (animal.id === id) {
        const newAnimal = {
          ...animal,
          isFed: true,
          lastFed: new Date().toISOString(),
        };
        updateAnimalInStorage(newAnimal);
        setAnimal(newAnimal);
      }
    });
  };

  return {
    animal,
    feedAnimal,
    loading,
  };
}
