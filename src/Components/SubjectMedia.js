import React from "react";
import { getLocalizedPath } from "../i18n";
import "./SubjectMedia.css";

// Describe the assets we actually have. Experiment-specific captures can replace
// these previews when supplied; an illustration or event photo is not a lab recording.
const COPY = {
  en: {
    title: "Explore WhimsyLabs", request: "Request a demo", experiment: "Experiment overview",
    microscope: "Microscope illustration", workshop: "VR demonstration setup",
    sandbox: "General lab preview: heating a beaker", potato: "Lab preview: preparing a potato sample",
    handling: "Lab preview: handling glassware", challenges: "Student challenge dashboard preview",
    custom: "Experiment builder preview", team: "WhimsyLabs team and virtual lab",
  },
  es: {
    title: "Explora WhimsyLabs", request: "Solicitar una demostración", experiment: "Resumen del experimento",
    microscope: "Ilustración de un microscopio", workshop: "Preparación de una demostración de RV",
    sandbox: "Vista general del laboratorio: calentamiento de un vaso", potato: "Vista del laboratorio: preparación de una muestra de patata",
    handling: "Vista del laboratorio: manejo de material de vidrio", challenges: "Vista del panel de retos del alumnado",
    custom: "Vista del creador de experimentos", team: "Equipo de WhimsyLabs y laboratorio virtual",
  },
  fr: {
    title: "Découvrez WhimsyLabs", request: "Demander une démonstration", experiment: "Aperçu de l’expérience",
    microscope: "Illustration d’un microscope", workshop: "Installation pour une démonstration en RV",
    sandbox: "Aperçu général du laboratoire : chauffage d’un bécher", potato: "Aperçu du laboratoire : préparation d’un échantillon de pomme de terre",
    handling: "Aperçu du laboratoire : manipulation de la verrerie", challenges: "Aperçu du tableau de défis des élèves",
    custom: "Aperçu du créateur d’expériences", team: "L’équipe WhimsyLabs et le laboratoire virtuel",
  },
  de: {
    title: "WhimsyLabs entdecken", request: "Demo anfragen", experiment: "Versuchsübersicht",
    microscope: "Illustration eines Mikroskops", workshop: "Aufbau einer VR-Vorführung",
    sandbox: "Allgemeine Laborvorschau: Erhitzen eines Becherglases", potato: "Laborvorschau: Vorbereiten einer Kartoffelprobe",
    handling: "Laborvorschau: Umgang mit Glasgeräten", challenges: "Vorschau des Aufgaben-Dashboards",
    custom: "Vorschau des Versuchseditors", team: "Das WhimsyLabs-Team und das virtuelle Labor",
  },
  jp: {
    title: "WhimsyLabsを体験", request: "デモを申し込む", experiment: "実験の概要",
    microscope: "顕微鏡のイラスト", workshop: "VRデモの会場準備",
    sandbox: "ラボの紹介：ビーカーの加熱", potato: "ラボの紹介：ジャガイモの試料を準備",
    handling: "ラボの紹介：ガラス器具の操作", challenges: "生徒向けチャレンジ画面の紹介",
    custom: "実験作成画面の紹介", team: "WhimsyLabsチームとバーチャルラボ",
  },
};

const ASSET_LABELS = {
  "/images/microscope.webp": "microscope",
  "/images/kidney_barclays.jpg": "workshop",
  "/images/Sandbox.jpg": "sandbox",
  "/images/potato.jpg": "potato",
  "/images/handGrabbingSmall.png": "handling",
  "/images/Challenges.jpg": "challenges",
  "/images/custom.jpg": "custom",
  "/images/finalLab.png": "team",
};

export const getSubjectMediaCopy = (language) => COPY[language] || COPY.en;

export function LabScreenshot({ src, language }) {
  const copy = getSubjectMediaCopy(language);
  const caption = copy[ASSET_LABELS[src]] || copy.title;
  return (
    <figure className={`lab-shot lab-shot--labelled${ASSET_LABELS[src] === "microscope" ? " lab-shot--illustration" : ""}`}>
      <img src={src} alt={caption} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function LabDemoPreview({ subject, language }) {
  const copy = getSubjectMediaCopy(language);
  const preview = {
    biology: "/images/potato.jpg",
    chemistry: "/images/Sandbox.jpg",
    physics: "/images/handGrabbingSmall.png",
  }[subject];
  return (
    <div className="lab-demo-preview">
      <LabScreenshot src={preview} language={language} />
      <div className="lab-demo-preview-cta">
        <h3>{copy.title}</h3>
        <a className="lab-btn" href={getLocalizedPath("/contact/", language)}>{copy.request}</a>
      </div>
    </div>
  );
}
