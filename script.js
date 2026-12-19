const translations = {
  en: {
    navAbout: "About", navEducation: "Education", navContact: "Contact",
    eyebrow: "PERSONAL PORTFOLIO", role: "Data Analyst",
    contactCta: "Get in touch", discover: "Discover more",
    aboutEyebrow: "INTRODUCTION", aboutTitle: "About me",
    aboutText: "I am Hafizh Pebrian, a Data Analyst based in Palembang, Indonesia.",
    educationEyebrow: "BACKGROUND", educationTitle: "Education",
    degreeLabel: "FIELD OF STUDY", degree: "Informatics",
    contactEyebrow: "LET'S CONNECT", contactTitle: "Have a conversation",
    footerText: "Personal portfolio"
  },
  id: {
    navAbout: "Tentang", navEducation: "Pendidikan", navContact: "Kontak",
    eyebrow: "PORTOFOLIO PRIBADI", role: "Data Analyst",
    contactCta: "Hubungi saya", discover: "Lihat selengkapnya",
    aboutEyebrow: "PERKENALAN", aboutTitle: "Tentang saya",
    aboutText: "Saya Hafizh Pebrian, seorang Data Analyst yang berdomisili di Palembang, Indonesia.",
    educationEyebrow: "LATAR BELAKANG", educationTitle: "Pendidikan",
    degreeLabel: "BIDANG STUDI", degree: "Informatika",
    contactEyebrow: "MARI TERHUBUNG", contactTitle: "Mari berbincang",
    footerText: "Portofolio pribadi"
  }
};

const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const languageToggle = document.getElementById("languageToggle");
const themeIcon = document.querySelector(".theme-icon");
let currentLanguage = "en";

function setTheme(theme) {
  root.dataset.theme = theme;
  themeIcon.textContent = theme === "dark" ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  document.querySelector('meta[name="theme-color"]').setAttribute("content", theme === "dark" ? "#101010" : "#ffffff");
}

themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "id" : "en";
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[currentLanguage][key]) element.textContent = translations[currentLanguage][key];
  });
  languageToggle.textContent = currentLanguage === "en" ? "ID" : "EN";
});

document.getElementById("year").textContent = new Date().getFullYear();
setTheme("light");
