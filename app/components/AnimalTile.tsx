"use client";

import Image from "next/image";
import Link from "next/link";
import { getHoursSinceLastFed } from "../utils";
import { Animal } from "../models/Animal";
import { useState } from "react";

export default function AnimalTile({ animal }: { animal: Animal }) {
  const [imgSrc, setImgSrc] = useState(animal.imageUrl);
  const isHungry = getHoursSinceLastFed(animal.lastFed) > 4;

  return (
    <Link href={`/animals/${animal.id}`} className="group block">
      <div className="relative h-80 rounded-3xl overflow-hidden shadow-lg transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl">
        <Image
          src={imgSrc}
          alt={animal.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          onError={() => {
            setImgSrc("/who-is-that-pokemon.webp");
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80" />

        <div className="absolute bottom-0 p-6 w-full text-white">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-[#bcedcd] text-xs font-bold uppercase tracking-widest mb-1">
                {animal.latinName}
              </p>
              <h4 className="text-3xl font-black">{animal.name}</h4>
            </div>
            {isHungry && (
              <span className="bg-red-500 text-white text-[15px] font-black px-3 py-2 rounded-md animate-pulse">
                HUNGRY
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
