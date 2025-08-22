import React from "react";

export default function Card({ image, title, description }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 w-full sm:max-w-sm md:max-w-md lg:max-w-xl flex flex-col sm:flex-row items-center sm:items-start gap-4">
      {/* Left side: square image box */}
      <div className="w-28 h-28 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover rounded-lg"
          />
        ) : (
          <span className="text-gray-400 text-sm">No Img</span>
        )}
      </div>

      {/* Right side: title, divider, and description */}
      <div className="flex flex-col text-center sm:text-left w-full">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>

        {/* Divider line */}
        <div className="w-full h-px bg-gray-200 my-1"></div>

        {/* Truncate text to 3 lines max */}
        <p className="text-sm text-gray-500 line-clamp-3">{description}</p>
      </div>
    </div>
  );
}
