"use client";

import BrochureWhatsAppLink from "@/components/lead/BrochureWhatsAppLink";
import BlogEnquiryBox from "@/components/lead/BlogEnquiryBox";
import { DEFAULT_PROGRAMME_BY_COURSE_KEY } from "@/lib/nursing-programmes";
import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import Image from "next/image";
import { PB_COLLEGES, PB_SOURCE, PB_TOTALS } from "@/data/tn-post-basic-colleges-2023-24";
import {
  CheckCircleIcon,
  ClockIcon,
  AcademicCapIcon,
  UserGroupIcon,
  CalendarIcon,
  BeakerIcon,
  BuildingLibraryIcon,
  ComputerDesktopIcon,
  HomeModernIcon,
  BriefcaseIcon,
  GlobeAltIcon,
  BookOpenIcon,
  CurrencyDollarIcon,
  ChevronDownIcon
} from "@heroicons/react/24/outline";

export default function PBScNursing() {
  const [activeYear, setActiveYear] = useState<"first" | "second">("first");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": "https://nursing.sresakthimayeil.jkkn.ac.in/pbsc-nursing#course",
    "name": "Post Basic Bachelor of Science in Nursing (Post Basic B.Sc Nursing)",
    "description": "2-year Post Basic B.Sc Nursing program for GNM diploma holders with clinical postings at affiliated hospitals. INC approved, affiliated with Tamil Nadu Dr. M.G.R. Medical University.",
    "url": "https://nursing.sresakthimayeil.jkkn.ac.in/pbsc-nursing",
    "provider": {
      "@type": "EducationalOrganization",
      "@id": "https://nursing.sresakthimayeil.jkkn.ac.in/#organization",
      "name": "JKKN College of Nursing and Research",
      "url": "https://nursing.sresakthimayeil.jkkn.ac.in/"
    },
    "timeRequired": "P2Y",
    "educationalCredentialAwarded": "Post Basic B.Sc Nursing Degree",
    "occupationalCredentialAwarded": "Registered Nurse (RN)",
    "coursePrerequisites": "GNM Diploma with minimum 50% marks, valid TNNMC registration",
    "inLanguage": "en",
    "isAccessibleForFree": false,
    // price/priceCurrency removed 2026-09-18. This page asserted Rs 65,000 to crawlers while
    // showing the visitor NO fee at all - its visible text carries only a "Fee Structure" nav
    // link and the words "pay the prescribed admission fee". Structured data must not state what
    // the page does not show; it is the same defect class as the FAQ answers that were in the
    // JSON-LD but never in the DOM. It was also the ONLY course page asserting a numeric price -
    // /admissions/*, every course-msc-* page and CourseAdmissionDetail all carry a price-free
    // Offer. The figure itself is not in dispute (Rs 65,000 MQ, as the homepage OfferCatalog and
    // /fee-structure give it); if it should be advertised here, add it to the PAGE and the schema
    // can quote it again.
    // validThrough was 2026-08-31 - already expired at audit time, which tells Google the offer
    // has ended. Moved to the end of the 2026-27 admission cycle.
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "category": "Government Quota / Management Quota",
      "validFrom": "2026-03-01",
      "validThrough": "2026-12-31",
      "url": "https://www.jkkn.ai/apply/jkkn-admission-2026"
    },
    "hasCourseInstance": {
      "@type": "CourseInstance",
      "courseMode": "Onsite",
      "courseWorkload": "PT40H",
      "startDate": "2026-08-01",
      "endDate": "2028-06-30",
      "location": {
        "@type": "Place",
        "name": "JKKN College of Nursing and Research Campus",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Natarajapuram, NH-544",
          "addressLocality": "Komarapalayam",
          "addressRegion": "Tamil Nadu",
          "postalCode": "638183",
          "addressCountry": "IN"
        }
      }
    }
  };

  // FAQ answers are always mounted and toggled with `hidden`. They were conditionally
  // mounted, so all 8 answers declared in faqSchema below were absent from the DOM.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Is Post B.Sc Nursing the same as Post Basic B.Sc Nursing?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Post B.Sc Nursing, Post Basic B.Sc Nursing and P.B.B.Sc Nursing are names for the same 2-year degree for GNM diploma holders who are registered nurses. At JKKN College of Nursing and Research it has 50 sanctioned seats in the university's 2023-24 list."
        }
      },
      {
        "@type": "Question",
        "name": "What is the duration of the Post Basic B.Sc Nursing course?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Post Basic B.Sc Nursing programme is a 2-year full-time undergraduate course designed specifically for registered nurses who hold a GNM diploma. This accelerated programme allows working nurses to upgrade their qualification while building on their existing clinical experience."
        }
      },
      {
        "@type": "Question",
        "name": "What are the eligibility criteria for Post Basic B.Sc Nursing?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Candidates must have passed GNM (General Nursing and Midwifery) from a recognised institution with minimum 50% aggregate marks. They must be registered with the State Nursing Council and have completed minimum 2 years of clinical experience after GNM. No upper age limit, but candidates above 45 may require special approval."
        }
      },
      {
        "@type": "Question",
        "name": "Is NEET required for Post Basic B.Sc Nursing admission?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No, NEET is not required for Post Basic B.Sc Nursing admission. Admission is based on merit in the GNM qualifying examination and an entrance test/interview conducted by the institution or state counselling authority."
        }
      },
      {
        "@type": "Question",
        "name": "What is the difference between B.Sc Nursing and Post Basic B.Sc Nursing?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "B.Sc Nursing is a 4-year undergraduate programme for 10+2 learners, while Post Basic B.Sc Nursing is a 2-year programme exclusively for GNM diploma holders with clinical experience. Both degrees have equal value for career advancement, higher studies, and international opportunities."
        }
      },
      {
        "@type": "Question",
        "name": "Can I pursue M.Sc Nursing after Post Basic B.Sc Nursing?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, after completing Post Basic B.Sc Nursing and one year of clinical experience, you are eligible to pursue M.Sc Nursing in various specialities such as Medical-Surgical Nursing, Paediatric Nursing, Psychiatric Nursing, Community Health Nursing, OBG Nursing, and more."
        }
      },
      {
        "@type": "Question",
        "name": "Is the Post Basic B.Sc Nursing degree recognised internationally?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Post Basic B.Sc Nursing from INC-approved colleges is recognised internationally. Graduates can apply for nursing positions in UK, USA, Australia, Canada, and Gulf countries after clearing their respective licensing examinations like NCLEX-RN, CBT, etc."
        }
      },
      {
        "@type": "Question",
        "name": "Does the college provide hostel accommodation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, JKKN College of Nursing and Research provides separate, well-furnished hostel facilities for both male and female learners with 24/7 security, mess, Wi-Fi connectivity, and recreational areas. Hostel accommodation is optional and available on first-come-first-served basis."
        }
      },
      {
        "@type": "Question",
        "name": "Can I continue working while pursuing Post Basic B.Sc Nursing?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "While Post Basic B.Sc Nursing is a full-time programme, the schedule is designed considering that most candidates are working nurses. However, regular attendance is mandatory as per INC norms. Many employers support nurses pursuing higher education with flexible duty arrangements."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />
      <BreadcrumbSchema items={[
        { name: 'JKKN Institutions', url: 'https://jkkn.ac.in/' },
        { name: 'Nursing College', url: 'https://nursing.sresakthimayeil.jkkn.ac.in/' },
        { name: 'Post Basic B.Sc Nursing', url: 'https://nursing.sresakthimayeil.jkkn.ac.in/pbsc-nursing' },
      ]} />
      <main className="bg-[#FBFBEE]">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#006837] to-[#002309] text-white py-16 md:py-24">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Left Content */}
              <div>
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-gray-700/50 text-white px-4 py-2 rounded-full mb-6">
                  <CheckCircleIcon className="w-5 h-5 text-[#7cb983]" />
                  <span className="text-sm font-medium"><a href="https://www.indiannursingcouncil.org/" target="_blank" rel="noopener noreferrer" className="hover:underline">INC</a> Approved | <a href="https://www.tnmgrmu.ac.in/" target="_blank" rel="noopener noreferrer" className="hover:underline">TNMGRMU</a> Affiliated | <a href="https://www.naac.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:underline">NAAC</a> Accredited (B++)</span>
                </div>

                {/* Main Heading */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                  Post Basic B.Sc in{" "}
                  <span className="text-[#7cb983]">Nursing</span>{" "}
                  (Post B.Sc / P.B.B.Sc Nursing)
                </h1>

                <p className="text-sm text-gray-300 mb-4">Last updated: March 19, 2026</p>

                <div className="bg-white/10 border-l-4 border-[#7cb983] p-4 mb-8 rounded-r-lg">
                  <p className="font-semibold text-[#7cb983] mb-1">Quick Summary</p>
                  <p className="text-gray-200 text-sm">JKKN College of Nursing and Research offers a 2-year INC-approved Post Basic B.Sc Nursing program for registered GNM diploma holders, affiliated to Tamil Nadu Dr. M.G.R. Medical University. Upgrade your diploma to a degree with clinical training at four affiliated hospitals in Erode.</p>
                </div>

                {/* B.Sc only, and labelled - the Post Basic B.Sc affiliated list is a separate
                    university document we have not read. */}
                <p className="text-gray-300 text-sm mb-8">
                  Comparing colleges across the state?{" "}
                  <a
                    href="/nursing-colleges-in-tamil-nadu"
                    className="text-[#7cb983] font-semibold hover:underline"
                  >
                    All 288 B.Sc Nursing colleges in Tamil Nadu, district by district
                  </a>{" "}
                  — from the university&apos;s own affiliated list for 2026-27. The Post Basic
                  B.Sc list is published separately by the university.
                </p>

                {/* Description */}
                <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
                  Elevate your nursing career from diploma to degree. The 2-year Post Basic B.Sc Nursing programme at JKKN is specially designed for registered GNM nurses to upgrade their qualification, expand career opportunities, and pursue higher education in nursing.
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap gap-4 mb-12">
                  <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=nursing.sresakthimayeil.jkkn.ac.in&utm_campaign=pbsc-nursing" target="_blank" rel="noopener noreferrer" className="bg-[#7cb983] hover:bg-[#6ba872] text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2">
                    Apply Now
                    <span>→</span>
                  </a>
                  <button
                    onClick={() => {
                      document.getElementById("programme-curriculum")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="border-2 border-white text-white hover:bg-white hover:text-[#006837] font-semibold px-8 py-4 rounded-lg transition-all duration-300"
                  >
                    View Curriculum
                  </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
                  <div>
                    <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#7cb983] mb-1">2</div>
                    <div className="text-xs sm:text-sm text-gray-300">Year Program</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#7cb983] mb-1">50</div>
                    <div className="text-xs sm:text-sm text-gray-300">Seats Available</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#7cb983] mb-1">INC</div>
                    <div className="text-xs sm:text-sm text-gray-300">Approved</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#7cb983] mb-1">No</div>
                    <div className="text-xs sm:text-sm text-gray-300">NEET Required</div>
                  </div>
                </div>
              </div>

              {/* Right Content - Post Basic Nursing Learners */}
              <div className="relative rounded-2xl overflow-hidden min-h-[400px]">
                <Image
                  src="/images/NURSING%20COLLEGE/DSC_0380.webp"
                  alt="Post Basic BSc Nursing students in practical lab session at JKKN College of Nursing and Research"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Enquiry box (lead option, 2026-11-06): before this the page had no form at all */}
        <div className="bg-[#FBFBEE] px-4 py-1">
          <BlogEnquiryBox sourcePage="pbsc-nursing-top" programmeId={DEFAULT_PROGRAMME_BY_COURSE_KEY.pbsc} title="Get Post Basic B.Sc Nursing Fee & Admission Details" />
        </div>

        {/* Programme Overview Section */}
        <section className="py-16 md:py-24 bg-[#FBFBEE]">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left - Image */}
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden min-h-[400px]">
                  <Image
                    src="/images/NURSING%20COLLEGE/IMG_1550.webp"
                    alt="Post Basic BSc Nursing students in clinical skills demonstration at JKKN College of Nursing and Research"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Right - Content */}
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#006837] mb-6">
                  What is Post Basic B.Sc Nursing?
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  The Post Basic Bachelor of Science in Nursing (P.B. B.Sc Nursing) is a 2-year undergraduate degree programme exclusively designed for registered nurses who have completed their GNM (General Nursing and Midwifery) diploma. This bridge programme enables working nurses to upgrade their qualification to a bachelor's degree level.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                  At JKKN College of Nursing and Research, the valuable clinical experience that GNM nurses bring is fully recognised. The learning framework builds upon this foundation, focusing on advanced nursing concepts, research methodology, leadership skills, and specialized clinical competencies that prepare you for enhanced roles in healthcare.
                </p>

                {/* Features List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircleIcon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <span className="text-gray-700">INC Approved Curriculum</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircleIcon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Experienced Senior Learners</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircleIcon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Flexible Schedule for Working Nurses</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircleIcon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <span className="text-gray-700">No NEET Requirement</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircleIcon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <span className="text-gray-700">M.Sc Nursing Eligibility</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircleIcon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Career Advancement Support</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Advantages Section */}
        <section className="py-16 md:py-24 bg-[#FBFBEE]">
          <div className="container-custom">
            <div className="text-center mb-12">
              <p className="text-[#7cb983] font-semibold text-sm uppercase tracking-wider mb-3">
                WHY UPGRADE?
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#006837] mb-4">
                Advantages of Post Basic B.Sc Nursing
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Discover why thousands of GNM nurses choose to upgrade their qualification through Post Basic B.Sc Nursing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Card 1 - Degree Recognition */}
              <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300 text-center">
                <div className="bg-[#7cb983]/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <AcademicCapIcon className="w-10 h-10 text-[#7cb983]" />
                </div>
                <h3 className="text-xl font-bold text-[#006837] mb-4">Degree Recognition</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Earn a bachelor's degree equivalent to regular B.Sc Nursing for career advancement.
                </p>
              </div>

              {/* Card 2 - Higher Salary */}
              <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300 text-center">
                <div className="bg-[#7cb983]/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <CurrencyDollarIcon className="w-10 h-10 text-[#7cb983]" />
                </div>
                <h3 className="text-xl font-bold text-[#006837] mb-4">Higher Salary</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  A B.Sc degree opens senior staff, supervisory and teaching roles that a diploma alone does not.
                </p>
              </div>

              {/* Card 3 - Global Opportunities */}
              <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300 text-center">
                <div className="bg-[#7cb983]/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <GlobeAltIcon className="w-10 h-10 text-[#7cb983]" />
                </div>
                <h3 className="text-xl font-bold text-[#006837] mb-4">Global Opportunities</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Open doors to international nursing careers in UK, USA, Australia, Canada, and Gulf nations.
                </p>
              </div>

              {/* Card 4 - Higher Education */}
              <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300 text-center">
                <div className="bg-[#7cb983]/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <BookOpenIcon className="w-10 h-10 text-[#7cb983]" />
                </div>
                <h3 className="text-xl font-bold text-[#006837] mb-4">Higher Education</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Become eligible for M.Sc Nursing, PhD, and nursing educator positions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Facts Section */}
        <section className="py-16 md:py-24 bg-[#FBFBEE]">
          <div className="container-custom">
            <div className="text-center mb-12">
              <p className="text-[#7cb983] font-semibold text-sm uppercase tracking-wider mb-3">
                QUICK FACTS
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#006837] mb-4">
                Programme Information at a Glance
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Essential details about the Post Basic B.Sc Nursing programme to help you make an informed decision.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Card 1 */}
              <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <ClockIcon className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-gray-600 text-sm mb-3">Programme Duration</h3>
                <p className="text-2xl md:text-3xl font-bold text-[#006837] mb-3">2 Years</p>
                <p className="text-gray-600 text-sm">
                  Full-time undergraduate programme designed for working GNM nurses.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <AcademicCapIcon className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-gray-600 text-sm mb-3">Degree Awarded</h3>
                <p className="text-2xl md:text-3xl font-bold text-[#006837] mb-3">P.B.B.Sc Nursing</p>
                <p className="text-gray-600 text-sm">
                  Bachelor of Science in Nursing (Post Basic) from TNMGRMU, Chennai.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <UserGroupIcon className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-gray-600 text-sm mb-3">Annual Intake</h3>
                <p className="text-2xl md:text-3xl font-bold text-[#006837] mb-3">50 Seats</p>
                <p className="text-gray-600 text-sm">
                  Limited seats to ensure personalised attention for every Learner.
                </p>
              </div>

              {/* Card 4 */}
              <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <CalendarIcon className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-gray-600 text-sm mb-3">Academic Session</h3>
                <p className="text-2xl md:text-3xl font-bold text-[#006837] mb-3">August</p>
                <p className="text-gray-600 text-sm">
                  New academic session begins every August. Applications open from April.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Comparison Table Section */}
        <section className="py-16 md:py-24 bg-[#FBFBEE]">
          <div className="container-custom">
            <div className="text-center mb-12">
              <p className="text-[#7cb983] font-semibold text-sm uppercase tracking-wider mb-3">
                KNOW THE DIFFERENCE
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#006837] mb-4">
                B.Sc Nursing vs Post Basic B.Sc Nursing
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Understand the key differences between regular B.Sc Nursing and Post Basic B.Sc Nursing programmes.
              </p>
            </div>

            <div className="max-w-6xl mx-auto overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[#006837] text-white">
                    <th className="p-4 text-left font-bold text-lg">Criteria</th>
                    <th className="p-4 text-left font-bold text-lg">B.Sc Nursing</th>
                    <th className="p-4 text-left font-bold text-lg">Post Basic B.Sc Nursing</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="p-4 font-semibold">Duration</td>
                    <td className="p-4">4 Years</td>
                    <td className="p-4 text-[#7cb983] font-semibold">2 Years</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-4 font-semibold">Eligibility</td>
                    <td className="p-4">10+2 with PCB</td>
                    <td className="p-4 text-[#7cb983] font-semibold">GNM + 2 Years Experience</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="p-4 font-semibold">NEET Requirement</td>
                    <td className="p-4">No, Not Required</td>
                    <td className="p-4 text-[#7cb983] font-semibold">No, Not Required</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-4 font-semibold">Target Candidates</td>
                    <td className="p-4">Fresh 10+2 Learners</td>
                    <td className="p-4 text-[#7cb983] font-semibold">Working GNM Nurses</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="p-4 font-semibold">Degree Value</td>
                    <td className="p-4">Bachelor's Degree</td>
                    <td className="p-4 text-[#7cb983] font-semibold">Bachelor's Degree (Equal Value)</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-4 font-semibold">M.Sc Nursing Eligibility</td>
                    <td className="p-4">No Need Experience</td>
                    <td className="p-4 text-[#7cb983] font-semibold">No Need Experience</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="p-4 font-semibold">International Recognition</td>
                    <td className="p-4">Recognised Globally</td>
                    <td className="p-4 text-[#7cb983] font-semibold">Recognised Globally</td>
                  </tr>
                </tbody>
              </table>
              {/* N-11. The missing half of the pair. Measured 2026-08-27: of the six directions
                  between the three course pages and their three admission pages, only ONE
                  existed. This is the COURSE page; the reader who has compared the two routes
                  next wants dates, fees and how to apply. Not a ranking lever - N-10 measured
                  that inbound-link count does not predict impressions on this site. */}
              <p className="text-center mt-6">
                <Link href="/admissions/pbsc-nursing" className="text-[#006837] font-semibold hover:underline">
                  Post Basic B.Sc Nursing Admission 2026-27 &mdash; dates, fees, eligibility and how to apply &rarr;
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* Eligibility Criteria Section */}
        <section className="py-16 md:py-24 bg-[#FBFBEE]">
          <div className="container-custom">
            <div className="text-center mb-12">
              <p className="text-[#7cb983] font-semibold text-sm uppercase tracking-wider mb-3">
                WHO CAN APPLY
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#006837] mb-4">
                Eligibility Criteria
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Review the requirements to ensure you meet the eligibility criteria for Post Basic B.Sc Nursing admission.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Professional Qualifications */}
              <div className="bg-white rounded-xl p-8 md:p-10">
                <h3 className="text-2xl font-bold text-[#006837] mb-8">
                  Professional Qualifications
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#7cb983] rounded-full p-2 flex-shrink-0">
                      <CheckCircleIcon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      Passed GNM (General Nursing and Midwifery) from a recognised institution approved by INC.
                    </p>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-[#7cb983] rounded-full p-2 flex-shrink-0">
                      <CheckCircleIcon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      Minimum 50% aggregate marks in GNM qualifying examination (45% for reserved categories).
                    </p>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-[#7cb983] rounded-full p-2 flex-shrink-0">
                      <CheckCircleIcon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      Registered as a Nurse and Midwife (RN & RM) with the State Nursing Registration Council.
                    </p>
                  </div>

                  
                </div>
              </div>

              {/* Other Requirements */}
              <div className="bg-gradient-to-br from-[#006837] to-[#002309] text-white rounded-xl p-8 md:p-10">
                <h3 className="text-2xl font-bold mb-8">
                  Other Requirements
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#7cb983] rounded-full p-2 flex-shrink-0">
                      <CheckCircleIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Age:</p>
                      <p className="text-gray-200">
                        No upper age limit. However, candidates above 45 years may require special approval.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-[#7cb983] rounded-full p-2 flex-shrink-0">
                      <CheckCircleIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">NEET:</p>
                      <p className="text-gray-200">
                        Not required for Post Basic B.Sc Nursing admission.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-[#7cb983] rounded-full p-2 flex-shrink-0">
                      <CheckCircleIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Medical Fitness:</p>
                      <p className="text-gray-200">
                        Candidate must be medically fit for nursing profession.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-[#7cb983] rounded-full p-2 flex-shrink-0">
                      <CheckCircleIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Nationality:</p>
                      <p className="text-gray-200">
                        Indian nationals and NRI/PIO candidates are eligible to apply.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Programme Curriculum Section */}
        <section id="programme-curriculum" className="py-16 md:py-24 bg-[#FBFBEE]">
          <div className="container-custom">
            <div className="text-center mb-12">
              <p className="text-[#7cb983] font-semibold text-sm uppercase tracking-wider mb-3">
                WHAT YOU'LL LEARN
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#006837] mb-4">
                Post Basic B.Sc Nursing Curriculum and Syllabus
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                The INC-approved curriculum builds upon your GNM foundation with advanced nursing concepts and specialised skills.
              </p>
            </div>

            {/* Year Tabs */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              <button
                onClick={() => setActiveYear("first")}
                className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeYear === "first"
                    ? "bg-[#006837] text-white shadow-lg"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                First Year
              </button>
              <button
                onClick={() => setActiveYear("second")}
                className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeYear === "second"
                    ? "bg-[#006837] text-white shadow-lg"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                Second Year
              </button>
            </div>

            {/* Curriculum Content */}
            {activeYear === "first" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Column 1 - Nursing Foundation */}
                <div className="bg-gradient-to-br from-blue-50 to-white border-l-4 border-blue-500 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                      01
                    </div>
                    <h3 className="text-xl font-bold text-[#006837]">Nursing Foundation</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Nursing Foundation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Anatomy and Physiology</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Biochemistry</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Nutrition and Dietetics</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Microbiology</span>
                    </li>
                  </ul>
                </div>

                {/* Column 2 - Medical Nursing */}
                <div className="bg-gradient-to-br from-orange-50 to-white border-l-4 border-[#7cb983] rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-[#7cb983] text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                      02
                    </div>
                    <h3 className="text-xl font-bold text-[#006837]">
                      <Link href="/dept-medical-surgical" className="hover:underline">Medical Nursing</Link>
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Medical Surgical Nursing I</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Pharmacology</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Pathology and Genetics</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Clinical Practicum</span>
                    </li>
                  </ul>
                </div>

                {/* Column 3 - Behavioural Sciences */}
                <div className="bg-gradient-to-br from-teal-50 to-white border-l-4 border-[#006837] rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-[#006837] text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                      03
                    </div>
                    <h3 className="text-xl font-bold text-[#006837]">Behavioural Sciences</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Psychology</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Sociology</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">English Communication</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Computer Education in Nursing</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activeYear === "second" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gradient-to-br from-blue-50 to-white border-l-4 border-blue-500 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                      01
                    </div>
                    <h3 className="text-xl font-bold text-[#006837]">Advanced Clinical Nursing</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Medical-Surgical Nursing II</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Child Health Nursing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Mental Health Nursing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Midwifery & Obstetrical Nursing</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-white border-l-4 border-[#7cb983] rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-[#7cb983] text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                      02
                    </div>
                    <h3 className="text-xl font-bold text-[#006837]">
                      <Link href="/dept-community-health" className="hover:underline">Community &amp; Management</Link>
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Community Health Nursing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Nursing Management</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Nursing Education</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Administration</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-teal-50 to-white border-l-4 border-[#006837] rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-[#006837] text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                      03
                    </div>
                    <h3 className="text-xl font-bold text-[#006837]">Research & Practice</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Nursing Research & Statistics</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Professional Trends</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Evidence-Based Practice</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7cb983] mt-1">•</span>
                      <span className="text-gray-700">Clinical Specialization</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Our Facilities Section */}
        <section className="py-16 md:py-24 bg-[#FBFBEE]">
          <div className="container-custom">
            <div className="text-center mb-12">
              <p className="text-[#7cb983] font-semibold text-sm uppercase tracking-wider mb-3">
                WORLD-CLASS INFRASTRUCTURE
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#006837] mb-4">
                Facilities at JKKN College of Nursing and Research
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Learn in a nurturing environment equipped with modern infrastructure and cutting-edge technology.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Simulation Lab */}
              <div className="bg-gradient-to-br from-[#006837] to-[#002309] rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
                <h3 className="text-3xl font-bold text-white mb-4">Simulation Lab</h3>
                <h4 className="text-xl font-bold text-[#7cb983] mb-3">Simulation Laboratory</h4>
                <p className="text-gray-100">
                Simulation Lab mannequins for realistic clinical scenarios
                </p>
              </div>

              {/* Anatomy Lab */}
              <div className="bg-[#7cb983]/15 rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
                <h3 className="text-3xl font-bold text-[#006837] mb-4">Anatomy Lab</h3>
                <h4 className="text-xl font-bold text-[#7cb983] mb-3">Anatomy Laboratory</h4>
                <p className="text-gray-700">
                  Comprehensive anatomy specimens and models
                </p>
              </div>

              {/* Digital Library */}
              <div className="bg-[#7cb983]/25 rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
                <h3 className="text-3xl font-bold text-[#006837] mb-4">Digital Library</h3>
                <h4 className="text-xl font-bold text-[#7cb983] mb-3">Digital Library</h4>
                <p className="text-gray-700">
                  Access to 10,000+ e-journals and digital resources
                </p>
              </div>

              {/* Skills Lab */}
              <div className="bg-[#7cb983]/15 rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
                <h3 className="text-3xl font-bold text-[#006837] mb-4">Skills Lab</h3>
                <h4 className="text-xl font-bold text-[#7cb983] mb-3">Nursing Skills Lab</h4>
                <p className="text-gray-700">
                  Hands-on practice for essential nursing procedures
                </p>
              </div>

              {/* Computer Lab */}
              <div className="bg-[#7cb983]/25 rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
                <h3 className="text-3xl font-bold text-[#006837] mb-4">Computer Lab</h3>
                <h4 className="text-xl font-bold text-[#7cb983] mb-3">Computer Laboratory</h4>
                <p className="text-gray-700">
                  Latest software for health informatics
                </p>
              </div>

              {/* Hostel */}
              <div className="bg-[#7cb983]/15 rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
                <h3 className="text-3xl font-bold text-[#006837] mb-4">Hostel</h3>
                <h4 className="text-xl font-bold text-[#7cb983] mb-3">Hostel Accommodation</h4>
                <p className="text-gray-700">
                  Safe and well-furnished hostel facilities
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Career Opportunities Section */}
        <section className="py-16 md:py-24 bg-[#FBFBEE]">
          <div className="container-custom">
            <div className="text-center mb-12">
              <p className="text-[#7cb983] font-semibold text-sm uppercase tracking-wider mb-3">
                YOUR FUTURE
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#006837] mb-4">
                Career Options After Post Basic B.Sc Nursing
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                A Post Basic B.Sc Nursing degree opens doors to enhanced career paths and leadership positions in healthcare.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left - Nursing Career Advancement */}
              <div className="relative rounded-2xl overflow-hidden min-h-[400px]">
                <Image
                  src="/images/NURSING%20COLLEGE/IMG_1572.webp"
                  alt="Post Basic BSc Nursing students studying in library at JKKN College of Nursing and Research"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Right - Career Options */}
              <div className="space-y-6">
                {/* Senior Staff Nurse */}
                <div className="flex items-start gap-4 bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <div className="bg-[#7cb983] rounded-full p-3 flex-shrink-0">
                    <HomeModernIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#006837] mb-2">Senior Staff Nurse</h4>
                    <p className="text-gray-700">
                      Lead nursing teams in government or private hospitals with enhanced responsibilities.
                    </p>
                  </div>
                </div>

                {/* Nursing Educator */}
                <div className="flex items-start gap-4 bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <div className="bg-[#7cb983] rounded-full p-3 flex-shrink-0">
                    <AcademicCapIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#006837] mb-2">Nursing Educator</h4>
                    <p className="text-gray-700">
                      Teach future nurses at ANM/GNM schools or pursue M.Sc for college positions.
                    </p>
                  </div>
                </div>

                {/* Nursing Supervisor */}
                <div className="flex items-start gap-4 bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <div className="bg-[#7cb983] rounded-full p-3 flex-shrink-0">
                    <UserGroupIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#006837] mb-2">Nursing Supervisor</h4>
                    <p className="text-gray-700">
                      Supervise nursing departments and manage healthcare delivery systems.
                    </p>
                  </div>
                </div>

                {/* International Nursing */}
                <div className="flex items-start gap-4 bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <div className="bg-[#7cb983] rounded-full p-3 flex-shrink-0">
                    <GlobeAltIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#006837] mb-2">International Nursing</h4>
                    <p className="text-gray-700">
                      Work abroad in UK, USA, Australia, Canada, and Gulf nations with degree recognition.
                    </p>
                  </div>
                </div>

                {/* M.Sc Nursing & PhD */}
                <div className="flex items-start gap-4 bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <div className="bg-[#7cb983] rounded-full p-3 flex-shrink-0">
                    <BookOpenIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#006837] mb-2">
                      <Link href="/msc-nursing" className="hover:underline">M.Sc Nursing</Link> &amp; PhD
                    </h4>
                    <p className="text-gray-700">
                      Pursue higher studies in nursing specialities and research after completing B.Sc.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Career Advancement Statistics Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-[#006837] to-[#002309] text-white">
          <div className="container-custom">
            <div className="text-center mb-12">
              <p className="text-[#7cb983] font-semibold text-sm uppercase tracking-wider mb-3">
                OUR TRACK RECORD
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Career Advancement Statistics
              </h2>
              <p className="text-gray-200 text-lg max-w-3xl mx-auto">
                Post Basic B.Sc Nursing graduates from JKKN achieve significant career advancement in the healthcare sector. View our <Link href="/placement" className="text-[#7cb983] hover:underline font-semibold">placement records</Link>.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-5xl md:text-6xl font-bold text-[#7cb983] mb-3">2</div>
                <div className="text-xl font-semibold mb-2">Years, Full Time</div>
              </div>

              <div className="text-center">
                <div className="text-5xl md:text-6xl font-bold text-[#7cb983] mb-3">4</div>
                <div className="text-xl font-semibold mb-2">Partner Hospitals</div>
              </div>

              <div className="text-center">
                <div className="text-5xl md:text-6xl font-bold text-[#7cb983] mb-3">INC</div>
                <div className="text-xl font-semibold mb-2">Approved Programme</div>
              </div>

              <div className="text-center">
                <div className="text-5xl md:text-6xl font-bold text-[#7cb983] mb-3">TNMGRMU</div>
                <div className="text-xl font-semibold mb-2">Affiliated Degree</div>
              </div>
            </div>
          </div>
        </section>

        {/* Admission Process Section */}
        <section className="py-16 md:py-24 bg-[#FBFBEE]">
          <div className="container-custom">
            <div className="text-center mb-12">
              <p className="text-[#7cb983] font-semibold text-sm uppercase tracking-wider mb-3">
                GET STARTED
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#006837] mb-4">
                How to Apply for Post Basic B.Sc Nursing Admission
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Follow these simple steps to apply for the Post Basic B.Sc Nursing programme.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {/* Step 1 */}
              <div className="flex items-start gap-6 mb-8">
                <div className="bg-[#7cb983] text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold flex-shrink-0">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-[#006837] mb-3">Online Registration</h3>
                  <p className="text-gray-700 text-lg">
                    Visit the official JKKN admissions website and complete the online application form with accurate details including GNM certificate and work experience.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start gap-6 mb-8">
                <div className="bg-[#7cb983] text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold flex-shrink-0">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-[#006837] mb-3">Document Submission</h3>
                  <p className="text-gray-700 text-lg">
                    Upload required documents including GNM mark sheets, nursing registration certificate, experience certificate, Eligibility Certificate from University and photographs.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start gap-6 mb-8">
                <div className="bg-[#7cb983] text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold flex-shrink-0">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-[#006837] mb-3">Entrance / Interview</h3>
                  <p className="text-gray-700 text-lg">
                    Appear for the counselling as per state/university guidelines. Selection based on GNM merit and test performance.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex items-start gap-6 mb-8">
                <div className="bg-[#7cb983] text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold flex-shrink-0">
                  4
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-[#006837] mb-3">Fee Payment</h3>
                  <p className="text-gray-700 text-lg">
                    Pay the prescribed admission fee to confirm your seat. Education loan assistance and instalment options available.
                  </p>
                </div>
              </div>

              {/* Step 5 */}
              <div className="flex items-start gap-6 mb-8">
                <div className="bg-[#7cb983] text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold flex-shrink-0">
                  5
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-[#006837] mb-3">Admission Confirmation</h3>
                  <p className="text-gray-700 text-lg">
                    Receive admission letter and join the orientation programme to begin your journey towards a B.Sc Nursing degree.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Post Basic B.Sc colleges in Tamil Nadu ───────────────────── */}
        {/* "post bsc nursing colleges in tamilnadu" ranked 22.4 while the site never used the
            words "Post B.Sc", and no list existed. The 56 names sit in a closed <details> so
            parents see JKKN's facts first, while the list stays in the HTML for list intent. */}
        <section id="post-basic-colleges-tamil-nadu" className="py-16 md:py-20 bg-white">
          <div className="container-custom max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-[#006837] mb-4">
              Post Basic B.Sc (Post B.Sc) Nursing Colleges in Tamil Nadu
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              The Tamil Nadu Dr. M.G.R. Medical University&apos;s Post Basic B.Sc Nursing affiliated list for {PB_SOURCE.academicYear} names{" "}
              <strong>{PB_TOTALS.colleges} colleges</strong> with <strong>{PB_TOTALS.seats.toLocaleString("en-IN")} sanctioned seats</strong>;{" "}
              {PB_TOTALS.government} of them are government colleges. It is the latest Post Basic list on the university website (checked {PB_SOURCE.checked}), so confirm this year&apos;s seats with the college before you apply.
            </p>
            {/* 2026-12-01: "post bsc nursing colleges in tamilnadu" - the university's PDF, one tap away. */}
            <p className="mb-6">
              <a
                href={PB_SOURCE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md bg-[#006837] text-white text-sm font-semibold hover:bg-[#004d29]"
              >
                Download the official Post Basic B.Sc Nursing college list (TNMGRMU PDF)
              </a>
            </p>
            <div className="rounded-2xl border border-[#7cb983]/40 bg-[#FBFBEE] p-5 sm:p-7 mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">JKKN College of Nursing and Research in this list</h3>
              <ul className="space-y-2 text-gray-800">
                <li>Row 44, institution code 262, listed as Sresakthimayeil Institute of Nursing &amp; Research, Komarapalayam, Namakkal</li>
                <li>50 sanctioned Post Basic B.Sc seats; approved by the Indian Nursing Council (INC)</li>
                <li>For GNM diploma holders registered as nurses. See the{" "}
                  <Link href="/admissions/pbsc-nursing" className="text-[#006837] font-semibold hover:underline">Post B.Sc admission details</Link></li>
              </ul>
            </div>
            <details className="rounded-xl border border-gray-200 bg-white">
              <summary className="cursor-pointer p-4 font-semibold text-[#006837]">
                Show all {PB_TOTALS.colleges} Post Basic B.Sc Nursing colleges in Tamil Nadu
              </summary>
              <div className="overflow-x-auto px-4 pb-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-600 border-b">
                      <th className="py-2 pr-3">No.</th><th className="py-2 pr-3">Code</th><th className="py-2 pr-3">College</th><th className="py-2 pr-3">Type</th><th className="py-2">Seats</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PB_COLLEGES.map((c) => (
                      <tr key={c.code + "-" + c.sl} className="border-b border-gray-100 align-top">
                        <td className="py-2 pr-3">{c.sl}</td>
                        <td className="py-2 pr-3">{c.code}</td>
                        <td className="py-2 pr-3">{c.address}</td>
                        <td className="py-2 pr-3">{c.government ? "Government" : "Self-financing"}</td>
                        <td className="py-2">{c.seats}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="text-xs text-gray-500 mt-3">
                  In the university&apos;s order: government colleges first, then self-financing colleges. Not a ranking. Source:{" "}
                  <a href={PB_SOURCE.url} className="underline" rel="noopener" target="_blank">{PB_SOURCE.label}</a>.
                </p>
              </div>
            </details>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-[#FBFBEE]">
          <div className="container-custom">
            <div className="text-center mb-12">
              <p className="text-[#7cb983] font-semibold text-sm uppercase tracking-wider mb-3">
                HAVE QUESTIONS?
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#006837] mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Find answers to common questions about the Post Basic B.Sc Nursing programme at JKKN College of Nursing and Research.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              {/* FAQ 0 - spelling bridge */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === 100 ? null : 100)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="text-lg md:text-xl font-bold text-[#006837] pr-4">
                    Is Post B.Sc Nursing the same as Post Basic B.Sc Nursing?
                  </h3>
                  <ChevronDownIcon
                    className={`w-6 h-6 text-[#7cb983] flex-shrink-0 transition-transform duration-300 ${
                      openFaq === 100 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div hidden={openFaq !== 100} className="px-6 pb-6">
                    <p className="text-gray-700 leading-relaxed">
                      Yes. Post B.Sc Nursing, Post Basic B.Sc Nursing and P.B.B.Sc Nursing are names for the same 2-year degree for GNM diploma holders who are registered nurses. At JKKN College of Nursing and Research it has 50 sanctioned seats in the university&apos;s 2023-24 list.
                    </p>
                  </div>
              </div>

              {/* FAQ 1 */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === 1 ? null : 1)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="text-lg md:text-xl font-bold text-[#006837] pr-4">
                    What is the duration of the Post Basic B.Sc Nursing course?
                  </h3>
                  <ChevronDownIcon
                    className={`w-6 h-6 text-[#7cb983] flex-shrink-0 transition-transform duration-300 ${
                      openFaq === 1 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div hidden={openFaq !== 1} className="px-6 pb-6">
                    <p className="text-gray-700 leading-relaxed">
                      The Post Basic B.Sc Nursing programme is a 2-year full-time undergraduate course designed specifically for registered nurses who hold a GNM diploma. This accelerated programme allows working nurses to upgrade their qualification while building on their existing clinical experience.
                    </p>
                  </div>
              </div>

              {/* FAQ 2 */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === 2 ? null : 2)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="text-lg md:text-xl font-bold text-[#006837] pr-4">
                    What are the eligibility criteria for Post Basic B.Sc Nursing?
                  </h3>
                  <ChevronDownIcon
                    className={`w-6 h-6 text-[#7cb983] flex-shrink-0 transition-transform duration-300 ${
                      openFaq === 2 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div hidden={openFaq !== 2} className="px-6 pb-6">
                    <p className="text-gray-700 leading-relaxed">
                      Candidates must have passed GNM (General Nursing and Midwifery) from a recognised institution with minimum 50% aggregate marks. They must be registered with the State Nursing Council and have completed minimum 2 years of clinical experience after GNM. No upper age limit, but candidates above 45 may require special approval.
                    </p>
                  </div>
              </div>

              {/* FAQ 3 */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === 3 ? null : 3)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="text-lg md:text-xl font-bold text-[#006837] pr-4">
                    Is NEET required for Post Basic B.Sc Nursing admission?
                  </h3>
                  <ChevronDownIcon
                    className={`w-6 h-6 text-[#7cb983] flex-shrink-0 transition-transform duration-300 ${
                      openFaq === 3 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div hidden={openFaq !== 3} className="px-6 pb-6">
                    <p className="text-gray-700 leading-relaxed">
                      No, NEET is not required for Post Basic B.Sc Nursing admission. Admission is based on merit in the GNM qualifying examination and an entrance test/interview conducted by the institution or state counselling authority. This makes it more accessible for working nurses.
                    </p>
                  </div>
              </div>

              {/* FAQ 4 */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === 4 ? null : 4)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="text-lg md:text-xl font-bold text-[#006837] pr-4">
                    What is the difference between B.Sc Nursing and Post Basic B.Sc Nursing?
                  </h3>
                  <ChevronDownIcon
                    className={`w-6 h-6 text-[#7cb983] flex-shrink-0 transition-transform duration-300 ${
                      openFaq === 4 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div hidden={openFaq !== 4} className="px-6 pb-6">
                    <p className="text-gray-700 leading-relaxed">
                      B.Sc Nursing is a 4-year undergraduate programme for 10+2 Learners, while Post Basic B.Sc Nursing is a 2-year programme exclusively for GNM diploma holders with clinical experience. Both degrees have equal value for career advancement, higher studies, and international opportunities.
                    </p>
                  </div>
              </div>

              {/* FAQ 5 */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === 5 ? null : 5)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="text-lg md:text-xl font-bold text-[#006837] pr-4">
                    Can I pursue M.Sc Nursing after Post Basic B.Sc Nursing?
                  </h3>
                  <ChevronDownIcon
                    className={`w-6 h-6 text-[#7cb983] flex-shrink-0 transition-transform duration-300 ${
                      openFaq === 5 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div hidden={openFaq !== 5} className="px-6 pb-6">
                    <p className="text-gray-700 leading-relaxed">
                      Yes, after completing Post Basic B.Sc Nursing and one year of clinical experience, you are eligible to pursue M.Sc Nursing in various specialities such as Medical-Surgical Nursing, Paediatric Nursing, Psychiatric Nursing, Community Health Nursing, OBG Nursing, and more.
                    </p>
                  </div>
              </div>

              {/* FAQ 6 */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === 6 ? null : 6)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="text-lg md:text-xl font-bold text-[#006837] pr-4">
                    Is the Post Basic B.Sc Nursing degree recognised internationally?
                  </h3>
                  <ChevronDownIcon
                    className={`w-6 h-6 text-[#7cb983] flex-shrink-0 transition-transform duration-300 ${
                      openFaq === 6 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div hidden={openFaq !== 6} className="px-6 pb-6">
                    <p className="text-gray-700 leading-relaxed">
                      Yes, Post Basic B.Sc Nursing from INC-approved colleges is recognised internationally. Graduates can apply for nursing positions in UK, USA, Australia, Canada, and Gulf countries after clearing their respective licensing examinations like NCLEX-RN, CBT, etc.
                    </p>
                  </div>
              </div>

              {/* FAQ 7 */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === 7 ? null : 7)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="text-lg md:text-xl font-bold text-[#006837] pr-4">
                    Does the college provide hostel accommodation?
                  </h3>
                  <ChevronDownIcon
                    className={`w-6 h-6 text-[#7cb983] flex-shrink-0 transition-transform duration-300 ${
                      openFaq === 7 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div hidden={openFaq !== 7} className="px-6 pb-6">
                    <p className="text-gray-700 leading-relaxed">
                      Yes, JKKN College of Nursing and Research provides separate, well-furnished hostel facilities for both male and female Learners with 24/7 security, mess, Wi-Fi connectivity, and recreational areas. Hostel accommodation is optional and available on first-come-first-served basis.
                    </p>
                  </div>
              </div>

              {/* FAQ 8 */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === 8 ? null : 8)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="text-lg md:text-xl font-bold text-[#006837] pr-4">
                    Can I continue working while pursuing Post Basic B.Sc Nursing?
                  </h3>
                  <ChevronDownIcon
                    className={`w-6 h-6 text-[#7cb983] flex-shrink-0 transition-transform duration-300 ${
                      openFaq === 8 ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div hidden={openFaq !== 8} className="px-6 pb-6">
                    <p className="text-gray-700 leading-relaxed">
                      While Post Basic B.Sc Nursing is a full-time programme, the schedule is designed considering that most candidates are working nurses. However, regular attendance is mandatory as per INC norms. Many employers support nurses pursuing higher education with flexible duty arrangements.
                    </p>
                  </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-[#7cb983] to-[#6ba872]">
          <div className="container-custom">
            <div className="text-center max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Upgrade Your Nursing Career?
              </h2>
              <p className="text-lg md:text-xl text-white mb-10">
                Take the next step in your professional journey. Transform your GNM diploma into a B.Sc degree and unlock new opportunities in healthcare.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=nursing.sresakthimayeil.jkkn.ac.in&utm_campaign=pbsc-nursing" target="_blank" rel="noopener noreferrer" className="bg-white text-[#006837] hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2">
                  Apply Now
                  <span>→</span>
                </a>
                <a href="/pdf/brochure.pdf" download className="border-2 border-white text-white hover:bg-white hover:text-[#006837] font-semibold px-8 py-4 rounded-lg transition-all duration-300">
                  Download Brochure
                </a>
                <BrochureWhatsAppLink className="border-2 border-white text-white hover:bg-white hover:text-[#006837] font-semibold px-8 py-4 rounded-lg transition-all duration-300" />
              </div>
            </div>
          </div>
        </section>

        {/* Institutional Authority Block */}
        <div className="container-custom">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mt-12 mb-8">
            <p className="font-semibold text-dark mb-2">Published by JKKN College of Nursing and Research</p>
            <p className="text-sm text-gray-600 mb-1">Legal name: Sresakthimayeil Institute of Nursing and Research</p>
            <p className="text-sm text-gray-600 mb-1">NAAC Accredited (B++) · INC Approved | Affiliated to Tamil Nadu Dr. M.G.R. Medical University</p>
            <p className="text-sm text-gray-600 mb-1">Komarapalayam, Namakkal District, Tamil Nadu 638183</p>
            <p className="text-sm text-gray-600">Contact: +91 93458 55001 | nursing@jkkn.ac.in</p>
          </div>
        </div>

      </main>
      <Footer hideLifeAtJKKN={true} />
      <FloatingButtons />
    </>
  );
}
