"use client";

import { useState } from "react";
import Image from "next/image";

const activitiesData = [
  {
    tag: "Activity 01 • Fieldwork Materials",
    caption: "Materials for fieldwork and data collection on a free rental basis",
    image:
      "/researcher-takes-probe-green-plant-puts-it-petri-dish.jpg",
  },
  {
    tag: "Activity 02 • Technical Services",
    caption: "Free technical services for planning, conducting, and analyzing research",
    image:
      "/researcher-takes-probe-green-plant-puts-it-petri-dish.jpg",
  },
  {
    tag: "Activity 03 • Publishing Support",
    caption: "Support for publishing research data with waived publication costs",
    image:
      "/researcher-takes-probe-green-plant-puts-it-petri-dish.jpg",
  },
  {
    tag: "Activity 04 • Capacity Building",
    caption: "Capacity building for students and professionals in biodiversity research",
    image:
      "/researcher-takes-probe-green-plant-puts-it-petri-dish.jpg",
  },
  {
    tag: "Activity 05 • Conservation Management",
    caption: "Building capacity for conservation and environmental organizational management",
    image:
      "/researcher-takes-probe-green-plant-puts-it-petri-dish.jpg",
  },
  {
    tag: "Activity 06 • Environmental Education",
    caption: "Raising awareness and educating about environmental issues and solutions",
    image:
      "/researcher-takes-probe-green-plant-puts-it-petri-dish.jpg",
  },
];

const activities = [
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"
        />
      </svg>
    ),
    title: "Fieldwork materials rental",
    description:
      "Making available materials for fieldwork and data collection on a free rental basis for selected students and professionals.",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="9" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
    title: "Technical research services",
    description:
      "Free technical services for planning, conducting, and analyzing research on biodiversity and the environment.",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
    title: "Publishing support",
    description:
      "Support for publishing research data, with opportunities to publish in indexed journals with fully waived publication costs.",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 14l9-5-9-5-9 5 9 5z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
        />
      </svg>
    ),
    title: "Capacity building programs",
    description:
      "Providing capacity building for students and professionals conducting research on biodiversity and the environment.",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21c-4.5-3.5-7-7.5-7-11.5C5 5.36 8.13 2 12 2s7 3.36 7 7.5c0 4-2.5 8-7 11.5z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21V9m0 5l-3-2.5M12 11.5l3-2.5"
        />
      </svg>
    ),
    title: "Conservation management",
    description:
      "Building capacity for conservation and environmental organizational management, raising awareness of environmental issues.",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: "Academic engagement",
    description:
      "Encouraging academic learners through guest lectures, workshops, seminars, and discussions with partnering institutions.",
  },
];

export default function Expertise() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleActivityClick = (index: number) => {
    if (index === activeIndex) return;
    
    setIsUpdating(true);
    setTimeout(() => {
      setActiveIndex(index);
      setIsUpdating(false);
    }, 180);
  };

  return (
    <section id="expertise" className="bg-[#F5F7FA] py-16 sm:py-24">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
        {/* Section Heading with Bright Green Underline */}
        <h2 className="section-underline text-[#1B1446] font-bold text-xl sm:text-[22px] tracking-[-0.015em]">
          What We Do
        </h2>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Interactive Vertical List */}
          <div className="lg:col-span-6 space-y-2.5" role="tablist">
            {activities.map((activity, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleActivityClick(index)}
                className={`activity-item w-full text-left flex items-start gap-4 p-3.5 rounded-xl transition-all duration-200 ${
                  activeIndex === index
                    ? "bg-white shadow-card border border-[#66CC00]/50"
                    : "hover:bg-white/80 border border-transparent"
                }`}
              >
                <div
                  className={`shrink-0 mt-0.5 w-9 h-9 rounded-lg flex items-center justify-center ${
                    activeIndex === index
                      ? "bg-[#D9F0C7]/70 text-[#1B1446]"
                      : "bg-white text-[#1B1446] shadow-xs"
                  }`}
                >
                  {activity.icon}
                </div>
                <div>
                  <h3 className="text-[#1B1446] font-bold text-[14.5px] leading-snug">
                    {activity.title}
                  </h3>
                  <p className="mt-1 font-body text-[#525866] text-[12.5px] leading-[1.55]">
                    {activity.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Right Column: Large Rounded Photograph */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl shadow-soft bg-white aspect-[4/3] border border-slate-200/70">
              <Image
                src={activitiesData[activeIndex].image}
                alt={activitiesData[activeIndex].caption}
                fill
                className={`fade-image object-cover object-center ${
                  isUpdating ? "updating" : ""
                }`}
              />
              {/* Subtle bottom caption badge */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-md border border-slate-100">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5BB819]">
                  {activitiesData[activeIndex].tag}
                </p>
                <p className="text-xs sm:text-[13px] font-bold text-[#1B1446] mt-0.5">
                  {activitiesData[activeIndex].caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
