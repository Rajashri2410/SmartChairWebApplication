export default function StatCard({
  /*title,
  value,
  subtitle,
  className = "",
  variant = "default", // "default" | "score"
  height = "auto", // 👈 new prop*/

  title,
  value,
  maxValue,      // optional for progress bar
  subtitle,      // optional text like "+5%" or "Good"
  label,         // optional small label for progress bar
  color = "#3b82f6", // default blue
  variant = "default", // "default" | "score" | "progress"
  className = "",
  height = "auto",
  titleSize = "text-sm",  // default sizes
  valueSize = "text-lg",
  labelSize = "text-xs",
}) {
  if (variant === "score") {
    const [score, total] = value.split("/");

    return (
      <div
        className={`bg-white rounded-lg shadow-sm p-4 flex flex-col ${className}`}
        style={{ height }}
      >
        {/* 🔹 Title stays top-left */}
        <h4 className="text-gray-600 text-sm font-medium mb-4">
          {title}
        </h4>

        {/* 🔹 Value & subtitle centered */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="flex items-baseline justify-center">
            <span className="text-6xl font-bold text-gray-800">{score}</span>
            <span className="text-xl text-gray-400 ml-1">/{total}</span>
          </div>

          <p
            className={`mt-2 text-sm font-medium ${subtitle.startsWith("+")
              ? "text-green-600"
              : subtitle.startsWith("-")
                ? "text-red-600"
                : "text-gray-500"
              }`}
          >
            {subtitle}
          </p>
        </div>
      </div>
    );
  }

  if (variant === "progress" && maxValue) {
    const percentage = Math.min((value / maxValue) * 100, 100);

    return (
      <div
        className={`bg-white rounded-lg shadow-sm p-4 flex flex-col ${className}`}
        style={{ height }}
      >
        {/* Title */}
        <div className="text-sm text-gray-500 mb-3">{title}</div>

        {/* Row: Value left, progress bar right */}
        <div className="flex items-center space-x-6">
          {/* Left: Big value / small max */}
          <div className="flex items-center">
            <span className="text-3xl font-bold text-gray-800">{value}</span>
            <span className="text-sm text-gray-400 ml-1">/{maxValue}</span>
          </div>

          {/* Right: Progress bar + label */}
          <div className="flex-1 flex flex-col">
            {/* Label above the progress bar */}
            {label && <div className="text-xs text-gray-500 mb-1 ml-6">{label}</div>}

            {/* Progress bar */}
            <div className="bg-gray-200 rounded-full h-1.5 w-32 ml-6">
              <div
                className="h-1.5 rounded-full transition-all duration-700 ease-out"
                style={{ width: `${percentage}%`, backgroundColor: color }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    );
  }


  // default layout
  return (
    <div className={`bg-white rounded-lg shadow-sm p-4 flex flex-col ${className}`} style={{ height }}>
      <h4 className="text-gray-600 text-sm font-medium mb-2">{title}</h4>
      <div className="text-3xl font-bold">{value}</div>
      {subtitle && <p className="text-green-600 text-sm">{subtitle}</p>}
    </div>
  );
}
