"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { navigationMenu, type SubmenuItem } from "@/data/siteData";
import EnquiryButton from "@/components/lead/EnquiryButton"

// "Enquire Now" opens the 3-box enquiry form in place - on the homepage since 2026-10-16, on every
// page since 2026-10-22 (user's choice; the modal provider now wraps all pages). The jkkn.ai link
// below is only the fallback for a page rendered without that provider.
const APPLY_HREF = "https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=nursing.sresakthimayeil.jkkn.ac.in&utm_campaign=components-header";

export default function Header() {
  // Homepage header leads keep their old CRM tag (home-header) so the before / after comparison
  // still works; every other page is tagged header.
  const headerSource = usePathname() === "/" ? "home-header" : "header";
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [activeNestedSubmenu, setActiveNestedSubmenu] = useState<string | null>(null);

  // Split navigation menu for two-row layout at lg (1024px)
  const firstRowNav = navigationMenu.slice(0, 7); // First 7 items, so both rows fit beside the button at 1024px
  const secondRowNav = navigationMenu.slice(7); // Remaining items

  return (
    <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50">
      {/* Main Navigation */}
      <nav className="w-full py-3 px-4 xl:px-8">
        <div className="max-w-[1600px] mx-auto">

          {/* ── Mobile layout (below lg) ── */}
          <div className="flex items-center lg:hidden">
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <Image
                src="/images/nursing_logo.png"
                alt="JKKN College Logo"
                width={130}
                height={64}
                className="h-12 w-auto object-contain"
                priority
              />
            </Link>
            <EnquiryButton
              sourcePage={headerSource}
              fallbackHref={APPLY_HREF}
              fallbackLabel="Apply Now"
              className="ml-auto bg-primary hover:bg-primary-dark text-white font-semibold px-4 py-2 rounded transition-colors whitespace-nowrap text-sm"
            >
              Enquire Now
            </EnquiryButton>
          </div>

          {/* ── Desktop layout (lg+): Logo | Nav rows | Apply Now ── */}
          <div className="hidden lg:flex items-center gap-4">

            {/* Logo - spans both rows */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <Image
                src="/images/nursing_logo.png"
                alt="JKKN College Logo"
                width={130}
                height={64}
                className="h-14 w-auto object-contain"
                priority
              />
            </Link>

            {/* Two nav rows - center, takes remaining space */}
            <div className="flex flex-col flex-1">

              {/* Row 1 */}
              <div className="flex items-center justify-center gap-0 xl:gap-0.5">
                {firstRowNav.map((item) => (
                  <div
                    key={item.label}
                    className="relative group"
                    onMouseEnter={() => item.submenu && setActiveSubmenu(item.label)}
                    onMouseLeave={() => {
                      setActiveSubmenu(null);
                      setActiveNestedSubmenu(null);
                    }}
                  >
                    {item.submenu ? (
                      <button className="text-black hover:text-primary font-semibold text-[13px] px-1.5 xl:px-2 py-2 transition-colors whitespace-nowrap flex items-center gap-1">
                        {item.label}
                        <svg className="w-3 h-3 fill-current" viewBox="0 0 12 12"><path d="M6 9L1 4h10z" /></svg>
                      </button>
                    ) : (
                      <Link href={item.href} className="text-black hover:text-primary font-semibold text-[13px] px-1.5 xl:px-2 py-2 transition-colors whitespace-nowrap flex items-center gap-1">
                        {item.label}
                      </Link>
                    )}

                    {/* First Level Submenu */}
                    {/* Always in the server HTML so crawlers can follow the links; hover only toggles visibility. */}
                    {item.submenu && (
                      <div style={activeSubmenu === item.label ? undefined : { display: "none" }} className={`absolute top-full mt-0 bg-white shadow-lg py-2 ${item.label === 'OTHERS' ? 'min-w-[500px] grid grid-cols-2 gap-x-2 divide-x divide-gray-200' : 'min-w-[240px]'} border border-gray-200 z-50 ${['COMMITTEE', 'RESEARCH'].includes(item.label) ? 'right-0' : 'left-0'}`}>
                        {item.submenu.map((subitem: SubmenuItem) => (
                          <div
                            key={subitem.label}
                            className="relative group/nested"
                            onMouseEnter={() => subitem.submenu && setActiveNestedSubmenu(subitem.label)}
                            onMouseLeave={() => !subitem.submenu && setActiveNestedSubmenu(null)}
                          >
                            {subitem.submenu ? (
                              <Link href={subitem.href} className="w-full block px-4 py-2.5 text-sm text-gray-600 hover:bg-primary hover:text-white transition-colors flex items-center justify-between">
                                <span>{subitem.label}</span>
                                <svg className={`w-3 h-3 fill-current ml-2 ${['OTHERS', 'COMMITTEE', 'RESEARCH'].includes(item.label) ? 'rotate-180' : ''}`} viewBox="0 0 12 12"><path d="M4 1l5 5-5 5z" /></svg>
                              </Link>
                            ) : subitem.target === "_blank" ? (
                              <a href={subitem.href} target="_blank" rel="noopener noreferrer" className="block px-4 py-2.5 text-sm text-gray-600 hover:bg-primary hover:text-white transition-colors flex items-center justify-between">
                                <span>{subitem.label}</span>
                              </a>
                            ) : (
                              <Link href={subitem.href} className="block px-4 py-2.5 text-sm text-gray-600 hover:bg-primary hover:text-white transition-colors flex items-center justify-between">
                                <span>{subitem.label}</span>
                              </Link>
                            )}
                            {subitem.submenu && (
                              <div style={activeNestedSubmenu === subitem.label ? undefined : { display: "none" }} className={`absolute top-0 ${['OTHERS', 'COMMITTEE', 'RESEARCH'].includes(item.label) ? 'right-full mr-0' : 'left-full ml-0'} bg-white shadow-lg py-2 min-w-[260px] border border-gray-200 z-50 overflow-visible`}>
                                {subitem.submenu.map((nestedItem) => (
                                  <Link key={nestedItem.label} href={nestedItem.href} className="block px-4 py-2.5 text-sm text-gray-600 hover:bg-primary hover:text-white transition-colors">
                                    {nestedItem.label}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Row 2 */}
              <div className="flex items-center justify-center gap-0 xl:gap-0.5">
                {secondRowNav.map((item) => (
                  <div
                    key={item.label}
                    className="relative group"
                    onMouseEnter={() => item.submenu && setActiveSubmenu(item.label)}
                    onMouseLeave={() => {
                      setActiveSubmenu(null);
                      setActiveNestedSubmenu(null);
                    }}
                  >
                    {item.submenu ? (
                      <button className="text-black hover:text-primary font-semibold text-[13px] px-1.5 xl:px-2 py-2 transition-colors whitespace-nowrap flex items-center gap-1">
                        {item.label}
                        <svg className="w-3 h-3 fill-current" viewBox="0 0 12 12"><path d="M6 9L1 4h10z" /></svg>
                      </button>
                    ) : (
                      <Link href={item.href} className="text-black hover:text-primary font-semibold text-[13px] px-1.5 xl:px-2 py-2 transition-colors whitespace-nowrap flex items-center gap-1">
                        {item.label}
                      </Link>
                    )}

                    {/* First Level Submenu */}
                    {/* Always in the server HTML so crawlers can follow the links; hover only toggles visibility. */}
                    {item.submenu && (
                      <div style={activeSubmenu === item.label ? undefined : { display: "none" }} className={`absolute top-full mt-0 bg-white shadow-lg py-2 ${item.label === 'OTHERS' ? 'min-w-[500px] grid grid-cols-2 gap-x-2 divide-x divide-gray-200' : 'min-w-[240px]'} border border-gray-200 z-50 ${['COMMITTEE', 'RESEARCH'].includes(item.label) ? 'right-0' : 'left-0'}`}>
                        {item.submenu.map((subitem: SubmenuItem) => (
                          <div
                            key={subitem.label}
                            className="relative group/nested"
                            onMouseEnter={() => subitem.submenu && setActiveNestedSubmenu(subitem.label)}
                            onMouseLeave={() => !subitem.submenu && setActiveNestedSubmenu(null)}
                          >
                            {subitem.submenu ? (
                              <Link href={subitem.href} className="w-full block px-4 py-2.5 text-sm text-gray-600 hover:bg-primary hover:text-white transition-colors flex items-center justify-between">
                                <span>{subitem.label}</span>
                                <svg className={`w-3 h-3 fill-current ml-2 ${['OTHERS', 'COMMITTEE', 'RESEARCH'].includes(item.label) ? 'rotate-180' : ''}`} viewBox="0 0 12 12"><path d="M4 1l5 5-5 5z" /></svg>
                              </Link>
                            ) : subitem.target === "_blank" ? (
                              <a href={subitem.href} target="_blank" rel="noopener noreferrer" className="block px-4 py-2.5 text-sm text-gray-600 hover:bg-primary hover:text-white transition-colors flex items-center justify-between">
                                <span>{subitem.label}</span>
                              </a>
                            ) : (
                              <Link href={subitem.href} className="block px-4 py-2.5 text-sm text-gray-600 hover:bg-primary hover:text-white transition-colors flex items-center justify-between">
                                <span>{subitem.label}</span>
                              </Link>
                            )}
                            {subitem.submenu && (
                              <div style={activeNestedSubmenu === subitem.label ? undefined : { display: "none" }} className={`absolute top-0 ${['OTHERS', 'COMMITTEE', 'RESEARCH'].includes(item.label) ? 'right-full mr-0' : 'left-full ml-0'} bg-white shadow-lg py-2 min-w-[260px] border border-gray-200 z-50 overflow-visible`}>
                                {subitem.submenu.map((nestedItem) => (
                                  <Link key={nestedItem.label} href={nestedItem.href} className="block px-4 py-2.5 text-sm text-gray-600 hover:bg-primary hover:text-white transition-colors">
                                    {nestedItem.label}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

            </div>

            {/* Apply Now - spans both rows */}
            <div className="flex items-center flex-shrink-0">
              <EnquiryButton
                sourcePage={headerSource}
                fallbackHref={APPLY_HREF}
                fallbackLabel="Apply Now"
                className="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-2.5 rounded transition-colors whitespace-nowrap"
              >
                Enquire Now
              </EnquiryButton>
            </div>

          </div>

        </div>
      </nav>
    </header>
  );
}
