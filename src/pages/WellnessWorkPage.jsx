import React from "react";
import Card from "../components/Card";
import { Paperclip } from "lucide-react";

export default function WellnessWorkPage() {
  const wellnessTips = [
    {
      title: "How to use office chair",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
      image: null, // or replace with an actual image URL
    },
    {
      title: "Smart chair Demo",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
      image: null,
    },
    {
      title: "Smart chair Demo",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
      image: null,
    },
    {
      title: "Smart chair Demo",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
      image: null,
    },
  ];

  const ergoSessions = [
    {
      title: "How to use office chair",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
      image: null,
    },
    {
      title: "How to Sit right",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
      image: null,
    },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-8 p-6 sm:p-8 bg-[#F6F1EC] min-h-screen">
      {/* Left Column */}
      <div className="w-full lg:w-1/2 flex flex-col">
        <h2 className="text-gray-700 font-semibold mb-4">WELLNESS TIPS</h2>
        <div className="w-full flex flex-col gap-4 h-64 overflow-y-auto hide-scrollbar ">
          {wellnessTips.map((tip, index) => (
            <Card
              key={index}
              image={tip.image}
              title={tip.title}
              description={tip.description}
              className="w-full"
            />
          ))}
        </div>

        <h2 className="text-gray-700 font-semibold mt-8 mb-4">
          ERGO TRAINING SESSIONS
        </h2>
        <div className="flex flex-col gap-4 max-h-64 overflow-y-auto">
          {ergoSessions.map((session, index) => (
            <Card
              key={index}
              image={session.image}
              title={session.title}
              description={session.description}
              className="w-full"
            />
          ))}
        </div>
      </div>

      {/* Right Column */}
      <div className="w-full lg:w-1/2 flex flex-col gap-4">
        {/* Internal content wrapper */}
        <div className="w-full sm:w-4/5 md:w-3/5 lg:w-2/3 mx-auto flex flex-col gap-4">
          <h2 className="text-gray-700 font-semibold">CONSULT AN EXPERT</h2>
          {/* Textarea with Attach button */}
          <div className="relative">
            <textarea
              placeholder="Type your query..."
              className="p-3 pr-14 rounded-lg border border-gray-300 h-32 resize-none bg-[var(--color-white)] w-full"
            />
            {/* Attach button at bottom-right with icon + label */}
            <button className="absolute bottom-2 right-2 flex items-center gap-1 border border-red-500 text-red-500 rounded-lg px-3 py-1 hover:bg-red-50 mb-2">
              <Paperclip size={16} />
              <span>Attach</span>
            </button>
          </div>
          {/* Email input with label */}
          <div className="flex flex-col gap-0">
            <label className="text-gray-600 text-sm">Email ID</label>
            <input
              type="email"
              placeholder="Your Email ID..."
              className="p-2 rounded-lg border border-gray-300 bg-[var(--color-white)]"
            />
          </div>

          {/* Mobile number input with label */}
          <div className="flex flex-col gap-1">
            <label className="text-gray-600 text-sm">
              Mobile Number (optional)
            </label>
            <input
              type="text"
              placeholder="Mobile Number..."
              className="p-2 rounded-lg border border-gray-300 bg-[var(--color-white)]"
            />
          </div>
          {/* Small button aligned to the right */}
          <div className="flex justify-end">
            <button className="bg-red-500 text-white rounded-lg py-2 px-6">
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
