// Blog posts come from MyJKKN (BLOG_SOURCE=myjkkn). Two facts in them are wrong, so they are corrected here when
// the post is read: the college has no hospital of its own (students train at four partner hospitals in Erode, see
// /clinical-hospital), and it was established in 2007 (see /about). Nothing in MyJKKN is edited. Exact before ->
// after, read from the MyJKKN public API on 2026-12-03: a post rewritten at the source no longer matches and passes
// through unchanged. Delete a rule once the post itself is corrected in MyJKKN.

type Rule = readonly [old: string, next: string];

const RULES: Readonly<Record<string, readonly Rule[]>> = {
  "bsc-nursing-application-form-2026-tamil-nadu": [
    [
      "on the college's own <a ",
      "at four partner hospitals in Erode (see the <a ",
    ],
    [
      "clinical and hospital</a> network",
      "clinical and hospital page</a>)",
    ],
  ],
  "bsc-nursing-course-details-subjects-and-clinical-postings": [
    [
      "established in <strong>2006</strong>",
      "established in <strong>2007</strong>",
    ],
  ],
  "bsc-nursing-in-tamil-nadu-2026-complete-guide-to-admission-eligibility-fees-scope-salary": [
    [
      "200+ bed JKKN multi-speciality hospital on the same campus for clinical training — students don't depend on external hospital tie-ups.",
      "Clinical training at four partner hospitals in Erode, including the Government Headquarters Hospital, plus rural and urban community postings.",
    ],
  ],
  "bsc-nursing-vs-allied-health-sciences": [
    [
      "on our own <a ",
      "at our four partner hospitals in Erode (see the <a ",
    ],
    [
      "clinical and hospital</a> network",
      "clinical and hospital page</a>)",
    ],
  ],
  "msc-child-health-paediatric-nursing-in-tamil-nadu-career-scope-hospital-jobs-salary-2026": [
    [
      "<strong>Paediatric ward, NICU, and immunisation unit</strong> in the on-campus 200+ bed JKKN hospital for hands-on clinical training.",
      "<strong>Paediatric clinical postings</strong> at JKKN's four partner hospitals in Erode, including the Government Headquarters Hospital.",
    ],
  ],
  "msc-medical-surgical-nursing-in-tamil-nadu-scope-specializations-career-path-salary-guide-2026": [
    [
      "<strong>200+ bed JKKN multi-speciality hospital</strong> on-campus, with active ICU, OT, CCU, dialysis, and emergency units — students rotate through real, high-volume clinical settings.",
      "<strong>Clinical rotations</strong> at JKKN's four partner hospitals in Erode, including the Government Headquarters Hospital.",
    ],
  ],
  "msc-nursing-colleges-in-tamil-nadu-the-pg-list": [
    [
      "established in <strong>2006</strong>",
      "established in <strong>2007</strong>",
    ],
  ],
  "msc-obg-nursing-in-tamil-nadu-why-the-state-needs-more-maternity-specialists-scope-salary-career-2026": [
    [
      "<strong>Active labour room, antenatal OPD, postnatal ward, and gynaecology OT</strong> in the on-campus JKKN hospital — students rotate through real cases from day one.",
      "<strong>Obstetric and gynaecology clinical postings</strong> at JKKN's four partner hospitals in Erode, including the Government Headquarters Hospital.",
    ],
  ],
  "no-government-nursing-seat-what-to-do-next": [
    [
      "on the college's own <a ",
      "at four partner hospitals in Erode (see the <a ",
    ],
    [
      "clinical and hospital</a> network",
      "clinical and hospital page</a>)",
    ],
  ],
  "nursing-2026-answer-index": [
    [
      "Established <strong>2006</strong>",
      "Established <strong>2007</strong>",
    ],
  ],
  "nursing-college-for-madurai-students": [
    [
      "on the college's own <a ",
      "at four partner hospitals in Erode (see the <a ",
    ],
    [
      "clinical and hospital</a> network",
      "clinical and hospital page</a>)",
    ],
  ],
  "nursing-college-for-tirupur-students": [
    [
      "on the college's own <a ",
      "at four partner hospitals in Erode (see the <a ",
    ],
    [
      "clinical and hospital</a> network",
      "clinical and hospital page</a>)",
    ],
  ],
  "nursing-college-for-trichy-students": [
    [
      "on the college's own <a ",
      "at four partner hospitals in Erode (see the <a ",
    ],
    [
      "clinical and hospital</a> network",
      "clinical and hospital page</a>)",
    ],
  ],
  "nursing-colleges-in-tamil-nadu-the-official-list": [
    [
      "established in <strong>2006</strong>",
      "established in <strong>2007</strong>",
    ],
  ],
  "pbbsc-nursing-full-form-what-the-course-is": [
    [
      "established in <strong>2006</strong>",
      "established in <strong>2007</strong>",
    ],
  ],
  "post-basic-bsc-nursing-in-tamil-nadu-a-career-upgrade-for-gnm-graduates-eligibility-fees-scope-2026": [
    [
      "<strong>200+ bed JKKN hospital on campus</strong> for advanced clinical postings — no dependence on external tie-ups.",
      "<strong>Advanced clinical postings</strong> at JKKN's four partner hospitals in Erode, including the Government Headquarters Hospital.",
    ],
  ],
  "starting-nursing-later-gap-year-age-limit": [
    [
      "on the college's own <a ",
      "at four partner hospitals in Erode (see the <a ",
    ],
    [
      "clinical and hospital</a> network",
      "clinical and hospital page</a>)",
    ],
  ],
  "when-bsc-nursing-classes-start-the-academic-year": [
    [
      "established in <strong>2006</strong>",
      "established in <strong>2007</strong>",
    ],
  ],
};

export function withFactCorrections(slug: string, html: string): string {
  // split/join, not replace(): a "$" in the new text must stay a plain character.
  return (RULES[slug] ?? []).reduce((text, [old, next]) => text.split(old).join(next), html);
}
