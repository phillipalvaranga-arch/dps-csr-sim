/* DPS CSR Simulator - reference data. Facts only, each tied to a source in SRC. */
var CHECKED = "December 9, 2026";
var DPSB = "https://www.dps.texas.gov/section/driver-license/";
var SRC = {
  fees:{t:"DPS - Driver License Fees",u:DPSB+"driver-license-fees",d:"page dated Sep 29, 2020; checked "+CHECKED},
  apply:{t:"DPS - Apply for a Texas Driver License",u:DPSB+"how-apply-texas-driver-license",d:"page dated Nov 25, 2024; checked "+CHECKED},
  id:{t:"DPS - How to Apply for a Texas ID Card",u:DPSB+"how-apply-texas-identification-card",d:"page dated Sep 29, 2020; checked "+CHECKED},
  replace:{t:"DPS - Replace Your DL, CDL or ID Card",u:DPSB+"how-replace-your-driver-license-commercial-driver-license-or-id-card",d:"page dated Sep 25, 2020; checked "+CHECKED},
  renew:{t:"DPS - Renew a Driver License / ID",u:DPSB+"renew-your-texas-dl-cdl-motorcycle-license-or-id",d:"page dated Sep 29, 2020; checked "+CHECKED},
  moving:{t:"DPS - Moving to Texas (new residents)",u:DPSB+"moving-texas",d:"page dated Sep 22, 2020; checked "+CHECKED},
  realid:{t:"DPS - Federal REAL ID Act and Checklist",u:DPSB+"federal-real-id-act",d:"page dated Sep 29, 2020; checked "+CHECKED},
  identity:{t:"DPS - Identity requirements",u:DPSB+"identification-requirements",d:"page dated Sep 22, 2020; checked "+CHECKED},
  residency:{t:"DPS - Texas residency requirement",u:DPSB+"texas-residency-requirement-driver-licenses-and-id-cards",d:"page dated Sep 22, 2020; checked "+CHECKED},
  citizen:{t:"DPS - U.S. citizenship or lawful presence",u:DPSB+"us-citizenship-or-lawful-presence-requirement",d:"checked "+CHECKED},
  ssn:{t:"DPS - Social Security Number requirement",u:DPSB+"social-security-number-ssn",d:"page dated Sep 22, 2020; checked "+CHECKED},
  senior:{t:"DPS - Drivers 79 years and older",u:DPSB+"drivers-age-79-or-older",d:"page dated Sep 28, 2020; checked "+CHECKED},
  teen:{t:"DPS - Teen learner license",u:DPSB+"texas-learners-license-teen",d:"page dated Feb 27, 2024; checked "+CHECKED},
  gdl:{t:"DPS - Graduated Driver License (GDL) program",u:DPSB+"graduated-driver-license-gdl-and-hardship-license",d:"page dated Sep 28, 2020; checked "+CHECKED},
  itd:{t:"DPS - Impact Texas Drivers (ITD)",u:DPSB+"impact-texas-drivers-itd-program",d:"page dated Sep 22, 2020; checked "+CHECKED},
  cdl:{t:"DPS - How to get a Commercial Driver License",u:DPSB+"how-do-i-apply-commercial-driver-license",d:"page dated Sep 29, 2020; checked "+CHECKED},
  change:{t:"DPS - Change your address or name",u:DPSB+"how-change-information-your-driver-license-or-id-card",d:"page dated Sep 29, 2020; checked "+CHECKED},
  appt:{t:"DPS - Driver License appointments",u:DPSB+"driver-license-services-appointments",d:"page dated Apr 15, 2021; checked "+CHECKED},
  vets:{t:"DPS - Veteran services",u:DPSB+"veteran-services",d:"page dated Sep 29, 2020; checked "+CHECKED},
  donate:{t:"DPS - Programs and donations (Donate Life Texas)",u:DPSB+"voluntary-contributions-and-programs-information",d:"page dated Jun 16, 2022; checked "+CHECKED},
  endors:{t:"DPS - Endorsements and restrictions",u:DPSB+"driver-license-endorsements-and-restrictions",d:"page dated Sep 28, 2020; checked "+CHECKED},
  compact:{t:"DPS - Compact with Texans",u:"https://www.dps.texas.gov/section/media-and-communications-office/compact-texans",d:"checked "+CHECKED},
  dppa:{t:"18 U.S.C. 2721 (Driver's Privacy Protection Act)",u:"https://www.law.cornell.edu/uscode/text/18/2721",d:"checked "+CHECKED},
  tn730:{t:"Texas Transportation Code, Ch. 730 (Motor Vehicle Records Disclosure Act)",u:"https://statutes.capitol.texas.gov/Docs/TN/htm/TN.730.htm",d:"checked "+CHECKED},
  saoA:{t:"Texas State Auditor - Salary Schedule A (Sep 1, 2025 - Aug 31, 2027)",u:"https://hr.sao.texas.gov/CompensationSystem/scheduleAB?scheduleType=2026A",d:"checked "+CHECKED},
  saoB:{t:"Texas State Auditor - Salary Schedule B (Sep 1, 2025 - Aug 31, 2027)",u:"https://hr.sao.texas.gov/CompensationSystem/scheduleAB?scheduleType=2026B",d:"checked "+CHECKED},
  saoJD:{t:"Texas State Auditor - State job descriptions index",u:"https://hr.sao.texas.gov/CompensationSystem/JobDescriptions/0132",d:"checked "+CHECKED},
  posting:{t:"DPS License Specialist posting (Killeen, Job ID 106233) - copy on Indeed of the DPS/CAPPS posting",u:"https://www.indeed.com/q-texas-department-of-public-safety-l-texas-jobs.html",d:"posting closed 10/15/2026; read "+CHECKED+" - confirm on CAPPS Recruit"},
  capps:{t:"CAPPS Recruit candidate portal (where DPS postings are applied for)",u:"https://erphcmprd.cpa.texas.gov/psc/candidateportal/EMPLOYEE/HRMS/c/HRS_HRAM_FL.HRS_CG_SEARCH_FL.GBL?FOCUS=Applicant",d:"link taken from the DPS posting text"},
  wit:{t:"WorkInTexas.com (state job board)",u:"https://www.workintexas.com",d:"public job board"},
  rsdpost:{t:"DPS Regulatory Services CSR (0134) posting - aggregator copy",u:"https://jenniejohnson.com/job?id=3aaace1055cb10ae76d83ec4c2ffc08945d0b8b5a21e540bd1faed985620ccad",d:"closing date Mar 2, 2026; third-party copy, not the official page"},
  mdFees:{t:"Maryland MVA - Fee listing (effective Sep 1, 2025)",u:"https://mva.maryland.gov/about-mva/Pages/fees.aspx",d:"checked "+CHECKED},
  mdRenew:{t:"Maryland MVA - Renew a license or ID",u:"https://mva.maryland.gov/licenses-ids/renew-license-or-id",d:"checked "+CHECKED},
  mdNew:{t:"Maryland MVA - Get a Maryland license or ID (new residents)",u:"https://mva.maryland.gov/your-mva-guide/new-maryland-residents/get-maryland-drivers-license-or-id-card",d:"checked "+CHECKED},
  practice:{t:"General customer-service practice (not a DPS rule)",u:"",d:"Best-practice coaching. Follow your office's actual policy."}
};

/* ---------- THE JOB ---------- */
var JOB = {
  titleNote: "Texas has no \u201cMVA.\u201d Driver licenses are issued by the Texas Department of Public Safety (DPS) Driver License Division. At the counter, DPS calls the job License Specialist (state class 0171) or, in some offices and support centers, Customer Service Representative. The state\u2019s own class title \u201cCustomer Service Representative I\u201d is class 0132. I did not find a DPS posting titled exactly \u201cCSR I\u201d on the day I checked, so this app trains the License Specialist counter work and the CSR skills together.",
  facts: [
    {l:"State class: Customer Service Representative I", v:"Class 0132, salary group A11. Annual range $32,332 to $47,355 (Sep 1, 2025 to Aug 31, 2027).", s:["saoJD","saoA"]},
    {l:"DPS counter job: License Specialist, Field Ops (0171)", v:"Salary group B14. Annual range $37,144 to $55,134 for the group (Sep 1, 2025 to Aug 31, 2027). State class title in the Auditor\u2019s index: License and Permit Specialist.", s:["saoJD","saoB"]},
    {l:"Current DPS posting I could read (Killeen, closed Oct 15, 2026)", v:"$3,525.91 per month (about $42,311 a year: 12 x $3,525.91). Full time, regular, 2 openings.", s:["posting"]},
    {l:"A DPS CSR posting (Regulatory Services, Austin, closed Mar 2, 2026)", v:"$3,173.32 to $3,525.91 per month, full time, 40 hours a week.", s:["rsdpost"]},
    {l:"Duties (License Specialist posting)", v:"Moderately complex licensing and permitting work in a Driver License Division field office: receive and review license and permit applications, make sure they follow policy, administrative code and statute, talk with customers and staff, and approve applications.", s:["posting"]},
    {l:"Duties (older DPS CSR II posting, 2018)", v:"Determine the needs and requirements of license/ID applicants, meet and screen applicants, give written and vision tests, prepare application forms, collect fees, and answer questions about license laws and other DPS services.", s:["posting"]},
    {l:"Minimum qualifications (License Specialist)", v:"High school diploma or equivalent. At least one year of general office, volunteer clerical, or face-to-face / phone customer service experience.", s:["posting"]},
    {l:"Work conditions in that posting", v:"Extended-hours office: schedules begin as early as 7:00 AM and may end as late as 8:00 PM. Weekend work may be required on occasion. License Specialists wear a body-worn camera during all work hours.", s:["posting"]},
    {l:"How you apply", v:"Through CAPPS Recruit. Work in Texas applicants must also answer the supplemental questions. The application must list complete job histories (title, employer, dates, supervisor name and phone, duties). A r\u00e9sum\u00e9 does not replace that. Only selected candidates are contacted.", s:["posting","capps","wit"]}
  ],
  gaps: [
    "I could not find DPS publishing its test or interview format for License Specialist / CSR jobs. The interview questions in this app are practice questions, not DPS\u2019s official list.",
    "The posting says schedules can start as early as 7:00 AM and end as late as 8:00 PM. Your availability is Monday to Friday from 2:00 PM. Ask DPS what hours the specific office needs before you apply, and be honest in the application.",
    "The Killeen posting has closed. Open postings for DFW offices change often. Search \u201cDPS - DLD - License Specialist\u201d on CAPPS Recruit or WorkInTexas.",
    "I read the posting through a job-board copy because the CAPPS site needs a sign-in. The wording is DPS\u2019s, but confirm the details on the live posting."
  ]
};

/* ---------- FLASHCARDS / QUIZ (cat, front, back, sources) ---------- */
var CARDS = [
 /* Fees */
 {c:"Fees",q:"Class A, B or C driver license, age 18 to 84, new or renewal: fee and term?",a:"$33 (includes a $1 admin fee). Expires 8 years later, on the birthday.",s:["fees"]},
 {c:"Fees",q:"Driver license, age 85 and older, new or renewal: fee and term?",a:"$9. Expires after 2 years.",s:["fees"]},
 {c:"Fees",q:"Driver license, under 18, new: fee and term?",a:"$16. Expires on the 18th birthday.",s:["fees"]},
 {c:"Fees",q:"Replacement DL or ID (lost, stolen, damaged, change of address or name)?",a:"$11. The expiration date does not change.",s:["fees"]},
 {c:"Fees",q:"ID card, age 59 and younger, new or renewal?",a:"$16. Valid 6 years.",s:["fees"]},
 {c:"Fees",q:"ID card, age 60 and older, new or renewal?",a:"$6. Valid 6 years.",s:["fees"]},
 {c:"Fees",q:"Learner license, under 18?",a:"$16. Expires on the 18th birthday.",s:["fees"]},
 {c:"Fees",q:"Adding a motorcycle class to an existing driver license?",a:"$16. The license expiration date does not change.",s:["fees"]},
 {c:"Fees",q:"Class M (motorcycle only) license, new?",a:"$33.",s:["fees"]},
 {c:"Fees",q:"Commercial driver license (CDL), age 18 to 84, new or renewal?",a:"$97. Expires in 8 years.",s:["fees"]},
 {c:"Fees",q:"Commercial Learner Permit (CLP), original?",a:"$25. Expires 180 days after issue.",s:["fees"]},
 {c:"Fees",q:"Limited-term driver license (temporary visitors)? Limited-term ID?",a:"Driver license $33, ID card $16. Expires when the period of lawful presence expires.",s:["fees"]},
 {c:"Fees",q:"Which disabled veterans get a free DL or ID, and which license is excluded?",a:"Veterans rated at least 60% service-connected disabled who meet the requirements. The exemption does not apply to a CDL.",s:["fees","vets"]},
 {c:"Fees",q:"Is the $1 administrative fee charged on mail-in transactions?",a:"No. The $1 admin fee is not charged for transactions done through the mail.",s:["fees"]},
 {c:"Fees",q:"What payments do driver license offices accept?",a:"Credit cards, cash, checks, money orders and tap-to-pay (Apple Pay, Google Pay).",s:["fees"]},
 /* Documents */
 {c:"Documents",q:"How can a customer prove identity?",a:"ONE primary document, OR TWO secondary documents, OR ONE secondary plus TWO supporting documents.",s:["identity"]},
 {c:"Documents",q:"Name on the documents does not match. What is required?",a:"Legal name-change proof: marriage license, divorce decree, revised birth certificate, court-ordered name change, or a DSHS marriage verification letter. Original or certified copy only. Not laminated. No photocopies.",s:["identity"]},
 {c:"Documents",q:"Is a laminated birth certificate acceptable?",a:"No. Laminated copies are not accepted, and neither are photocopies.",s:["identity"]},
 {c:"Documents",q:"Texas residency: how many documents, and what must they show?",a:"Two printed documents with the customer\u2019s name and Texas residential address. One must show the person has lived in Texas at least 30 days.",s:["residency"]},
 {c:"Documents",q:"How old can a utility bill or bank statement be as proof of residency?",a:"Dated within 180 days of the application date.",s:["residency"]},
 {c:"Documents",q:"Two statements for the same service for different months. Do they count as two documents?",a:"No. Same service, different months does not count. (Two different services from the same local government utility, such as water and gas, are fine.)",s:["residency"]},
 {c:"Documents",q:"Customer cannot provide two residency documents. What may they do?",a:"They may be eligible to complete a Texas Residency Affidavit.",s:["residency"]},
 {c:"Documents",q:"How is the Social Security Number checked?",a:"Electronically with the Social Security Administration (SSOLV) during issuance. If it does not verify, the customer must contact SSA to fix it before the license is issued.",s:["ssn"]},
 {c:"Documents",q:"Someone is not eligible for an SSN. What form do they sign, and can they get a CDL?",a:"Social Security Number Affidavit (Form DL-13). No. Not eligible for an SSN means not eligible for a CDL.",s:["ssn"]},
 {c:"Documents",q:"Is the SSN printed on the card or stored in the barcode?",a:"No. It is not printed and not stored in the bar code.",s:["ssn"]},
 {c:"Documents",q:"What does a REAL ID compliant Texas card look like?",a:"A circle with an inset star in the upper right corner. Texas started issuing them on October 10, 2016.",s:["realid"]},
 {c:"Documents",q:"Card has no star. Where is it still good after May 7, 2025?",a:"For state purposes such as driving (DL), banking and voting. Not for federal purposes such as boarding a domestic flight.",s:["realid"]},
 {c:"Documents",q:"What does the REAL ID Act require proof of?",a:"Identity, date of birth, Social Security number, lawful status, and primary residence address.",s:["realid"]},
 /* Procedures */
 {c:"Procedures",q:"Online or phone renewal: who is eligible?",a:"Renewed in person last time; license expires within 2 years or expired under 2 years ago; 18 or older; under 79; no Hazmat endorsement; valid (not suspended) with no warrants or tickets; U.S. citizen with SSN on record.",s:["renew"]},
 {c:"Procedures",q:"How early or late can a license be renewed?",a:"Up to 2 years before or after it expires. A CDL can only be renewed up to 1 year before.",s:["renew"]},
 {c:"Procedures",q:"A license has been expired more than 2 years. What now?",a:"It cannot be renewed. The customer applies as a new applicant.",s:["renew"]},
 {c:"Procedures",q:"What changes at age 79?",a:"Renewal must be done in person. Ages 79 to 84 get an 8-year license; 85 and older get a 2-year license. There is no mandatory driving test just because of age.",s:["senior","fees"]},
 {c:"Procedures",q:"Age 65+, U.S. citizen, REAL ID compliant DL: how can they trade the DL for an ID card without a visit?",a:"Through their Texas-by-Texas account using the \u201cSurrender DL for ID\u201d option.",s:["senior","id"]},
 {c:"Procedures",q:"What does the online duplicate need?",a:"Name, driver license or ID number, date of birth, last four digits of SSN, and the audit number from the most recent card.",s:["replace"]},
 {c:"Procedures",q:"How soon must an address change be made?",a:"Within 30 days after moving. It is processed as a replacement ($11).",s:["change"]},
 {c:"Procedures",q:"Can a person with a driver license also get an ID card?",a:"No, not unless they surrender the driver license when they apply.",s:["id"]},
 {c:"Procedures",q:"How are in-office services scheduled?",a:"All in-office services are by appointment. A kiosk in the office can book same-day or another day if one is available.",s:["appt"]},
 {c:"Procedures",q:"After issuance, what does the customer get and when?",a:"A temporary license (check it for errors before leaving). The card arrives by mail in about 2 to 3 weeks.",s:["apply"]},
 /* Teens */
 {c:"Teens and new drivers",q:"Learner license: who can apply and what is needed?",a:"Ages 15 to 17. Driver education classroom hours (6 concurrent or 24 block), plus a diploma, GED, or a Verification of Enrollment and Attendance (VOE). Parent or guardian must authorize.",s:["teen"]},
 {c:"Teens and new drivers",q:"How long is a VOE valid?",a:"30 days from issuance, or 90 days if issued June through August. It shows enrollment and at least 90% attendance.",s:["teen"]},
 {c:"Teens and new drivers",q:"Learner license holding period?",a:"At least 6 months, unless the person turns 18. A suspension adds days to the 6 months.",s:["teen","gdl"]},
 {c:"Teens and new drivers",q:"What must a learner license driver have in the car, and what is banned?",a:"A licensed adult 21 or older in the front passenger seat. No cell phone use, including hands-free, except an emergency.",s:["teen"]},
 {c:"Teens and new drivers",q:"Provisional license: what is required?",a:"Learner license (or MRDL) held at least 6 months, age 16, state-approved driver education (classroom and behind-the-wheel), and the Impact Texas Teen Driver (ITTD) program.",s:["gdl"]},
 {c:"Teens and new drivers",q:"Provisional license restrictions under 18?",a:"No more than one passenger under 21 unless family. No driving midnight to 5 a.m. except work, school or emergencies. No wireless devices, even hands-free.",s:["gdl"]},
 {c:"Teens and new drivers",q:"Impact Texas Drivers certificate: lengths, who, and how long valid?",a:"ITTD is 2 hours (ages 15 to 17). ITAD is 1 hour (18 to 24 who need adult drivers ed, and 25+). Valid 90 days. Required before the driving skills test.",s:["itd"]},
 {c:"Teens and new drivers",q:"First license at 18 to 24: what education is required? At 25+?",a:"Six-hour adult driver education course (waived for new residents 18+ surrendering a valid, unexpired license). No driver ed requirement at 25 and older.",s:["apply"]},
 {c:"Teens and new drivers",q:"Hardship license (MRDL): who and how long?",a:"Applicant at least 15 and under 16 with a necessity to drive. Skips the 6-month learner hold. Expires on the next birthday.",s:["gdl"]},
 /* New residents */
 {c:"New residents",q:"How long can a new resident drive on a valid out-of-state license?",a:"Up to 90 days after moving to Texas.",s:["moving"]},
 {c:"New residents",q:"New resident 18+ with a valid U.S. license (or one expired under 2 years): what tests?",a:"They surrender it and are exempt from the knowledge and skills exams (and from ITD and adult driver ed).",s:["moving"]},
 {c:"New residents",q:"Which countries have license reciprocity with Texas?",a:"France, Germany, South Korea, United Arab Emirates and Taiwan.",s:["moving"]},
 {c:"New residents",q:"Foreign license that is not in English or Spanish?",a:"It must be translated by a translation service or the consulate before arriving in Texas.",s:["moving"]},
 {c:"New residents",q:"What vehicle items do new residents bring?",a:"Evidence of current Texas registration and proof of insurance for each vehicle owned (or a statement that they own none).",s:["apply","moving"]},
 {c:"New residents",q:"Active-duty or recently discharged member with an expired out-of-state DL?",a:"May skip the written and skills tests with a valid military ID and proof that the previous state allows a military extension. Discharged within the last 90 days.",s:["vets","moving"]},
 /* Special services */
 {c:"Special services",q:"Who gets the VETERAN designation?",a:"Veterans honorably discharged or with a general (under honorable conditions) discharge. Proof such as a DD-214. Free with an original, renewal or change.",s:["vets"]},
 {c:"Special services",q:"DISABLED VETERAN designation?",a:"At least 50% disabled, or 40% with a lower extremity amputation. VA disability letter required.",s:["vets"]},
 {c:"Special services",q:"Organ donor registration: what does it cover?",a:"Donate Life Texas registry, offered when applying or renewing. It covers donation after death only, not living donation.",s:["donate"]},
 {c:"Special services",q:"CLP rules: how long to hold before the skills test?",a:"At least 14 days. Valid 180 days. Needs a valid base Texas license and an SSN.",s:["cdl"]},
 {c:"Special services",q:"CDL knowledge tests: language?",a:"English only since June 1, 2026. Applicants must be able to read and speak English well enough, including highway signs.",s:["cdl"]},
 {c:"Special services",q:"CDL endorsement codes?",a:"H hazmat, N tank, P passengers, S school bus, T double/triple trailers, X hazmat plus tank.",s:["endors"]},
 {c:"Special services",q:"Restriction code A? B? C?",a:"A = corrective lenses. B = licensed adult 21+ in front seat. C = daytime driving only.",s:["endors"]},
 /* Privacy */
 {c:"Privacy and service",q:"What does the federal DPPA say about motor vehicle records?",a:"A state DMV and its employees may not knowingly disclose personal information from motor vehicle records except for permitted uses listed in the law.",s:["dppa"]},
 {c:"Privacy and service",q:"What is \u201chighly restricted\u201d personal information under the DPPA?",a:"Photograph or image, Social Security number, and medical or disability information. It needs the person\u2019s express consent, with only a few narrow exceptions.",s:["dppa"]},
 {c:"Privacy and service",q:"Which Texas law covers disclosure of motor vehicle records?",a:"Texas Transportation Code Chapter 730, the Motor Vehicle Records Disclosure Act.",s:["tn730"]},
 {c:"Privacy and service",q:"What feedback routes does DPS publish for customers?",a:"A customer satisfaction survey, a webform to commend a DPS employee, and complaints to the Office of Inspector General (InspectorGeneral@dps.texas.gov).",s:["compact"]},
 {c:"Privacy and service",q:"A simple de-escalation order that works at a counter?",a:"Stay calm. Listen. Acknowledge the feeling. Explain the rule in plain words. Offer the options you do have. Involve a supervisor if it gets abusive or unsafe.",s:["practice"]}
];

/* ---------- MARYLAND MVA vs TEXAS DPS ---------- */
var COMPARE = [
 {t:"Agency and jobs", md:"MDOT Motor Vehicle Administration (MVA). Handles licenses, ID cards and vehicle titles and tags in one agency.", tx:"Texas DPS Driver License Division handles licenses and ID cards. Vehicle registration goes through the Texas DMV; DPS only asks new residents for proof of registration.", s:["mdFees","apply"]},
 {t:"Standard license: renewal fee and term", md:"$64 for an 8-year license (fees effective Sep 1, 2025).", tx:"$33 for 8 years (age 18 to 84). $9 for 2 years at 85+.", s:["mdFees","fees"]},
 {t:"Duplicate / corrected license", md:"$30.", tx:"$11. Same fee for a name or address change.", s:["mdFees","fees"]},
 {t:"ID card", md:"$40 new or renewal, up to 8 years. No fee at 65 or older.", tx:"$16 at 59 and younger. $6 at 60 and older. Valid 6 years.", s:["mdFees","fees"]},
 {t:"Proof of residency", md:"Two documents with name and Maryland address.", tx:"Two printed documents with name and Texas address. One must show 30 days in Texas. Bills and statements within 180 days. Residency affidavit if two are not available.", s:["mdNew","residency"]},
 {t:"Social Security number", md:"Proof of SSN: card, W-2 or pay stub, or 1099 showing the full number.", tx:"The SSN is given on the application and verified electronically with SSA. If it does not verify, the person must fix it with SSA first.", s:["mdNew","ssn"]},
 {t:"Moving in from another state", md:"60 days to get a Maryland license (30 days for a CDL). A valid license, or one expired within the past 12 months, can be exchanged.", tx:"Can drive on a valid out-of-state license up to 90 days. Tests are waived for a valid license or one expired no more than 2 years (age 18+).", s:["mdNew","moving"]},
 {t:"Renewal timing and limits", md:"Renew up to 1 year before expiration. Expired 1 year or more means apply as a new applicant (vision, knowledge and driving tests).", tx:"Renew up to 2 years before or after expiration. Expired more than 2 years means apply as a new applicant.", s:["mdRenew","renew"]},
 {t:"Vision", md:"Age 40+: a recent vision exam (within 2 years) is needed to renew online or by mail. New residents need vision screening within the past 24 months.", tx:"The vision exam is passed at the office during in-person renewal and new applications.", s:["mdRenew","mdNew","apply"]},
 {t:"Older drivers", md:"I did not find an age-based in-person rule on the Maryland pages I read.", tx:"Age 79+: renewal must be in person. 79 to 84 get 8 years, 85+ get 2 years.", s:["mdRenew","senior"]},
 {t:"How customers are seen", md:"Make an appointment to visit an MVA branch when an in-person visit is required.", tx:"All in-office services are by appointment. A kiosk can book same-day or another day if one is open.", s:["mdRenew","appt"]},
 {t:"Job title", md:"Your 2024 Maryland role: Customer Service Representative. Same core skills: check documents, explain rules, collect fees.", tx:"DPS counter job: License Specialist (class 0171). State class CSR I is 0132.", s:["saoJD","posting"]}
];
