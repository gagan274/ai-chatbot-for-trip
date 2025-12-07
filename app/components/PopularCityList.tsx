"use client";

import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";

export function PopularCityList() {
  const cards = data.map((card, index) => (
    <Card key={card.src} card={card} index={index} layout={true} />
  ));

  return (
    <div className="w-full h-full py-20">
      <h2 className="max-w-7xl pl-4 mx-auto text-xl md:text-5xl font-bold text-neutral-800 dark:text-neutral-200 font-sans">
        Get to know your iSad.
      </h2>
      <Carousel items={cards} />
    </div>
  );
}

const DummyContent = () => {
  return (
    <>
      {[...new Array(3).fill(1)].map((_, index) => {
        return (
          <div
            key={"dummy-content" + index}
            className="bg-[#F5F5F7] p-8 md:p-14 rounded-3xl mb-4"
          >
            <p className="text-neutral-600 text-base md:text-2xl font-sans max-w-3xl mx-auto">
              <span className="font-bold text-neutral-700">
                The first rule of Apple club is that you boast about Apple club.
              </span>{" "}
              Keep a journal, quickly jot down a grocery list, and take amazing
              class notes. Want to convert those notes to text? No problem.
              Langotiya jeetu ka mara hua yaar is ready to capture every
              thought.
            </p>
            <img
              src="https://assets.aceternity.com/macbook.png"
              alt="Macbook mockup from Aceternity UI"
              height="500"
              width="500"
              className="md:w-1/2 md:h-1/2 h-full w-full mx-auto object-contain"
            />
          </div>
        );
      })}
    </>
  );
};
export default PopularCityList;
const data = [
  {
    category: "Europe",
    title: "Paris, France",
    src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=100&w=2000",
    content: <DummyContent />,
  },
  {
    category: "New York, USA",

        title: "Experience NYC – Times Square, Central Park, Broadway",

        src: "https://plus.unsplash.com/premium_photo-1661954654458-c673671d4a08?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

        content: <DummyContent />,


  },
  {
    category: "Asia",
    title: "Bali, Indonesia",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=100&w=2000",
    content: <DummyContent />,
  },
  {
    category: "North America",
    title: "New York City, USA",
    src: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=100&w=2000",
    content: <DummyContent />,
  },
  {
    category: "Asia",
    title: "Tokyo, Japan",
    src: "https://images.unsplash.com/photo-1549693578-d683be217e58?auto=format&fit=crop&q=100&w=2000",
    content: <DummyContent />,
  },
  {
    category: "Middle East",
    title: "Dubai, UAE",
    src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=100&w=2000",
    content: <DummyContent />,
  },
  {
    category: "Rome, Italy",

        title: "Walk through History – Colosseum, Vatican, Roman Forum",

        src: "https://plus.unsplash.com/premium_photo-1675975678457-d70708bf77c8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

        content: <DummyContent />,


  },
  {
     category: "India",

        title: "Harbour Views – Opera House, Bondi Beach & Wildlife",

        src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

        content: <DummyContent />,


  },
];
