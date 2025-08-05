import { useState } from "react";
import { cn } from "@/lib/utils";

interface MemoryCardProps {
  id: string;
  pairId: string;
  imageUrl: string;
  altText: string;
  isFlipped: boolean;
  isMatched: boolean;
  onCardClick: (id: string) => void;
  disabled?: boolean;
}

export function MemoryCard({ 
  id, 
  pairId, 
  imageUrl, 
  altText, 
  isFlipped, 
  isMatched, 
  onCardClick, 
  disabled = false 
}: MemoryCardProps) {
  const handleClick = () => {
    if (!disabled && !isFlipped && !isMatched) {
      onCardClick(id);
    }
  };

  return (
    <div 
      className={cn(
        "memory-card aspect-square cursor-pointer relative",
        (isMatched || disabled) && "pointer-events-none opacity-70",
        isFlipped && "flipped"
      )}
      onClick={handleClick}
      data-testid={`memory-card-${id}`}
      data-pair-id={pairId}
    >
      <div className="card-inner relative w-full h-full preserve-3d">
        {/* Card Back */}
        <div className="card-face absolute inset-0 w-full h-full bg-gradient-to-br from-yellow-500 to-amber-600 rounded-xl shadow-lg backface-hidden flex items-center justify-center">
          <svg 
            className="w-8 h-8 text-white" 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm12 4l-8 5-8-5V6l8 5 8-5v2z" />
          </svg>
        </div>
        
        {/* Card Front */}
        <div className="card-face absolute inset-0 w-full h-full bg-white rounded-xl shadow-lg backface-hidden rotate-y-180 p-2">
          <img 
            src={imageUrl} 
            alt={altText}
            className="w-full h-full object-cover rounded-lg"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
