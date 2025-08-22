import React from "react";
import img from "../assets/profile.png";

/*export default function ProfileAvatar({ user }) {
  return (
    <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border-gray-200">
      <img
          src={user?.avatar || img}
          alt="profile"
          className="w-10 h-10 rounded-full object-cover border border-gray-200 shadow-sm"
        />

      <div className="text-right">
        <p className="font-semibold">{user?.name || "Deekshith Gutti"}</p>
        <p className="text-sm text-gray-500">{user?.email || "dg@godrej.com"}</p>
      </div>
      <span className="ml-2 cursor-pointer text-gray-600 hover:text-gray-800">▼</span>
    </div>
  );
}*/

export default function ProfileAvatar({ user }) {
  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 sm:gap-3 bg-white px-4 py-2 rounded-full border border-gray-200">
      <img
        src={user?.avatar || img}
        alt="profile"
        className="w-12 h-12 rounded-full object-cover border border-gray-200 shadow-sm"
      />

      <div className="text-center sm:text-left">
        <p className="font-semibold">{user?.name || "Deekshith Gutti"}</p>
        <p className="text-sm text-gray-500">
          {user?.email || "dg@godrej.com"}
        </p>
      </div>

      <span className="sm:ml-auto cursor-pointer text-gray-600 hover:text-gray-800">
        ▼
      </span>
    </div>
  );
}
