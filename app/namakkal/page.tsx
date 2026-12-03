import type { Metadata } from "next";
import Image from "next/image";
import BlogEnquiryBox from "@/components/lead/BlogEnquiryBox";
import CityFeesEligibility from "@/components/CityFeesEligibility";
import Header from "@/components/Header";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import DistrictCollegeList from "@/components/DistrictCollegeList";
import BestCollegeAnswer from "@/components/BestCollegeAnswer";
import { requireTnDistrict, JKKN_CODE, TN_SOURCE } from "@/data/tn-nursing-colleges-2026-27";
import { CityFaqAccordion } from "@/components/CityFaqAccordion";
import Footer from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import {
  CheckCircleIcon,
  HeartIcon,
  GlobeAltIcon,
  HomeModernIcon,
  HomeIcon,
  ClipboardDocumentListIcon,
  TruckIcon,
  AcademicCapIcon,
  MapIcon,
  MapPinIcon,
  PaperAirplaneIcon,
  BeakerIcon,
  BookOpenIcon,
  TrophyIcon,
  WifiIcon,
  StarIcon,
  BuildingOffice2Icon,
  PhoneIcon,
} from "@heroicons/react/24/outline";


const NAMAKKAL_BSCN = requireTnDistrict("Namakkal");

const faqs = [
  {
    q: "Which is the best nursing college in Namakkal?",
    a: "There is no single best one, and anyone who names one is giving you an opinion. The Tamil Nadu Dr. M.G.R. Medical University publishes which colleges are approved and how many seats each is sanctioned — Namakkal district has 12 B.Sc Nursing colleges with 800 sanctioned seats for 2026-2027 — but it publishes no quality ranking of them. Compare four things you can check yourself: which hospital you will be posted to and from which year clinical postings start, the sanctioned intake (50 to 100 seats across the district), whether it is government or self-financing (all 12 here are self-financing, so compare fees against neighbouring districts too), and the daily journey from your home. JKKN College of Nursing and Research is one of those 12 — institution code 262, Komarapalayam, 60 seats — and being on the list is not a claim to be the best of it.",
  },
  {
    q: "Is JKKN College of Nursing and Research in Namakkal district?",
    a: "Yes. JKKN College of Nursing and Research is in Komarapalayam, Namakkal district, about 62 km from Namakkal town (1 to 1.5 hours by road via Tiruchengode). It is approved by the Indian Nursing Council, accredited by NAAC with a B++ grade and affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai.",
  },
  {
    q: "Is Sresakthimayeil Institute of Nursing & Research the same as JKKN College of Nursing and Research?",
    a: `Yes. The Tamil Nadu Dr. M.G.R. Medical University lists JKKN College of Nursing and Research under its registered name, Sresakthimayeil Institute of Nursing & Research, institution code ${JKKN_CODE}. It is the same college in Komarapalayam, Namakkal district, with 60 sanctioned B.Sc Nursing seats for 2026-2027 in the university list.`,
  },
  {
    q: "Which hospitals do JKKN nursing students get clinical postings in?",
    a: "JKKN College of Nursing and Research is affiliated to four hospitals for clinical training: Government Headquarters Hospital, Erode; Erode Medical Centre; Erode Emergency Care Hospital; and Senthil Multi Speciality Hospital. The list is published on the college's Clinical / Hospital Facilities page; the admission office can tell you which hospital each year is posted to.",
  },
  {
    q: "How far is JKKN Nursing from Namakkal?",
    a: "JKKN Nursing is approximately 62 km from Namakkal town, which takes about 1 to 1.5 hours by road via Tiruchengode (State Highway 94) and on to Komarapalayam. The campus itself is on NH-544, the Salem-Coimbatore highway.",
  },
  {
    q: "Is NEET required for B.Sc Nursing?",
    a: "No. Tamil Nadu admits B.Sc Nursing students on Class 12 marks in Physics, Chemistry and Biology, normalised to 200, with no NEET. JKKN College of Nursing and Research follows the 2026-27 state prospectus: 45% aggregate for OC and 40% for BC, BCM, MBC, DNC, SC, SCA and ST candidates.",
  },
  {
    q: "Can I get a nursing job abroad after studying here?",
    a: "Yes, graduates from JKKN College of Nursing and Research are eligible for international nursing careers. With an INC-approved B.Sc Nursing degree, you can appear for licensing exams like HAAD/DHA (Gulf), NMC-CBT (UK), NCLEX (US), or AHPRA (Australia).",
  },
  {
    q: "Excel or Paavai nursing college: which is better?",
    a: "There is no official ranking between the two, so put JKKN College of Nursing and Research beside them: 60 B.Sc Nursing seats in the same district, with clinical training at four affiliated hospitals in Erode. On the university's 2026-27 list Excel has 100 sanctioned seats and Paavai 60. Ask each college which hospital you will train in.",
  },
  {
    q: "Does the institute have hostel for girls?",
    a: "Yes, JKKN College of Nursing and Research provides a separate, secure hostel for women learners with 24/7 security, mess facility, and warden supervision. Hostel accommodation is available for learners from all cities.",
  },
  {
    q: "Does JKKN Nursing provide hostel for Namakkal learners?",
    a: "Yes, JKKN Nursing provides separate hostel facilities for boys and girls. However, since the campus is just 62 km from Namakkal town, many learners prefer to commute daily from home. College transport services are also available.",
  },
  {
    q: "How can I apply for admission at JKKN Nursing?",
    a: "You can apply online through the official website at https://nursing.sresakthimayeil.jkkn.ac.in/ or visit the campus directly. Admissions for 2026-27 are currently open. Contact the admission office for guidance.",
  },
  {
    q: "Which nursing colleges are in Namakkal district?",
    a: "JKKN College of Nursing and Research (Sresakthimayeil Institute of Nursing & Research, institution code 262 at Komarapalayam, 60 seats) is one of the 12 B.Sc Nursing colleges in Namakkal district affiliated to The Tamil Nadu Dr. M.G.R. Medical University for 2026-2027, which have 800 sanctioned seats between them. All 12 are self-financing — Namakkal district has no government nursing college. The other 11 are Anbu College of Nursing and Annai JKK. Sampoorani Ammal College of Nursing at Komarapalayam; Arvinth College of Nursing, Deepthi College of Nursing, Excel Nursing College, Paavai College of Nursing and Research, PGP. College of Nursing & Research and Sri Rengeswarar College of Nursing around Namakkal; and K.S.Rangasamy College of Nursing, Sengunthar College of Nursing and Vivekanandha College of Nursing at Tiruchengode. The figures are from the university's affiliated-colleges list updated 10.10.2026.",
  },
  {
    q: "How many B.Sc Nursing colleges are there in Namakkal district?",
    a: "12, with 800 sanctioned seats between them, on The Tamil Nadu Dr. M.G.R. Medical University's affiliated list for 2026-2027, updated 10.10.2026. JKKN College of Nursing and Research at Komarapalayam is one of the 12, with 60 seats. None of them is a government college. One more college, Dhanvantri College of Nursing at Pallakkapalayam, appears on the same university list with no district stated against it, so it is not counted in the 12 here even though Pallakkapalayam lies in Komarapalayam taluk.",
  },
  {
    q: "What nursing courses are offered at JKKN Nursing in Namakkal?",
    a: "JKKN College of Nursing and Research in Namakkal offers B.Sc Nursing (4 years, 60 seats), M.Sc Nursing (2 years, 25 seats), and Post Basic B.Sc Nursing (2 years, 50 seats). All programmes are INC approved and affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai.",
  },
  {
    q: "What is the fee structure for nursing courses in Namakkal?",
    a: "B.Sc Nursing tuition at JKKN College of Nursing and Research is ₹1,50,000 a year for women and ₹1,75,000 for men; uniform and kit charges: confirm with the admission office. M.Sc Nursing is ₹75,000 to ₹1,00,000 by specialisation and Post Basic B.Sc ₹65,000. Hostel, mess and examination charges are billed separately.",
  },
];

const whyChooseItems = [
  {
    icon: <CheckCircleIcon className="w-10 h-10 text-[#006837]" />,
    title: "INC Approved",
    desc: "INC-approved nursing institute with hospital-based clinical training",
  },
  {
    icon: <HeartIcon className="w-10 h-10 text-[#006837]" />,
    title: "Hospital Training",
    desc: "Clinical postings at four affiliated hospitals in Erode, including Government Headquarters Hospital",
  },
  {
    icon: <GlobeAltIcon className="w-10 h-10 text-[#006837]" />,
    title: "Global Careers",
    desc: "Strong demand for nursing professionals in India and abroad (Gulf, UK, US, Australia)",
  },
  {
    icon: <HomeModernIcon className="w-10 h-10 text-[#006837]" />,
    title: "Secure Hostels",
    desc: "Hostel facilities with secure environment for women learners",
  },
  {
    icon: <ClipboardDocumentListIcon className="w-10 h-10 text-[#006837]" />,
    title: "Govt Job Prep",
    desc: "Government nursing job preparation support",
  },
  {
    icon: <TruckIcon className="w-10 h-10 text-[#006837]" />,
    title: "Easy Commute",
    desc: "Just 62 km from Namakkal. Daily commute or comfortable hostel — your choice.",
  },
];

const programmes = [
  {
    icon: <AcademicCapIcon className="w-10 h-10 text-[#006837]" />,
    title: "B.Sc Nursing",
    duration: "4 years",
    level: "UG",
    intake: "60 seats",
    eligibility: "10+2 with Physics, Chemistry, Biology; no NEET required",
    href: "/bsc-nursing",
  },
  {
    icon: <AcademicCapIcon className="w-10 h-10 text-[#006837]" />,
    title: "M.Sc Nursing",
    duration: "2 years",
    level: "PG",
    intake: "25 seats",
    eligibility: "B.Sc Nursing degree",
    href: "/msc-nursing",
  },
  {
    icon: <ClipboardDocumentListIcon className="w-10 h-10 text-[#006837]" />,
    title: "Post Basic B.Sc Nursing",
    duration: "2 years",
    level: "UG",
    intake: "50 seats",
    eligibility: "GNM diploma + experience",
    href: "/pbsc-nursing",
  },
];

const placementStats = [
  { value: "98%", label: "PLACEMENT RATE 2024-25" },
  { value: "₹3.6", label: "LPA MEDIAN (NIRF)" },
  { value: "60", label: "B.SC NURSING SEATS" },
  { value: "58/59", label: "GRADUATES PLACED 2024-25" },
];

const reachItems = [
  {
    emoji: <MapIcon className="w-5 h-5 text-[#006837]" />,
    label: "ROUTE",
    text: "From Namakkal: via Tiruchengode (SH-94) to Komarapalayam; the campus is on NH-544",
  },
  {
    emoji: <MapPinIcon className="w-5 h-5 text-[#006837]" />,
    label: "NEAREST RAILWAY STATION",
    text: "Erode Junction (21 km from campus); Salem Junction is 56 km",
  },
  {
    emoji: <PaperAirplaneIcon className="w-5 h-5 text-[#006837]" />,
    label: "NEAREST AIRPORT",
    text: "Coimbatore International Airport (Code: CJB) (101 km)",
  },
  {
    emoji: <BuildingOffice2Icon className="w-5 h-5 text-[#006837]" />,
    label: "CAMPUS ADDRESS",
    text: "JKKN Institutions, Natarajapuram, NH-544, Komarapalayam (TK), Namakkal (DT), Tamil Nadu - 638183",
  },
];

const facilities = [
  {
    icon: <BeakerIcon className="w-6 h-6 text-[#006837]" />,
    title: "Modern Learning Labs",
    desc: "State-of-the-art learning labs and smart learning studios",
    href: "/laboratories",
  },
  {
    icon: <BookOpenIcon className="w-6 h-6 text-[#006837]" />,
    title: "Digital Learning Commons",
    desc: "Well-stocked learning commons with digital access and journals",
    href: "/library",
  },
  {
    icon: <HomeModernIcon className="w-6 h-6 text-[#006837]" />,
    title: "Hostel",
    desc: "Separate hostels for boys and girls with mess facility",
    href: "/hostel",
  },
  {
    icon: <TruckIcon className="w-6 h-6 text-[#006837]" />,
    title: "Transport",
    desc: "College bus service on set routes; see the transport page for current stops",
    href: "/transport",
  },
  {
    icon: <TrophyIcon className="w-6 h-6 text-[#006837]" />,
    title: "Sports",
    desc: "Playground, indoor games, gym, and annual sports events",
    href: "/sports",
  },
  {
    icon: <WifiIcon className="w-6 h-6 text-[#006837]" />,
    title: "WiFi Campus",
    desc: "High-speed internet across the entire campus",
    href: "/wifi",
  },
];

const cities = [
  { icon: <MapPinIcon className="w-6 h-6 text-[#006837]" />, name: "Salem", distance: "57 km", href: "/salem" },
  { icon: <MapPinIcon className="w-6 h-6 text-[#006837]" />, name: "Erode", distance: "18 km", href: "/erode" },
  { icon: <MapPinIcon className="w-6 h-6 text-[#006837]" />, name: "Tiruppur", distance: "66 km", href: "/tiruppur" },
  { icon: <StarIcon className="w-6 h-6 text-[#006837]" />, name: "Coimbatore", distance: "113 km", href: "/coimbatore" },
];

export const metadata: Metadata = {
  title: "Nursing College in Namakkal District 2026 — JKKN, INC Approved",
  description:
    "JKKN College of Nursing and Research is in Komarapalayam, Namakkal district — INC approved, 60 B.Sc seats, 62 km from Namakkal town.",
  keywords:
    "nursing colleges in namakkal district, namakkal nursing college list, namakkal nursing colleges list, nursing colleges in namakkal, namakkal bsc nursing college",
  alternates: {
    canonical: "https://nursing.sresakthimayeil.jkkn.ac.in/namakkal",
  },
  openGraph: {
    title: "Nursing College in Namakkal District 2026 — JKKN, INC Approved",
    description:
      "JKKN College of Nursing and Research is in Komarapalayam, Namakkal district — INC approved, 60 B.Sc seats, 62 km from Namakkal town.",
    url: "https://nursing.sresakthimayeil.jkkn.ac.in/namakkal",
    siteName: "JKKN College of Nursing and Research",
    type: "website",
    images: [
      {
        url: "/images/nursing_logo.png",
        width: 1200,
        height: 630,
        alt: "JKKN College of Nursing and Research",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nursing College in Namakkal District 2026 — JKKN, INC Approved",
    description:
      "JKKN College of Nursing and Research is in Komarapalayam, Namakkal district — INC approved, 60 B.Sc seats, 62 km from Namakkal town.",
    images: ["/images/nursing_logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function NamakkalPage() {
  return (
    <div className="min-h-screen font-sans bg-[#FBFBEE]">
      <Header />

      {/* Schema Markup */}
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://nursing.sresakthimayeil.jkkn.ac.in/" },
          { name: "Nursing College in Namakkal", url: "https://nursing.sresakthimayeil.jkkn.ac.in/namakkal" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            name: "JKKN College of Nursing and Research",
            alternateName: [
              "Sresakthimayeil Institute of Nursing & Research",
              "Sresakthimayeil Institute of Nursing and Research",
            ],
            url: "https://nursing.sresakthimayeil.jkkn.ac.in/",
            telephone: "+919345855001",
            email: "nursing@jkkn.ac.in",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Natarajapuram, NH-544",
              addressLocality: "Komarapalayam",
              addressRegion: "Tamil Nadu",
              postalCode: "638183",
              addressCountry: "IN",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 11.4433168,
              longitude: 77.7315664,
            },
            areaServed: {
              "@type": "City",
              name: "Namakkal",
              sameAs: "https://en.wikipedia.org/wiki/Namakkal",
            },
            parentOrganization: {
              "@type": "Organization",
              name: "JKKN Institutions",
              url: "https://jkkn.ac.in/",
            },
          }),
        }}
      />

      <main>
        {/* ── Hero Section ─────────────────────────────────────────── */}
        <section className="bg-gradient-to-br from-[#006837] via-[#002309] to-[#002309] py-12 sm:py-16 md:py-20 px-4 text-center">
          <div className="max-w-3xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full mb-5 sm:mb-6">
              <AcademicCapIcon className="w-5 h-5 text-white" />
              <span className="text-white text-xs sm:text-sm font-medium">
                NAAC Accredited (B++) · INC Approved • Admissions Open
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-5 leading-tight">
              Nursing Colleges in{" "}
              <span className="text-[#FBFBEE]">Namakkal District</span>
            </h1>

            {/* Description */}
            <p className="text-white/80 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-7 sm:mb-8 leading-relaxed px-2">
              JKKN College of Nursing and Research, listed by The Tamil Nadu Dr. M.G.R. Medical University as Sresakthimayeil Institute of Nursing &amp; Research (code {JKKN_CODE}), is an INC-approved college in Komarapalayam, Namakkal district. It offers B.Sc, Post Basic B.Sc and M.Sc Nursing, with clinical postings at four hospitals including Government Headquarters Hospital, Erode.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-sm sm:max-w-lg mx-auto mb-7 sm:mb-8">
              {[
                { value: "98%", label: "PLACEMENTS 2024-25" },
                { value: "₹3.6", label: "LPA MEDIAN (NIRF)" },
                { value: "62 km", label: "FROM NAMAKKAL" },
                { value: "3", label: "PROGRAMMES" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-2 sm:p-3 md:p-4 text-center"
                >
                  <div className="text-white font-bold text-sm sm:text-lg md:text-xl lg:text-2xl leading-tight">
                    {stat.value}
                  </div>
                  <div className="text-white/60 text-[8px] sm:text-[10px] md:text-xs mt-1 leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <a
                href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=nursing.sresakthimayeil.jkkn.ac.in&utm_campaign=city-namakkal"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#7cb983] hover:bg-[#6ba872] text-white font-bold px-7 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all duration-300 text-sm sm:text-base"
              >
                Apply Now — 2026-27
              </a>
              <a
                href="tel:+919345855001"
                className="w-full sm:w-auto bg-[#7cb983] hover:bg-[#6ba872] text-white font-bold px-7 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <PhoneIcon className="w-5 h-5" />
                Call Us: +91 93458 55001
              </a>
            </div>
          </div>
        </section>

        {/* ── Trust Badges Bar ──────────────────────────────────────── */}
        <section className="bg-[#FBFBEE] py-3 sm:py-4 px-4 border-b border-gray-100">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
            <div className="flex items-center gap-2.5">
              <span className="bg-[#7cb983]/20 text-[#006837] font-bold text-xs sm:text-sm px-3 sm:px-4 py-1.5 rounded-full">
                ✓ NAAC Accredited (B++)
              </span>
              <span className="bg-[#7cb983]/20 text-[#006837] font-bold text-xs sm:text-sm px-3 sm:px-4 py-1.5 rounded-full">
                ✓ INC Approved
              </span>
            </div>
            <div className="hidden sm:block w-px h-7 bg-gray-200 flex-shrink-0"></div>
            <p className="text-gray-500 text-xs sm:text-sm text-center sm:text-left">
              Affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai
            </p>
          </div>
        </section>

        {/* ── Enquiry box (lead option, 2026-11-06): before this the page had no form at all ── */}
        <div className="bg-[#FBFBEE] px-4 py-1">
          <BlogEnquiryBox sourcePage="city-namakkal-top" />
        </div>

        {/* ── Campus Image ──────────────────────────────────────────── */}
        <section className="bg-[#FBFBEE] pt-8 sm:pt-12 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="rounded-2xl overflow-hidden shadow-md">
              <Image
                src="/images/jkkn_campus.webp"
                alt="JKKN College of Nursing and Research campus in Komarapalayam, Namakkal district"
                width={1200}
                height={500}
                className="w-full h-48 sm:h-64 md:h-80 object-cover"
                priority
              />
            </div>
          </div>
        </section>

        {/* ── Distance Card ─────────────────────────────────────────── */}
        <section className="bg-[#FBFBEE] py-8 sm:py-12 px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="flex flex-col sm:flex-row items-center">
                <div className="flex-1 p-5 sm:p-7 md:p-8">
                  <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
                    <div className="text-5xl sm:text-6xl font-bold text-[#006837] leading-none flex-shrink-0">
                      62<span className="text-2xl sm:text-3xl font-bold">km</span>
                    </div>
                    <div>
                      <h2 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-1">
                        From Namakkal to JKKN Nursing
                      </h2>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        About 1 to 1.5 hours by road from Namakkal town, via Tiruchengode
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-4 sm:p-6 sm:border-l border-t sm:border-t-0 border-gray-100 w-full sm:w-auto flex justify-center">
                  <a
                    href="https://maps.app.goo.gl/MxwMXKSfVURFoidp8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#006837] hover:bg-[#6ba872] text-white font-semibold px-6 py-4 rounded-xl transition-colors flex flex-col items-center gap-1.5 min-w-[120px] text-center"
                  >
                    <MapPinIcon className="w-5 h-5 text-white" />
                    <span className="text-sm">View on Map</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Nursing Education in Namakkal ────────────────────────── */}
        <section className="bg-[#FBFBEE] py-12 sm:py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight text-center">
              Nursing Education Landscape in Namakkal District
            </h2>
            <div className="prose prose-gray max-w-none text-gray-600 text-sm sm:text-base leading-relaxed space-y-4">
              {/* N-12. City-specific and TRUE. Measured 2026-08-27: the five bespoke city
                  pages were 89.3-93.9%% pairwise character-identical, which is the doorway
                  pattern this task warns about - and N-06 raised it by shipping one fees
                  block to all of them. Every fact here is checkable from the campus address
                  on this page's own footer (NH-544, Komarapalayam TK, Namakkal DT) and the
                  distance already published above. NO travel times and NO bus routes: the
                  /transport page publishes 203 words and no route list, so anything beyond
                  distance would be invented. Erode is deliberately NOT given one of these -
                  it holds live desktop #1 and is left alone. */}
              <p>
                Namakkal learners are applying inside their own district. The JKKN campus is in Komarapalayam taluk, Namakkal district, 62 km away - so a Namakkal applicant is not changing district for admission, and the hostel-or-commute question that every other town has to settle does not arise.
              </p>
              <p>
                Namakkal district, known for its poultry industry, transport sector, and the iconic Namakkal Fort, is rapidly growing as an educational destination in Tamil Nadu. With JKKN Institutions headquartered in Komarapalayam — just 62 km from Namakkal city — learners have direct access to one of the region&apos;s most comprehensive educational campuses.
              </p>
              <p>
                For learners looking for a <strong>nursing college in Namakkal</strong>, JKKN College of Nursing and Research is an INC-approved institution inside the district. Located right within the Namakkal district at Komarapalayam, it eliminates the need to travel to Salem, Erode, or Coimbatore for quality nursing education.
              </p>
              <p>
                What JKKN brings to the <strong>Namakkal nursing college list</strong> is clinical training at four affiliated hospitals in Erode - Government Headquarters Hospital, Erode Medical Centre, Erode Emergency Care Hospital and Senthil Multi Speciality Hospital. The institute is approved by the Indian Nursing Council (INC) and affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai. It is accredited by NAAC with a B++ grade (CGPA 2.79, first cycle, declared 5 September 2024) - see the <a href="/naac" className="text-[#006837] font-semibold hover:underline">NAAC page</a>.
              </p>
              <p>
                Looking for the college itself rather than a district list? <a href="/" className="text-[#006837] font-semibold hover:underline">JKKN College of Nursing and Research</a> has the full course, fee and admission details on its main page.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <div className="flex-1 rounded-xl overflow-hidden">
                  <Image
                    src="/images/Clinical_HospitalFacilities-1.webp"
                    alt="Hospital clinical training for JKKN College of Nursing and Research learners"
                    width={600}
                    height={300}
                    className="w-full h-40 sm:h-48 object-cover rounded-xl"
                  />
                </div>
                <div className="flex-1 rounded-xl overflow-hidden">
                  <Image
                    src="/images/Simulation-lab-image.webp"
                    alt="Nursing simulation lab at JKKN College of Nursing and Research Namakkal"
                    width={600}
                    height={300}
                    className="w-full h-40 sm:h-48 object-cover rounded-xl"
                  />
                </div>
              </div>
              <p>
                Namakkal learners reach JKKN in roughly 1 to 1.5 hours by road via Tiruchengode, about 62 km from Namakkal town. JKKN reported a 98% placement rate (2024-25: 58 of 59 graduates placed, NIRF 2026), and hostel accommodation is available for learners who prefer to stay on campus.
              </p>
            </div>
          </div>
        </section>

        {/* ── JKKN facts for Namakkal applicants ─────────────────────── */}
        {/* Sits above the district list so a parent who came for "the list" sees JKKN's
            measured facts first. No Google rating on purpose - it changes daily and would go
            stale on the page. The university code line bridges the brand to the legal name
            the TNMGRMU list uses, because the list below never says "JKKN". */}
        <section className="bg-white pt-12 sm:pt-16 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="rounded-2xl border border-[#7cb983]/40 bg-[#FBFBEE] p-5 sm:p-7">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                JKKN College of Nursing and Research: Facts for Namakkal Applicants
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm sm:text-base">
                <div>
                  <dt className="text-xs uppercase tracking-wide text-gray-500">Location</dt>
                  <dd className="text-gray-900">Komarapalayam, Namakkal district. About 62 km from Namakkal town by road via Tiruchengode</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-gray-500">University list</dt>
                  <dd className="text-gray-900">TNMGRMU institution code {JKKN_CODE}, listed as Sresakthimayeil Institute of Nursing &amp; Research</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-gray-500">B.Sc Nursing seats</dt>
                  <dd className="text-gray-900">60 sanctioned seats</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-gray-500">Approval</dt>
                  <dd className="text-gray-900">Approved by the Indian Nursing Council (INC)</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs uppercase tracking-wide text-gray-500">NAAC</dt>
                  <dd className="text-gray-900">Accredited, grade B++ (CGPA 2.79), first cycle, declared 5 September 2024</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs uppercase tracking-wide text-gray-500">Placement</dt>
                  <dd className="text-gray-900">98%: 58 of 59 graduates placed in 2024-25 (NIRF 2026)</dd>
                </div>
              </dl>
              <p className="text-xs text-gray-500 mt-4">
                Seats and code: {TN_SOURCE.label}. NAAC: NAAC list of institutions with valid accreditation as on 14-08-2025. Placement: NIRF 2026 data submitted by the college.
              </p>
            </div>

            {/* S6 draft #1, Change B. ChatGPT names a rival first for "clinical postings across
                multiple hospitals", and this page had no quotable hospital list. The four names
                are the college's own /clinical-hospital page; the community postings are left out
                because /clinical-hospital and /community-facilities name different places. */}
            <div className="rounded-2xl border border-[#7cb983]/40 bg-[#FBFBEE] p-5 sm:p-7 mt-5">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                Clinical Postings: Where You Train
              </h2>
              <dl className="grid grid-cols-1 gap-y-3 text-sm sm:text-base">
                <div>
                  <dt className="text-xs uppercase tracking-wide text-gray-500">Affiliated hospitals</dt>
                  <dd className="text-gray-900">Government Headquarters Hospital, Erode &middot; Erode Medical Centre &middot; Erode Emergency Care Hospital &middot; Senthil Multi Speciality Hospital</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-gray-500">Programmes</dt>
                  <dd className="text-gray-900">3 programmes, 135 seats: B.Sc Nursing 60, Post Basic B.Sc Nursing 50, M.Sc Nursing 25 (Medical-Surgical, Child Health, Community Health, Obstetrics &amp; Gynaecological, Mental Health)</dd>
                </div>
              </dl>
              <p className="text-xs text-gray-500 mt-4">
                Source: the college&apos;s <a href="/clinical-hospital" className="text-[#006837] font-semibold hover:underline">Clinical / Hospital Facilities</a> page and course pages.
              </p>
            </div>
          </div>
        </section>

        {/* ── B.Sc Nursing Colleges in Namakkal District ─────────────── */}
        {/* ownDistrict: Komarapalayam IS in Namakkal district, so JKKN is one of the 12
            rows here - the opposite of /salem and /erode, where the same component runs
            with the flag off and JKKN is deliberately not in the table. "namakkal nursing
            college list" is the biggest Namakkal query at 129 impressions, 120 of them
            landing on this page at position 7.5, and until now the page had no list. */}
        <DistrictCollegeList
          list={NAMAKKAL_BSCN}
          distanceKm={62}
          viaRoad="by road via Tiruchengode"
          ownDistrict
        />

        {/* ── Which is the best nursing college in Namakkal? ─────────── */}
        <BestCollegeAnswer list={NAMAKKAL_BSCN} distanceKm={62} ownDistrict />

        {/* ── Why Choose Section ────────────────────────────────────── */}
        <section className="bg-[#FBFBEE] py-12 sm:py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                Why Namakkal Learners Choose JKKN
              </h2>
              <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed px-2">
                JKKN offers INC approval, NAAC accreditation with a B++ grade, clinical postings at four affiliated hospitals in Erode, and a 98% placement rate (2024-25: 58 of 59 graduates placed, NIRF 2026). The campus is in Komarapalayam, Namakkal district, about 62 km from Namakkal town by road via Tiruchengode.
              </p>
              <div className="w-12 h-1 bg-[#7cb983] rounded mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {whyChooseItems.map((item) => (
                <div
                  key={item.title}
                  className="bg-gray-50 rounded-2xl p-5 sm:p-6 hover:shadow-md transition-all duration-200"
                >
                  <div className="text-3xl sm:text-4xl mb-3">{item.icon}</div>
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Programmes Offered ────────────────────────────────────── */}
        <section className="bg-[#FBFBEE] py-12 sm:py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Nursing Courses Available in Namakkal
              </h2>
              <p className="text-gray-500 text-sm sm:text-base">
                Choose the right programme for your career goals
              </p>
              <div className="w-12 h-1 bg-[#7cb983] rounded mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {programmes.map((prog) => (
                <div
                  key={prog.title}
                  className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
                >
                  <div className="text-3xl mb-3">{prog.icon}</div>
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-4 leading-snug">
                    {prog.title}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Duration</span>
                      <span className="font-semibold text-gray-800">{prog.duration}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Level</span>
                      <span className="font-semibold text-gray-800">{prog.level}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Intake</span>
                      <span className="font-semibold text-gray-800">{prog.intake}</span>
                    </div>
                  </div>

                  <hr className="border-gray-100 mb-4" />

                  <p className="text-gray-400 text-xs sm:text-sm mb-5 flex-1">
                    {prog.eligibility}
                  </p>

                  <div className="space-y-2">
                    <a
                      href={prog.href}
                      className="block w-full text-center bg-[#006837] text-white font-semibold px-3 py-2.5 rounded-xl hover:bg-[#095d36] transition-colors text-xs sm:text-sm"
                    >
                      Learn More →
                    </a>
                    <a
                      href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=nursing.sresakthimayeil.jkkn.ac.in&utm_campaign=city-namakkal"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center border-2 border-[#7cb983]/50 text-[#006837] font-semibold px-3 py-2.5 rounded-xl hover:bg-[#7cb983]/10 transition-colors text-xs sm:text-sm"
                    >
                      Enquire Now
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CityFeesEligibility cityName="Namakkal" />

        {/* ── Placement Highlights ──────────────────────────────────── */}
        <section className="bg-[#FBFBEE] py-12 sm:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Placement Highlights
              </h2>
              <p className="text-gray-500 text-sm sm:text-base">
                Our placement cell connects you with India&apos;s top employers
              </p>
              <div className="w-12 h-1 bg-[#7cb983] rounded mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10">
              {placementStats.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-gray-100 rounded-2xl p-4 sm:p-6 text-center"
                >
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#006837] mb-2 leading-tight">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-[10px] sm:text-xs font-medium tracking-wide">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <p className="text-gray-400 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-4">
                WHERE NURSING GRADUATES WORK
              </p>
              <div className="flex flex-wrap gap-2 sm:gap-3 justify-center mb-6">
                {[
                  "Multi-specialty hospitals",
                  "Government hospitals",
                  "Nursing colleges",
                  "Abroad, after licensure",
                ].map((company) => (
                  <span
                    key={company}
                    className="border border-gray-200 text-gray-600 text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full"
                  >
                    {company}
                  </span>
                ))}
              </div>
              <a
                href="/placement"
                className="inline-block text-[#006837] font-semibold text-sm hover:underline"
              >
                View All Placement Details →
              </a>
            </div>
          </div>
        </section>

        {/* ── How to Reach ──────────────────────────────────────────── */}
        <section className="bg-[#FBFBEE] py-12 sm:py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                How to Reach from Namakkal
              </h2>
              <p className="text-gray-500 text-sm sm:text-base">
                Multiple transport options to get to campus easily
              </p>
              <div className="w-12 h-1 bg-[#7cb983] rounded mx-auto mt-4"></div>
            </div>

            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-[#006837] p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <MapPinIcon className="w-6 h-6 text-white flex-shrink-0" />
                  <div>
                    <h3 className="text-white font-bold text-base sm:text-lg md:text-xl">
                      Namakkal → JKKN Nursing Campus
                    </h3>
                    <p className="text-white/70 text-xs sm:text-sm mt-0.5">62 km • about 1 to 1.5 hours
                    </p>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-gray-50">
                {reachItems.map((item) => (
                  <div key={item.label} className="flex items-start gap-4 p-4 sm:p-5 md:p-6">
                    <div className="w-9 h-9 sm:w-11 sm:h-11 bg-[#7cb983]/10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg sm:text-xl">
                      {item.emoji}
                    </div>
                    <div>
                      <p className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                        {item.label}
                      </p>
                      <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Campus & Facilities ───────────────────────────────────── */}
        <section className="bg-[#FBFBEE] py-12 sm:py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Campus &amp; Facilities
              </h2>
              <p className="text-gray-500 text-sm sm:text-base">
                Labs, learning commons, hostel, transport and sports on one campus
              </p>
              <div className="w-12 h-1 bg-[#7cb983] rounded mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {facilities.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  className="flex items-start gap-3 p-4 sm:p-5 bg-gray-50 rounded-2xl hover:shadow-sm transition-all duration-200"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 bg-[#7cb983]/10 rounded-xl flex items-center justify-center flex-shrink-0 text-xl">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm mb-1">{item.title}</h3>
                    <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── Student Success & Alumni ────────────────────────────────── */}
        <section className="bg-[#FBFBEE] py-12 sm:py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                JKKN Nursing Graduate Success
              </h2>
              <p className="text-gray-500 text-sm sm:text-base">
                Our track record speaks for itself
              </p>
              <div className="w-12 h-1 bg-[#7cb983] rounded mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm text-center">
                <div className="text-3xl sm:text-4xl font-bold text-[#006837] mb-2">98%</div>
                <div className="text-gray-500 text-sm sm:text-base font-medium">Placement Rate (2024-25)</div>
                <p className="text-gray-400 text-xs mt-2">58 of 59 graduates placed (NIRF 2026)</p>
              </div>

              <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm text-center">
                <div className="text-3xl sm:text-4xl font-bold text-[#006837] mb-2">₹3.6 LPA</div>
                <div className="text-gray-500 text-sm sm:text-base font-medium">Median Salary</div>
                <p className="text-gray-400 text-xs mt-2">2024-25 B.Sc Nursing graduates, as filed in NIRF 2026</p>
              </div>

              <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm text-center">
                <div className="text-3xl sm:text-4xl font-bold text-[#006837] mb-2">4</div>
                <div className="text-gray-500 text-sm sm:text-base font-medium">Affiliated Hospitals</div>
                <p className="text-gray-400 text-xs mt-2">Clinical postings in Erode, including Government Headquarters Hospital</p>
              </div>

              <div className="bg-[#006837] rounded-2xl p-5 sm:p-6 shadow-sm text-center flex flex-col justify-center">
                <div className="text-white font-bold text-base sm:text-lg mb-2">Are You a JKKN Alumni?</div>
                <p className="text-white/70 text-xs sm:text-sm mb-4">Share your experience and inspire future nursing learners from Namakkal</p>
                <a
                  href="/contact"
                  className="inline-block bg-white text-[#006837] font-semibold px-5 py-2.5 rounded-full text-sm hover:bg-gray-100 transition-colors"
                >
                  Share Your Story
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ Section ───────────────────────────────────────────── */}
        <section className="bg-[#FBFBEE] py-12 sm:py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Frequently Asked Questions
              </h2>
              <p className="text-[#006837] text-sm sm:text-base font-medium">
                Nursing College in Namakkal — Your Questions Answered
              </p>
              <div className="w-12 h-1 bg-[#7cb983] rounded mx-auto mt-4"></div>
            </div>

            <CityFaqAccordion faqs={faqs} />
          </div>
        </section>

        {/* ── Explore More Cities ───────────────────────────────────── */}
        <section className="bg-[#FBFBEE] py-12 sm:py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8 sm:mb-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Explore More Cities
              </h2>
              <p className="text-gray-500 text-sm sm:text-base">
                Find your route to the JKKN campus from your city
              </p>
              <p className="text-gray-600 text-sm sm:text-base mt-2">
                Or see <a href="/nursing-colleges-in-tamil-nadu" className="text-[#006837] font-semibold hover:underline">all 288 B.Sc Nursing colleges in Tamil Nadu</a>, district by district.
              </p>
              <div className="w-12 h-1 bg-[#7cb983] rounded mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-8">
              {cities.map((city) => (
                <a
                  key={city.name}
                  href={city.href}
                  className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-3"
                >
                  <span className="text-2xl flex-shrink-0">{city.icon}</span>
                  <span className="font-bold text-gray-900 text-sm sm:text-base flex-1">
                    {city.name}
                  </span>
                  <span className="text-gray-400 text-xs sm:text-sm whitespace-nowrap">
                    {city.distance}
                  </span>
                </a>
              ))}
            </div>

            <div className="text-center">
              <a
                href="/?section=programs"
                className="inline-block bg-[#7cb983] hover:bg-[#6ba872] text-white font-bold px-8 py-4 rounded-full transition-all duration-300 text-sm sm:text-base"
              >
                View All Programmes
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer hideLifeAtJKKN />

      <ScrollToTop />
    </div>
  );
}
