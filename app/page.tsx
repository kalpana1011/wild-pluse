"use client";

import Image from "next/image";
import useZooAnimals from "./hooks/useZooAnimals";
import AnimalTile from "./components/AnimalTile";

export default function ZooHome() {
  const { animals, loading } = useZooAnimals();

  const categories = [
    { title: "House Pets", icon: "🏠", ids: [1, 2, 3, 4, 11, 13] },
    { title: "Wild & Exotic", icon: "🌿", ids: [5, 6, 7, 8, 9] },
    { title: "Creepy Crawlies", icon: "🕷️", ids: [10, 12, 14, 15] },
  ];

  function scrollToCategory(id: string) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center font-bold text-[#079597]">
        Entering the Wilderness...
      </div>
    );

  return (
    <div className="bg-white min-h-screen w-full">
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=2059&auto=format&fit=crop"
          alt="Majestic Lion Hero"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 text-center px-4">
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 drop-shadow-2xl">
            THE DIGITAL <span className="text-[#bcedcd]">ZOO</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto mb-8 font-light italic">
            Majsan, Bojan, and 13 other friends are waiting for their daily
            meal. Will you help us keep them happy?
          </p>
          <a
            href="#explore"
            className="bg-gradient-to-r from-emerald-400 via-teal-600 to-emerald-900 bg-[length:200%_auto] animate-gradient-x font-bold not-italic text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-[#057a7c] transition-all shadow-xl hover:scale-105 active:scale-95"
          >
            Start Exploring
          </a>
        </div>
      </section>

      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-block mb-4 opacity-20">
            <svg
              width="45"
              height="36"
              viewBox="0 0 45 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13.5 0C6.075 0 0 6.075 0 13.5C0 20.925 6.075 27 13.5 27H18V36L31.5 22.5V13.5C31.5 6.075 25.425 0 18 0H13.5Z"
                fill="#079597"
              />
            </svg>
          </div>

          <h2 className="text-3xl md:text-5xl font-serif italic leading-tight text-slate-800 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {"Until one has loved an animal, a part of one's soul remains"}
            <span className="pl-2 relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 bg-[length:200%_auto] animate-gradient-x font-bold not-italic">
              unawakened.
            </span>
          </h2>

          <div className="mt-8 flex justify-center items-center gap-4">
            <div className="h-px w-12 bg-slate-300" />
            <span className="text-slate-400 font-bold uppercase tracking-widest text-sm">
              Anatole France
            </span>
            <div className="h-px w-12 bg-slate-300" />
          </div>
        </div>
      </section>

      <section id="explore" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
          <h2 className="text-4xl font-bold text-gray-800">
            Meet our Residents
          </h2>
          <div className="flex gap-2">
            {categories.map((category) => {
              const sectionId = category.title
                .toLowerCase()
                .replace(/\s+/g, "-");
              return (
                <button
                  key={category.title}
                  onClick={() => scrollToCategory(sectionId)} // Trigger scroll on click
                  className="hover:cursor-pointer bg-gray-100 hover:bg-[#bcedcd] px-8 py-4 rounded-full text-sm text-black font-bold transition-colors"
                >
                  {category.icon} {category.title}
                </button>
              );
            })}
          </div>
        </div>

        {categories.map((category) => (
          <div
            key={category.title}
            className="mb-20 scroll-mt-24"
            id={category.title.toLowerCase().replace(/\s+/g, "-")}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="text-3xl">{category.icon}</span>
              <h3 className="text-2xl font-black text-[#079597] uppercase tracking-tighter">
                {category.title}
              </h3>
              <div className="h-[2px] flex-1 bg-gray-100" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {animals
                .filter((a) => category.ids.includes(a.id))
                .map((animal) => (
                  <AnimalTile key={animal.id} animal={animal} />
                ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
