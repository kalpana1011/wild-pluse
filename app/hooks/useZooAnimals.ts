import { useEffect, useState } from "react";
import { Animal } from "@/app/models/Animal";
import { getZooAnimals, LS_KEY } from "../services/zooServices";

export default function useZooAnimals() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getAnimalsFromLS() {
      const animalsFromLS = await localStorage.getItem(LS_KEY);
      if (animalsFromLS) {
        setAnimals(JSON.parse(animalsFromLS));
        setLoading(false);
      } else {
        getZooAnimals().then((data) => {
          setAnimals(data);
          setLoading(false);
        });
      }
    }
    getAnimalsFromLS();
  }, []);

  return {
    animals,
    loading,
  };
}
