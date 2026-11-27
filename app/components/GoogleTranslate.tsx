"use client";
import { useState, useEffect, useCallback } from "react";
import { ChevronDown, Globe } from "lucide-react";

const languages = [
  { code: "en", name: "English" },
  { code: "si", name: "සිංහල" },
  { code: "ta", name: "தமிழ்" },
];

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        // constructor signature for the Google Translate element
        TranslateElement?: new (opts: unknown, id: string) => unknown;
      };
    };
  }
}

export default function GoogleTranslate() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("en");
  const maxRetries = 20; // Maximum 4 seconds (20 * 200ms)

  // Clear Google Translate cookies
  const clearGoogleTranslateCookies = () => {
    try {
      const cookieNames = ["googtrans", "googtrans\u0000"];
      const hosts = [window.location.hostname];
      if (window.location.hostname.indexOf(".") !== 0) {
        hosts.push("." + window.location.hostname);
      }
      const paths = [
        "/",
        window.location.pathname.split("/").slice(0, 2).join("/") || "/",
      ];
      const expires = "expires=Thu, 01 Jan 1970 00:00:00 GMT";

      cookieNames.forEach((name) => {
        paths.forEach((p) => {
          document.cookie = `${name}=; ${expires}; path=${p}; SameSite=Lax`;
        });
        hosts.forEach((domain) => {
          paths.forEach((p) => {
            document.cookie = `${name}=; ${expires}; path=${p}; domain=${domain}; SameSite=Lax`;
          });
        });
      });
      console.log("Cleared Google Translate cookies");
    } catch (e) {
      console.warn("Failed clearing translate cookies:", e);
    }
  };

  // Set Google Translate language with retry limit
  const setGoogleTranslateLanguage = useCallback(
    (lang: string, retries: number = 0) => {
      if (!lang || lang === "en") {
        console.log("Resetting to English - reloading page");
        clearGoogleTranslateCookies();
        localStorage.setItem("langPref", "en");
        window.location.reload();
        return;
      }

      const combo = document.querySelector(
        ".goog-te-combo"
      ) as HTMLSelectElement | null;
      if (!combo) {
        if (retries < maxRetries) {
          console.log(
            `Google Translate not ready, retrying... (${
              retries + 1
            }/${maxRetries})`
          );
          setTimeout(() => setGoogleTranslateLanguage(lang, retries + 1), 200);
        } else {
          console.error(
            "Google Translate failed to initialize after maximum retries"
          );
        }
        return;
      }

      console.log("Setting language to:", lang);
      combo.value = lang;
      combo.dispatchEvent(new Event("change"));
    },
    []
  );

  useEffect(() => {
    // Check if script already loaded
    if (document.querySelector('script[src*="translate.google.com"]')) {
      return;
    }

    // Load Google Translate script
    const script = document.createElement("script");
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    document.body.appendChild(script);

    // Initialize Google Translate
    window.googleTranslateElementInit = () => {
      const TranslateElement = window.google?.translate?.TranslateElement;
      if (typeof TranslateElement === "function") {
        new TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: "en,si,ta",
            autoDisplay: false,
          },
          "google_translate_element"
        );
        console.log("Google Translate initialized");
      }
    };

    // Load saved language preference
    const savedLang = localStorage.getItem("langPref");
    if (savedLang) {
      console.log("Restoring saved language:", savedLang);
      setSelectedLang(savedLang);
      setTimeout(() => {
        if (savedLang !== "en") {
          setGoogleTranslateLanguage(savedLang, 0);
        }
      }, 800);
    }
  }, [setGoogleTranslateLanguage]);

  const handleLanguageChange = (code: string) => {
    setSelectedLang(code);
    setIsOpen(false);
    localStorage.setItem("langPref", code);
    console.log("Language changed to:", code);
    setGoogleTranslateLanguage(code, 0);
  };

  const getLangName = () => {
    return (
      languages.find((lang) => lang.code === selectedLang)?.name || "English"
    );
  };

  return (
    <div className="relative">
      {/* Hidden Google Translate Element */}
      <div id="google_translate_element" style={{ display: "none" }}></div>

      {/* Custom Language Selector */}
      <div className="relative inline-block">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          className="flex h-7 items-center gap-1.5 rounded-lg px-2 text-[13px] font-medium text-ink-soft transition-colors hover:bg-white hover:text-ink"
        >
          <Globe className="h-3.5 w-3.5" strokeWidth={2} />
          <span>{getLangName()}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
            strokeWidth={2}
          />
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute right-0 z-[60] mt-2 w-40 overflow-hidden rounded-lg border border-line bg-white py-1 shadow-[0_12px_32px_-12px_rgba(23,24,26,0.18)]">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`w-full px-3.5 py-2 text-left text-sm transition-colors ${
                  selectedLang === lang.code
                    ? "font-medium text-brand"
                    : "text-ink-soft hover:bg-surface hover:text-ink"
                }`}
              >
                {lang.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
