import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getTranslation, Language } from "@/lib/translations";
import { GameStorage } from "@/lib/storage";

interface LanguageSelectorProps {
  currentLanguage: Language;
  onLanguageChange: (language: Language) => void;
}

export function LanguageSelector({ currentLanguage, onLanguageChange }: LanguageSelectorProps) {
  const handleLanguageChange = (value: string) => {
    const newLanguage = value as Language;
    onLanguageChange(newLanguage);
    GameStorage.setCurrentLanguage(newLanguage);
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <Select value={currentLanguage} onValueChange={handleLanguageChange}>
        <SelectTrigger 
          className="bg-cream border-beige hover:bg-beige transition-colors duration-200 min-w-[140px]"
          data-testid="language-selector"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="pt" data-testid="language-pt">🇧🇷 Português</SelectItem>
          <SelectItem value="en" data-testid="language-en">🇺🇸 English</SelectItem>
          <SelectItem value="es" data-testid="language-es">🇪🇸 Español</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
