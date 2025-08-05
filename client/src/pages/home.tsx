import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LanguageSelector } from "@/components/language-selector";
import { GameStorage } from "@/lib/storage";
import { getTranslation, Language } from "@/lib/translations";
import { Landmark, User, ArrowRight } from "lucide-react";

export default function Home() {
  const [, setLocation] = useLocation();
  const [playerName, setPlayerName] = useState("");
  const [language, setLanguage] = useState<Language>("pt");

  useEffect(() => {
    // Load saved data
    const savedLanguage = GameStorage.getCurrentLanguage() as Language;
    const savedPlayerData = GameStorage.getPlayerData();
    
    setLanguage(savedLanguage);
    if (savedPlayerData) {
      setPlayerName(savedPlayerData.name);
    }
  }, []);

  const handleStartGame = () => {
    if (playerName.trim().length >= 2) {
      GameStorage.initializePlayer(playerName.trim(), language);
      setLocation("/themes");
    }
  };

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
  };

  const isStartDisabled = playerName.trim().length < 2;

  return (
    <div className="min-h-screen flex items-center justify-center p-6 animate-fade-in bg-white">
      <LanguageSelector 
        currentLanguage={language} 
        onLanguageChange={handleLanguageChange} 
      />
      
      <div className="max-w-md w-full">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
            <Landmark className="text-white text-3xl w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2" data-testid="text-game-title">
            {getTranslation(language, "gameTitle")}
          </h1>
          <p className="text-gray-600 font-medium" data-testid="text-game-subtitle">
            {getTranslation(language, "gameSubtitle")}
          </p>
        </div>

        {/* Player Name Input */}
        <div className="bg-cream rounded-2xl p-8 shadow-lg border border-beige">
          <div className="mb-6">
            <Label 
              htmlFor="playerName" 
              className="block text-sm font-semibold text-gray-700 mb-2"
              data-testid="label-player-name"
            >
              <User className="inline w-4 h-4 mr-2 text-warm-gold" />
              {getTranslation(language, "playerNameLabel")}
            </Label>
            <Input
              type="text"
              id="playerName"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              className="w-full px-4 py-3 border-beige rounded-xl bg-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-200 text-gray-800"
              placeholder={getTranslation(language, "playerNamePlaceholder")}
              data-testid="input-player-name"
            />
          </div>

          <Button
            onClick={handleStartGame}
            disabled={isStartDisabled}
            className={`w-full bg-warm-gold hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg ${
              isStartDisabled ? "opacity-50 cursor-not-allowed transform-none" : ""
            }`}
            data-testid="button-start-game"
          >
            <ArrowRight className="w-4 h-4 mr-2" />
            {getTranslation(language, "startButton")}
          </Button>
        </div>

        {/* Welcome Message */}
        <div className="text-center mt-6 opacity-75">
          <p className="text-sm text-gray-600" data-testid="text-welcome-message">
            {getTranslation(language, "welcomeMessage")}
          </p>
        </div>
      </div>
    </div>
  );
}
