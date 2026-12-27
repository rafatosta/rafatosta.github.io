import { ChevronDown, Globe2 } from "lucide-react";
import { useI18n } from "../i18n/useI18n";
import type { Locale } from "../i18n/translations";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();
  return (
    <label className="relative flex items-center gap-2 text-sm">
      <Globe2 size={17} />
      {locale === "en" ? "EN" : "PT"}
      <ChevronDown size={14} />
      <select value={locale} aria-label={t("language.label")}
        onChange={e => setLocale(e.target.value as Locale)}
        className="absolute inset-x-0 h-11 w-full cursor-pointer opacity-0">
        <option value="pt-BR" lang="pt-BR">Português</option>
        <option value="en" lang="en">English</option>
      </select>
    </label>
  );
}
