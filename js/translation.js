const siteLocales = { en: "en-US", fr: "fr-FR", ar: "ar-MA" };
const translationAttributes = new Map([
    ["languageSelect", "aria-label"],
    ["f-name", "placeholder"],
    ["f-email", "placeholder"],
    ["f-message", "placeholder"],
    ["back-to-top", "title"]
]);

const loadTranslations = async (lang) => {
    const response = await fetch(`translations/${lang}.json`, { cache: "no-cache" });
    if (!response.ok) {
        throw new Error(`Translation request failed (HTTP ${response.status})`);
    }
    return response.json();
};

const updateTravelDescription = (description) => {
    const travelLinks = new Map([
        ["{jbel-aklim}", document.getElementById("jbel-aklim")],
        ["{agouliz}", document.getElementById("agouliz")]
    ]);
    document.getElementById("travel-description-1").replaceChildren(
        ...description.split(/(\{jbel-aklim\}|\{agouliz\})/).map(part => travelLinks.get(part) ?? part)
    );
};

const applyTranslations = (lang, translations) => {
    const {
        "travel-description-1": travelDescription,
        "weather-conditions": conditions,
        "weather-loading": loading,
        "weather-unavailable": unavailable,
        ...labels
    } = translations;

    for (const [id, text] of Object.entries(labels)) {
        const key = CSS.escape(id);
        const attribute = translationAttributes.get(id);
        document.querySelectorAll(`#${key}, [data-translation="${key}"]`).forEach(element => {
            if (attribute) {
                element.setAttribute(attribute, text);
            } else {
                element.textContent = text;
            }
        });
    }
    updateTravelDescription(travelDescription);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.style.textAlign = lang === "ar" ? "right" : "left";
    document.dispatchEvent(new CustomEvent("site-language-change", {
        detail: { conditions, loading, unavailable }
    }));
};

const changeLanguage = async (lang) => {
    const languageSelect = document.getElementById("languageSelect");

    try {
        if (!Object.hasOwn(siteLocales, lang)) {
            throw new Error("Unsupported site language");
        }
        const translations = await loadTranslations(lang);
        if (languageSelect.value === lang) {
            applyTranslations(lang, translations);
        }
    } catch (error) {
        console.error(`Could not load the ${lang} translations:`, error);
        if (languageSelect.value === lang) {
            languageSelect.value = document.documentElement.lang;
        }
    }
};
