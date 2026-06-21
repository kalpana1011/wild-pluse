"use client";

import Image from "next/image";
import { Animal } from "../models/Animal";
import { getAnimalBackgroundColor, getHoursSinceLastFed } from "../utils";
import { useState } from "react";

interface Props {
  animal: Animal;
  feedAnimal: (id: number) => void;
}

export default function AnimalDetail({ animal, feedAnimal }: Props) {
  const canBeFed = getHoursSinceLastFed(animal?.lastFed || "") > 3;
  const [imgSrc, setImgSrc] = useState(animal.imageUrl);

  return (
    <div className="mt-24 max-w-5xl mx-auto my-10 bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
      <div className="relative h-[500px] w-full">
        <Image
          src={imgSrc}
          alt={animal.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
          onError={() => setImgSrc("/pikachu.webp")}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-8 flex justify-between items-end">
          <div className="text-white">
            <h1 className="text-5xl font-black tracking-tight mb-1">
              {animal.name}
            </h1>
            <p className="text-xl font-medium text-gray-300 italic">
              {animal.latinName}
            </p>
          </div>

          <div className="flex flex-col items-end gap-3">
            {canBeFed ? (
              <button
                onClick={() => feedAnimal(animal.id)}
                className="hover:cursor-pointer bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full font-bold text-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg"
              >
                Feed {animal.name}
              </button>
            ) : (
              <div className="hover:cursor-pointer bg-emerald-600 backdrop-blur-md border border-white/30 px-6 py-2 rounded-full text-white font-semibold">
                Recently Fed
              </div>
            )}
            <p className="text-lg text-emerald-400">
              Last fed:{" "}
              {animal.lastFed
                ? new Date(animal.lastFed).toLocaleString()
                : "Never"}
            </p>
          </div>
        </div>
      </div>

      <div className={`p-10 ${getAnimalBackgroundColor(animal)}`}>
        <h3 className="text-black uppercase tracking-widest text-lg font-bold mb-4">
          About this animal
        </h3>
        <p className="text-gray-700 text-lg font-bold leading-relaxed  italic">
          {animal.longDescription}
        </p>
      </div>
    </div>
  );
}
