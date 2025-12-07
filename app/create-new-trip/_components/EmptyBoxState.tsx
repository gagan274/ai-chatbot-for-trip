"use client"

import React from 'react'
import { Map, PlaneTakeoff, Wallet, Binoculars } from 'lucide-react'

type EmptyBoxProps = {
  onSelectOption: (text: string) => void
}

export default function EmptyBoxState({ onSelectOption }: EmptyBoxProps) {

  const suggestions = [
    { title: "Create a trip itinerary", icon: <Map className="h-5 w-5" /> },
    { title: "Plan flights & travel", icon: <PlaneTakeoff className="h-5 w-5" /> },
    { title: "Estimate your budget", icon: <Wallet className="h-5 w-5" /> },
    { title: "Explore activities", icon: <Binoculars className="h-5 w-5" /> },
  ]

  return (
    <div className="relative flex h-full items-center justify-center px-6 overflow-hidden">

      {/* Background moving gradient */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))]
        from-primary/10 via-transparent to-transparent animate-bgDrift" />

      {/* Floating blurred orbs */}
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-primary/20 blur-3xl animate-orbFloat" />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-primary/10 blur-3xl animate-orbFloatSlow" />

      {/* Card */}
      <div className="relative text-center max-w-md p-10 rounded-3xl 
        bg-white/80 backdrop-blur-2xl
        border border-primary/20
        shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)]
        hover:shadow-[0_30px_80px_-10px_rgba(0,0,0,0.25)]
        transition-all duration-700">

        {/* Animated border glow */}
        <div className="absolute inset-0 rounded-3xl pointer-events-none
          bg-gradient-to-r from-primary/40 via-primary/10 to-primary/40
          opacity-60 blur-xl animate-borderFlow" />

        {/* Heading with gradient text glow */}
        <h2 className="relative text-2xl md:text-3xl font-extrabold tracking-tight
          bg-gradient-to-r from-primary via-primary/80 to-primary/60
          bg-clip-text text-transparent animate-textGlow">
          Start your trip planning ✈️
        </h2>

        {/* Animated Suggestions */}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {suggestions.map((s, i) => (
            <div
              key={i}
              onClick={() => onSelectOption(s.title)}
              className="flex items-center gap-2 border rounded-full px-5 py-2 cursor-pointer 
                transition-all duration-500 hover:bg-primary hover:text-white hover:scale-110 
                shadow-md hover:shadow-2xl animate-suggestionEntrance"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              {s.icon}
              <span className="text-sm font-medium whitespace-nowrap">{s.title}</span>
            </div>
          ))}
        </div>

        {/* Description */}
        <p className="mt-5 text-sm md:text-base text-gray-600 leading-relaxed animate-fadeIn">
          Ask me anything about your destination —{" "}
          <span className="font-medium text-gray-800">
            itineraries, budgets, food, transport
          </span>.
        </p>

        {/* Animated divider */}
        <div className="mt-8 flex justify-center">
          <span className="h-px w-32 bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-dividerPulse" />
        </div>

        {/* Subtle hint */}
        <p className="mt-4 text-xs text-primary/80 animate-pulse">
          ✨ AI-powered travel intelligence
        </p>
      </div>

      {/* Tailwind Animations (Add to global CSS if not present) */}
      <style jsx>{`
        @keyframes bgDrift {
          0% { transform: translate(0,0) rotate(0deg); }
          50% { transform: translate(20px, 10px) rotate(45deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
        .animate-bgDrift { animation: bgDrift 20s linear infinite; }

        @keyframes orbFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-orbFloat { animation: orbFloat 6s ease-in-out infinite; }
        .animate-orbFloatSlow { animation: orbFloat 12s ease-in-out infinite; }

        @keyframes borderFlow {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
        .animate-borderFlow { background-size: 200% 200%; animation: borderFlow 6s linear infinite; }

        @keyframes textGlow {
          0%, 100% { text-shadow: 0 0 5px rgba(0,0,0,0.1); }
          50% { text-shadow: 0 0 15px rgba(59,130,246,0.6); }
        }
        .animate-textGlow { animation: textGlow 2.5s ease-in-out infinite; }

        @keyframes dividerPulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        .animate-dividerPulse { animation: dividerPulse 2s ease-in-out infinite; }

        @keyframes suggestionEntrance {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-suggestionEntrance { animation: suggestionEntrance 0.5s forwards; }

        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        .animate-fadeIn { animation: fadeIn 1s ease-in forwards; }
      `}</style>
    </div>
  )
}
