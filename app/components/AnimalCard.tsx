import Link from "next/link";
import { getAnimalBackgroundColor, getHoursSinceLastFed } from "../utils";
import { useState } from "react";
import { Animal } from "../models/Animal";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function AnimalCard({ animal }: { animal: Animal }) {
  const [imgSrc, setImgSrc] = useState(animal.imageUrl);
  const backgroundColor = getAnimalBackgroundColor(animal);
  const isHungry = getHoursSinceLastFed(animal.lastFed) > 4;
  const router = useRouter();

  function handleMeetAnimalClick(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();
    router.push(`/animals/${animal.id}`);
  }

  return (
    <Link
      href={`/animals/${animal.id}`}
      key={animal.id}
      className={`group overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-xl border border-gray-100 flex flex-col`}
    >
      <div className="relative h-64 w-full">
        <Image
          src={imgSrc}
          alt={animal.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          onError={() => {
            setImgSrc("/who-is-that-pokemon.webp");
          }}
        />

        {isHungry && (
          <div className="absolute top-4 left-4 animate-bounce">
            <span className="bg-red-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
              ⚠️ Feed Me!
            </span>
          </div>
        )}
      </div>

      <div className={`p-6 flex flex-col flex-1 ${backgroundColor}`}>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{animal.name}</h3>
        <p className="text-gray-600 font-bold line-clamp-3 mb-4 flex-1 italic">
          {animal.shortDescription}
        </p>

        <button
          onClick={handleMeetAnimalClick}
          className="hover:cursor-pointer mt-auto inline-block w-full rounded-lg bg-[#27923f] py-3 text-center font-bold text-white transition hover:bg-[#057a7c] active:scale-95"
        >
          Meet {animal.name}
        </button>
      </div>
    </Link>
  );
}
