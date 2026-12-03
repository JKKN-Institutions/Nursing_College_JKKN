import type { Metadata } from "next";
import CityLandingPage, { CityPageConfig } from "@/components/CityLandingPage";

const config: CityPageConfig = {
  slug: "tiruchengode",
  cityName: "Tiruchengode",
  heroTitlePrefix: "Nursing College near",
  heroDescription:
    "Looking for a nursing college near Tiruchengode? Sresakthimayeil Institute Of Nursing And Research (JKKN College of Nursing and Research) in Komarapalayam is just 22 km away — in the same Namakkal district. INC-approved B.Sc Nursing, M.Sc Nursing, and Post Basic B.Sc programmes with hospital-based training.",
  heroStats: [
    { value: "98%", label: "PLACEMENTS 2024-25" },
    { value: "₹3.6", label: "LPA MEDIAN (NIRF)" },
    { value: "22 km", label: "FROM T'GODE" },
    { value: "3", label: "PROGRAMMES" },
  ],
  distanceKm: "22",
  distanceHeading: "From Tiruchengode to JKKN Nursing",
  distanceSub:
    "about 30-40 minutes via the Tiruchengode-Komarapalayam road — both towns are in Namakkal district",
  landscapeHeading: "Nursing Education for Tiruchengode Learners",
  landscapeParagraphs: [
    "Tiruchengode is one of the major towns of Namakkal district, famous for the hilltop Ardhanareeswarar Temple and as a national hub for the borewell rig industry. The town has a strong educational ecosystem, and healthcare careers — especially nursing — are a popular choice for learners from Tiruchengode taluk.",
    "For nursing aspirants here, JKKN College of Nursing and Research (Sresakthimayeil Institute Of Nursing And Research) in Komarapalayam is an INC-approved option about 22 km away by the direct Tiruchengode-Komarapalayam road, within the same Namakkal district. No relocation to Salem, Erode or Coimbatore is needed.",
    "The institute is approved by the Indian Nursing Council (INC), accredited by NAAC (B++), and affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai. Learners do their clinical training at four affiliated hospitals in Erode, including Government Headquarters Hospital.",
    "Tiruchengode learners can commute daily (about 30-40 minutes by bus or two-wheeler) or choose the secure on-campus hostels with separate blocks for boys and girls. With 98% placement rate (2024-25: 58 of 59 graduates placed, NIRF 2026) and international pathways (UK NHS, Gulf HAAD/DHA, Australia AHPRA), a global nursing career starts close to home.",
  ],
  whyHeading: "Why Tiruchengode Learners Choose JKKN — Same-District Nursing College",
  whyIntro:
    "JKKN College of Nursing and Research is in Komarapalayam, the neighbouring taluk of the same Namakkal district — just 22 km from Tiruchengode. INC approved, NAAC accredited (B++), clinical training at four affiliated hospitals in Erode, and easy to commute daily.",
  commuteDesc:
    "Just 22 km from Tiruchengode via the direct Komarapalayam road —about 30-40 minutes by bus or two-wheeler.",
  programmesHeading: "Nursing Courses Available for Tiruchengode Learners",
  reachHeading: "How to Reach from Tiruchengode",
  reachRouteSummary: "22 km • about 30-40 minutes",
  reachRoute:
    "Direct Tiruchengode-Komarapalayam road; the campus is on NH-544 at Natarajapuram, Komarapalayam",
  reachBus:
    "Regular government and private buses run between Tiruchengode bus stand and Komarapalayam throughout the day",
  reachRail: "Erode Junction (21 km from campus); Sankaridurg is the closer local station",
  faqSubtitle: "Nursing College near Tiruchengode — Your Questions Answered",
  faqs: [
    {
      q: "Which is the nearest nursing college to Tiruchengode?",
      a: "The Tamil Nadu Dr. M.G.R. Medical University's 2026-2027 affiliated list places three B.Sc Nursing colleges under Tiruchengode: K.S.Rangasamy College of Nursing, Sengunthar College of Nursing and Vivekanandha College of Nursing. JKKN College of Nursing and Research (Sresakthimayeil Institute Of Nursing And Research) is in Komarapalayam, about 22 km away in the same Namakkal district. It is NAAC accredited (B++) and affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai.",
    },
    {
      q: "How far is JKKN Nursing from Tiruchengode?",
      a: "JKKN College of Nursing and Research is approximately 22 km from Tiruchengode via the direct Tiruchengode-Komarapalayam road — about 30-40 minutes. Regular buses ply between Tiruchengode bus stand and Komarapalayam all day.",
    },
    {
      q: "Are there nursing colleges in Namakkal district?",
      a: "Yes. JKKN College of Nursing and Research (Sresakthimayeil Institute Of Nursing And Research) at Komarapalayam is an INC-approved, NAAC-accredited (B++) nursing college within Namakkal district, offering B.Sc Nursing, M.Sc Nursing and Post Basic B.Sc Nursing. For Tiruchengode learners it is a same-district option just 22 km away.",
    },
    {
      q: "What nursing courses are available near Tiruchengode?",
      a: "JKKN College of Nursing and Research near Tiruchengode offers B.Sc Nursing (4 years, 60 seats), M.Sc Nursing (2 years, 25 seats), and Post Basic B.Sc Nursing (2 years, 50 seats). All programmes are INC approved and affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai.",
    },
    {
      q: "Vivekanandha or K.S.Rangasamy College of Nursing: which is better?",
      a: "There is no official ranking between the two, so put JKKN College of Nursing and Research beside them: 60 B.Sc Nursing seats, 22 km from Tiruchengode, with clinical training at four affiliated hospitals in Erode. On the university's 2026-27 list Vivekanandha has 100 sanctioned seats and K.S.Rangasamy 60. Ask each college which hospital you will train in.",
    },
    {
      q: "Is NEET required for B.Sc Nursing?",
      a: "No, NEET is not required for B.Sc Nursing in Tamil Nadu. Admission is merit-based on the 10+2 marks in Physics, Chemistry and Biology, normalised to a base of 200 by the Tamil Nadu Selection Committee. Contact the admission office for the current year's dates.",
    },
    {
      q: "Can Tiruchengode learners commute daily or is hostel needed?",
      a: "Both options work. Many Tiruchengode learners commute daily since the campus is only about 30-40 minutes away. Separate, secure hostels for boys and girls with mess facilities are available for learners who prefer to stay on campus.",
    },
    {
      q: "Can I get a nursing job abroad after studying here?",
      a: "Yes, graduates from Sresakthimayeil Institute Of Nursing And Research are eligible for international nursing careers. With an INC-approved B.Sc Nursing degree, you can appear for licensing exams like HAAD/DHA (Gulf), NMC-CBT (UK), NCLEX (US), or AHPRA (Australia).",
    },
    {
      q: "What is the fee structure for B.Sc Nursing near Tiruchengode?",
      a: "Fee structures for B.Sc Nursing at JKKN College of Nursing and Research follow Tamil Nadu government and university norms. For the latest fee details for the 2026-27 academic year, contact the admission office at +91 93458 55001 or visit https://nursing.sresakthimayeil.jkkn.ac.in/",
    },
  ],
  cities: [
    { name: "Komarapalayam", distance: "5 km", href: "/komarapalayam" },
    { name: "Namakkal", distance: "62 km", href: "/namakkal" },
    { name: "Sankagiri", distance: "17 km", href: "/sankagiri" },
    { name: "Erode", distance: "18 km", href: "/erode" },
  ],
  successCityText:
    "Share your experience and inspire future nursing learners from Tiruchengode",
  areaServedSameAs: "https://en.wikipedia.org/wiki/Tiruchengode",
};

export const metadata: Metadata = {
  title: "Nursing College near Tiruchengode | B.Sc Nursing — JKKN",
  description:
    "Nursing college near Tiruchengode: JKKN College of Nursing and Research in Komarapalayam is 22 km away, in the same Namakkal district. INC approved, NAAC accredited (B++). B.Sc, M.Sc, Post Basic B.Sc Nursing. Admissions 2026-27 open.",
  keywords:
    "nursing college near tiruchengode, nursing college in tiruchengode, bsc nursing tiruchengode, nursing colleges in namakkal district, jkkn nursing tiruchengode",
  alternates: {
    canonical: "https://nursing.sresakthimayeil.jkkn.ac.in/tiruchengode",
  },
  openGraph: {
    title: "Nursing College near Tiruchengode | B.Sc Nursing — JKKN",
    description:
      "JKKN College of Nursing and Research in Komarapalayam is 22 km from Tiruchengode, same Namakkal district. INC approved, NAAC accredited (B++). Admissions 2026-27 open.",
    url: "https://nursing.sresakthimayeil.jkkn.ac.in/tiruchengode",
    siteName: "JKKN College of Nursing and Research",
    type: "website",
  },
};

export default function TiruchengodePage() {
  return <CityLandingPage config={config} />;
}
