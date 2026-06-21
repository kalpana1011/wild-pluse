"use client";

import useAnimalDetails from "@/app/hooks/useAnimalDetails";
import AnimalDetail from "@/app/components/AnimalDetail";

export default function AnimalDetailPage() {
  const { animal, loading, feedAnimal } = useAnimalDetails();

  if (loading) {
    return <p>Loading animal data...</p>;
  }

  return (
    <>
      {animal ? (
        <AnimalDetail animal={animal} feedAnimal={feedAnimal} />
      ) : (
        <p>Animal not found</p>
      )}
    </>
  );
}
