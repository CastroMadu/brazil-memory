import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { getTranslation, Language } from "@/lib/translations";
import { formatTime } from "@/lib/game-logic";
import { Star, Trophy } from "lucide-react";

interface CompletionModalProps {
  isOpen: boolean;
  onClose: () => void;
  completionTime: number;
  earnedStars: number;
  language: Language;
  onContinue: () => void;
}

export function CompletionModal({ 
  isOpen, 
  onClose, 
  completionTime, 
  earnedStars, 
  language, 
  onContinue 
}: CompletionModalProps) {
  const getStarMessage = (stars: number): string => {
    switch (stars) {
      case 3: return getTranslation(language, "starMessage3");
      case 2: return getTranslation(language, "starMessage2");
      default: return getTranslation(language, "starMessage1");
    }
  };

  const handleContinue = () => {
    onClose();
    onContinue();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-8 text-center bg-white rounded-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>{getTranslation(language, "congratulations")}</DialogTitle>
          <DialogDescription>{getTranslation(language, "completedSuccessfully")}</DialogDescription>
        </DialogHeader>
        
        <div className="w-20 h-20 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-full mx-auto mb-6 flex items-center justify-center">
          <Trophy className="w-8 h-8 text-white" />
        </div>
        
        <h2 className="text-3xl font-bold text-gray-800 mb-2" data-testid="completion-title">
          {getTranslation(language, "congratulations")}
        </h2>
        
        <p className="text-gray-600 mb-6" data-testid="completion-message">
          {getTranslation(language, "completedSuccessfully")}
        </p>
        
        <div className="mb-6">
          <div className="text-sm text-gray-600 mb-2">
            {getTranslation(language, "finalTime")}
          </div>
          <div className="text-2xl font-bold text-warm-gold" data-testid="final-time">
            {formatTime(completionTime)}
          </div>
        </div>
        
        <div className="mb-8">
          <div className="text-sm text-gray-600 mb-3">
            {getTranslation(language, "yourRating")}
          </div>
          <div className="flex justify-center gap-2 text-3xl mb-2" data-testid="earned-stars">
            {[1, 2, 3].map((star) => (
              <Star
                key={star}
                className={cn(
                  "w-8 h-8",
                  star <= earnedStars 
                    ? "text-warm-gold fill-current animate-pulse-gentle" 
                    : "text-gray-300"
                )}
                style={{ animationDelay: `${(star - 1) * 0.2}s` }}
              />
            ))}
          </div>
          <div className="text-xs text-gray-500" data-testid="star-message">
            {getStarMessage(earnedStars)}
          </div>
        </div>
        
        <Button 
          onClick={handleContinue}
          className="w-full bg-warm-gold hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg"
          data-testid="button-continue"
        >
          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          {getTranslation(language, "continueExploring")}
        </Button>
      </DialogContent>
    </Dialog>
  );
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}
