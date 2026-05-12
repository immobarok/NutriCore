"use client";

import { X } from "lucide-react";
import { useState } from "react";

const AnnouncementBar = () => {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;

  return (
    <div className="relative w-full bg-[#1a3c1a] text-white text-center py-2.5 px-4 text-sm font-medium">
      <span>🌿 Free shipping on orders over $50 — Limited time offer!</span>
      <button
        onClick={() => setHidden(true)}
        className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
        aria-label="Close announcement"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default AnnouncementBar;
