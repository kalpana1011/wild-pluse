"use client";
import useZooAnimals from "../hooks/useZooAnimals";
import AnimalCard from "../components/AnimalCard";
import { useMemo, useState } from "react";
import { useDebounce } from "../hooks/useDebounce";

export default function ZooAnimals() {
  const { animals, loading } = useZooAnimals();
  const [searchTerm, setSearchTerm] = useState("");

  const debouncedSearch = useDebounce(searchTerm, 300);

  const filteredAnimals = useMemo(() => {
    return animals.filter((animal) =>
      animal.name.toLowerCase().includes(debouncedSearch.toLowerCase()),
    );
  }, [debouncedSearch, animals]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#079597] border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12 w-full mt-20">
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-extrabold text-[#27923f] mb-4">
          The Digital Zoo
        </h1>
        <p className="text-gray-600">
          Explore our wonderful creatures and keep them well-fed.
        </p>

        <div className="mt-8 max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search for an animal..."
            className="text-black w-full rounded-full border border-gray-300 px-6 py-3 shadow-sm focus:border-[#079597] focus:outline-none focus:ring-2 focus:ring-[#079597]/20 transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>
      <section className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAnimals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      </section>
    </div>
  );
}
