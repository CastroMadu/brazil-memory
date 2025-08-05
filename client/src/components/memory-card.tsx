import { useState } from "react";
import { cn } from "@/lib/utils";

interface MemoryCardProps {
  id: string;
  pairId: string;
  imageUrl?: string;
  altText: string;
  content: string;
  contentType: 'text' | 'image';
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
  content,
  contentType,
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
        <div className="card-face absolute inset-0 w-full h-full bg-gradient-to-br from-amber-700 to-yellow-800 rounded-xl shadow-lg backface-hidden flex flex-col items-center justify-center p-4">
          {/* Logo histórico - Landmark com ornamentos */}
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-2">
            <svg 
              className="w-6 h-6 text-white" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M12 3L2 12h3v8h14v-8h3L12 3zm0 2.2l6 5.3V18h-3v-4H9v4H6v-7.5l6-5.3z" />
            </svg>
          </div>
          
          {/* Ornamentos decorativos */}
          <div className="flex items-center gap-1 text-white/60">
            <div className="w-1 h-1 bg-current rounded-full"></div>
            <div className="w-2 h-0.5 bg-current"></div>
            <div className="w-1 h-1 bg-current rounded-full"></div>
          </div>
          
          {/* Texto do projeto */}
          <div className="text-white/80 text-xs font-medium tracking-wider mt-2">
            MEMÓRIA
          </div>
          <div className="text-white/60 text-xs tracking-wider">
            HISTÓRICA
          </div>
        </div>
        
        {/* Card Front */}
        <div className="card-face absolute inset-0 w-full h-full bg-white rounded-xl shadow-lg backface-hidden rotate-y-180 p-3 flex flex-col items-center justify-center">
          {contentType === 'image' && imageUrl ? (
            <img 
              src={imageUrl} 
              alt={altText}
              className="w-full h-full object-cover rounded-lg"
              loading="lazy"
            />
          ) : (
            <div className="text-center h-full flex flex-col justify-center">
              <div className="text-gray-800 text-sm font-medium leading-relaxed px-2">
                {content}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
