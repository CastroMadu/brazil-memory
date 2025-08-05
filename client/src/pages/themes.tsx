import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { LanguageSelector } from "@/components/language-selector";
import { GameStorage } from "@/lib/storage";
import { getTranslation, Language } from "@/lib/translations";
import { themes } from "@/lib/game-data";
import { PlayerData } from "@shared/schema";
import { ArrowLeft, Star, CheckCircle } from "lucide-react";
import * as LucideIcons from "lucide-react";

export default function Themes() {
  const [, setLocation] = useLocation();
  const [language, setLanguage] = useState<Language>("pt");
  const [playerData, setPlayerData] = useState<PlayerData | null>(null);

  useEffect(() => {
    const savedLanguage = GameStorage.getCurrentLanguage() as Language;
    const savedPlayerData = GameStorage.getPlayerData();
    
    setLanguage(savedLanguage);
    
    if (!savedPlayerData) {
      setLocation("/");
      return;
    }
    
    setPlayerData(savedPlayerData);
  }, [setLocation]);

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
  };

  const handleThemeSelect = (themeId: string) => {
    setLocation(`/game/${themeId}`);
  };

  const handleBackToHome = () => {
    setLocation("/");
  };

  const getThemeProgress = (themeId: string) => {
    return playerData?.progress.find(p => p.themeId === themeId);
  };

  const completedCount = GameStorage.getCompletedThemesCount();

  const getIconComponent = (iconName: string) => {
    const iconMap: Record<string, any> = {
      mountain: LucideIcons.Mountain,
      sword: LucideIcons.Sword,
      "vote-yea": LucideIcons.Vote,
      flag: LucideIcons.Flag,
      crown: LucideIcons.Crown,
      "shield-alt": LucideIcons.Shield,
      industry: LucideIcons.Factory,
      syringe: LucideIcons.Syringe,
      coins: LucideIcons.Coins,
      ship: LucideIcons.Ship,
    };
    
    const IconComponent = iconMap[iconName] || LucideIcons.Circle;
    return IconComponent;
  };

  if (!playerData) {
    return null;
  }

  return (
    <div className="min-h-screen p-6 bg-white">
      <LanguageSelector 
        currentLanguage={language} 
        onLanguageChange={handleLanguageChange} 
      />
      
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2" data-testid="text-choose-theme">
            {getTranslation(language, "chooseTheme")}
          </h1>
          <p className="text-gray-600" data-testid="text-player-greeting">
            {getTranslation(language, "playerGreeting", { name: playerData.name })}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="bg-gray-200 rounded-full h-3 mx-auto max-w-md">
            <div 
              className="bg-gradient-to-r from-yellow-500 to-amber-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${(completedCount / 10) * 100}%` }}
              data-testid="progress-bar"
            />
          </div>
          <p className="text-center text-sm text-gray-600 mt-2" data-testid="text-progress">
            {getTranslation(language, "themesCompleted", { completed: completedCount.toString() })}
          </p>
        </div>

        {/* Themes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {themes.map((theme) => {
            const progress = getThemeProgress(theme.id);
            const isCompleted = progress?.completed || false;
            const stars = progress?.stars || 0;
            const IconComponent = getIconComponent(theme.icon);

            return (
              <div
                key={theme.id}
                className={`
                  theme-card cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-lg relative rounded-2xl p-6 border
                  ${isCompleted 
                    ? "bg-beige border-beige" 
                    : "bg-cream hover:bg-beige border-beige"
                  }
                `}
                onClick={() => handleThemeSelect(theme.id)}
                data-testid={`theme-card-${theme.id}`}
              >
                {isCompleted && (
                  <div className="absolute top-3 right-3 text-green-500">
                    <CheckCircle className="w-5 h-5" data-testid={`completed-check-${theme.id}`} />
                  </div>
                )}
                
                <div className={`w-16 h-16 bg-gradient-to-br ${theme.gradient} rounded-xl mx-auto mb-4 flex items-center justify-center`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 text-center mb-2" data-testid={`theme-title-${theme.id}`}>
                  {getTranslation(language, theme.titleKey)}
                </h3>
                
                <p className="text-sm text-gray-600 text-center" data-testid={`theme-period-${theme.id}`}>
                  {theme.period}
                </p>
                
                <div className="flex justify-center gap-1 mt-3" data-testid={`theme-stars-${theme.id}`}>
                  {[1, 2, 3].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= stars 
                          ? "text-warm-gold fill-current" 
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Back to Home */}
        <div className="text-center">
          <Button
            variant="ghost"
            onClick={handleBackToHome}
            className="text-gray-600 hover:text-warm-gold transition-colors duration-200 font-medium"
            data-testid="button-back-to-home"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {getTranslation(language, "backToHome")}
          </Button>
        </div>
      </div>
    </div>
  );
}
