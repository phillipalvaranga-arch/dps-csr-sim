/* Practice scenarios. Every customer, name, document and situation is FICTIONAL. No real ID numbers. */
function st(k,q,a,w,why,s){return {k:k,q:q,a:a,w:w,why:why,s:s};}
var KIND = {docs:"Verify documents",elig:"Eligibility",fee:"Correct fee",next:"Next step",refuse:"Say it right",comm:"Customer service"};
var TYPES = {
  service:"Everyday service", senior:"Senior renewal", teen:"Teen / first license", outofstate:"Out-of-state transfer",
  namechange:"Name change mismatch", realid:"REAL ID", missing:"Missing documents", fraud:"Fraud red flag",
  privacy:"Privacy (DPPA)", angry:"Angry customer", language:"Language barrier", cdl:"CDL basics", veteran:"Veterans"
};
var SCEN = [
/* ---- EASY ---- */
{id:"s01",type:"service",diff:1,name:"Marisol Vega",age:44,mood:"calm",
 says:"My license expires in about five months. I\u2019d like to renew today at the counter.",
 request:"Renew Class C license in person",
 docs:["Texas Class C driver license (sample card, not expired, star on card)","Record check: renewed in person last time, U.S. citizen on record, SSN on file, no suspensions"],
 steps:[
  st("elig","What do you tell her about how she can renew?","She appears eligible to renew online or by phone, but she can still renew in person at this appointment.",["She must renew in person because she renewed in person last time.","She cannot renew until she is within 30 days of expiring.","She has to retake the knowledge exam first."],"Online or phone renewal is open to people who renewed in person last time, whose license expires within 2 years, who are under 79 and U.S. citizens with an SSN on record. A license can be renewed up to 2 years before it expires.",["renew"]),
  st("fee","What is the fee for her in-person renewal?","$33 for an 8-year license (includes the $1 admin fee).",["$16","$11","$97"],"Class A, B or C renewal for ages 18 to 84 is $33 and expires 8 years after the previous expiration date.",["fees"]),
  st("next","What is the correct next step?","Confirm identity and citizenship on record, take signature, thumbprints and photo, pass the vision exam, collect the fee, issue a temporary license.",["Send her to take the knowledge and driving tests.","Issue the permanent card at the counter today.","Ask for two new residency documents and a birth certificate."],"In-person renewal includes the application, proof of identity, biometrics, photo, fee and vision exam. A temporary license is issued and the card comes by mail in about 2 to 3 weeks.",["renew","apply"])
 ]},
{id:"s02",type:"service",diff:1,name:"Marvin Ostrander",age:66,mood:"friendly",
 says:"I wear glasses. Do I really have to take the eye test again?",
 request:"In-person renewal, Class C",
 docs:["Texas Class C driver license (sample card, expires in two months)","He wears glasses and has them with him"],
 steps:[
  st("elig","How do you answer his question?","Yes. The vision exam is part of an in-person renewal. He can take it with his glasses, and a corrective-lens restriction (code A) may apply.",["No. Drivers over 65 skip the eye test.","Only if he forgot his glasses.","A note from his eye doctor replaces the exam."],"Passing the vision exam is a step in the in-person renewal. Restriction code A means driving with corrective lenses.",["renew","endors"]),
  st("fee","What fee applies at age 66?","$33 for an 8-year license.",["$9","$6","$11"],"The $9 fee starts at age 85. Ages 18 to 84 pay $33.",["fees"])
 ]},
{id:"s03",type:"service",diff:1,name:"Tamika Brooks",age:29,mood:"worried",
 says:"I lost my license at the lake. I don\u2019t have my old card with me. Can I just print a new one online?",
 request:"Replacement driver license",
 docs:["No license card","U.S. passport (sample, unexpired)","She does not remember the audit number printed on her old card"],
 steps:[
  st("elig","Can she order the replacement online right now?","No. The online replacement needs her DL number, date of birth, last four of SSN and the audit number from her most recent card.",["Yes, her name and date of birth are enough.","Yes, if she pays a rush fee.","No replacement is allowed without a police report."],"DPS says the audit number is required for online replacement and DPS cannot give it out. Without it she makes an appointment at an office.",["replace"]),
  st("fee","What is the replacement fee?","$11",["$33","$16","$9"],"A replacement of a lost, stolen or damaged license is $11.",["fees"]),
  st("next","What does she need at the office?","The replacement application and one identity document (primary, secondary or supporting), plus citizenship and SSN if not already on record. Biometrics and photo. The expiration date does not change.",["A full new application with two residency documents and a knowledge test.","A renewal for 8 more years.","A notarized statement from a witness."],"For a replacement only one identity document is required. The current expiration date stays the same.",["replace","fees"])
 ]},
{id:"s04",type:"service",diff:1,name:"Luis Moreno",age:38,mood:"worried",
 says:"I moved six weeks ago. Am I in trouble? I forgot to change my address.",
 request:"Change of address",
 docs:["Texas driver license (sample, valid)","New apartment lease (sample)"],
 steps:[
  st("elig","What do you tell him?","Texas expects the address to be changed within 30 days of moving. We can process the change now. Online is the fastest way if he is eligible.",["It is too late. He has to apply as a new applicant.","He has to wait until his next renewal.","He needs to take a new vision and knowledge test."],"The address on a license or ID must be changed within 30 days after moving. A change is done online, by mail or in person.",["change"]),
  st("fee","What is the fee to change the address?","$11 (replacement fee).",["$33","$16","There is no fee."],"Changing address or name is processed as a replacement and costs $11.",["fees","change"]),
  st("next","What happens to the expiration date?","It stays the same. A card with the new address is issued.",["It restarts as a new 8-year license.","It moves to his next birthday.","He is given a 2-year license."],"A replacement does not change the current expiration date.",["fees"])
 ]},
{id:"s05",type:"service",diff:1,name:"Jordan Ellis",age:41,mood:"friendly",
 says:"I want an ID card too so I can leave my license at home.",
 request:"ID card while holding a driver license",
 docs:["Valid Texas driver license (sample)"],
 steps:[
  st("elig","Can he have both a driver license and an ID card?","No. A person who holds a driver license can only get an ID card by surrendering the license when applying.",["Yes, many Texans carry both.","Yes, for $6.","Yes, but only with a REAL ID star."],"DPS states that if you hold a driver license you are not eligible for an ID card unless you surrender the license at the time of application.",["id"]),
  st("fee","If he surrenders the license and gets an ID card, what is the fee at age 41?","$16 (age 59 and younger, valid 6 years).",["$6","$11","$33"],"ID card fee is $16 for age 59 and younger and $6 at 60 and older.",["fees"]),
  st("refuse","Which reply is clear and respectful?","\u201cTexas allows either a license or an ID card, not both. If you want the ID, we surrender your license when you apply.\u201d",["\u201cThat\u2019s the rule, nothing I can do.\u201d","\u201cFine, I\u2019ll issue both just this once.\u201d","\u201cWhy would anyone want that? That\u2019s silly.\u201d"],"State the rule, why it applies and what he can do. Never bend a rule to avoid friction.",["id","practice"])
 ]},
{id:"s06",type:"service",diff:1,name:"Sarah Linden",age:39,mood:"friendly",
 says:"While I\u2019m renewing, can I sign up to be an organ donor? Does that mean a living kidney donation too?",
 request:"Organ donor question during renewal",
 docs:["Texas driver license (sample, expires soon)"],
 steps:[
  st("next","What do you tell her?","She can register with Donate Life Texas during the transaction. Registration covers donation after death only. Living donation is separate.",["Registering commits her to living kidney donation.","Only a doctor can register her.","There is a $10 registration charge."],"Donate Life Texas is the state registry offered when applying or renewing. Registering through DPS only covers donation after death.",["donate"]),
  st("fee","What is the renewal fee at her age?","$33",["$16","$11","$9"],"Ages 18 to 84 pay $33 for a renewal.",["fees"])
 ]},
{id:"s07",type:"service",diff:1,name:"Raymond Teague",age:55,mood:"angry",
 says:"I drove an hour and a half! Your website made it sound like I could just walk in!",
 request:"Duplicate license, no appointment",
 docs:["No documents ready yet"],
 steps:[
  st("comm","What is the best first response?","\u201cI\u2019m sorry about the drive. Let me see what I can do to help you today.\u201d Then explain calmly.",["\u201cThat\u2019s not my fault. Read the website.\u201d","\u201cCalm down, sir.\u201d","Serve him immediately to avoid a scene."],"De-escalation starts with acknowledging the person and the inconvenience, then moving to what you can do.",["practice"]),
  st("elig","What is the actual rule?","All in-office services are by appointment. A kiosk in the office can book a same-day or later appointment if one is available.",["Walk-ins are served after all appointments.","Duplicates are never done in offices.","He can only be served if he calls first."],"DPS offers in-office services by appointment only. Customers without one can use a kiosk to schedule if a slot is open.",["appt"]),
  st("fee","What will the duplicate cost him when he is seen?","$11",["$33","$16","$6"],"A replacement card is $11.",["fees"])
 ]},
{id:"s08",type:"service",diff:1,name:"Owen Callahan",age:27,mood:"calm",
 says:"I never got a license. I\u2019d like to get my first one now.",
 request:"First driver license, adult 27",
 docs:["U.S. passport (primary identity and citizenship)","Two Texas residency documents (lease and electric bill, within 180 days)","SSN given on the application","No driver education certificate"],
 steps:[
  st("elig","What are his requirements at age 27?","No driver education course at 25 and older, but he needs the Impact Texas Adult Drivers certificate before the driving skills test, plus the vision, knowledge and skills tests.",["He needs a 6-hour adult driver ed course.","He needs a 24-hour course.","He must hold a learner license for 6 months."],"Adult driver ed is required for first licenses at ages 18 to 24 only. The ITD certificate is required before the skills test.",["apply","itd"]),
  st("fee","What is the new-license fee?","$33 for an 8-year license.",["$16","$11","$97"],"A new Class C license for ages 18 to 84 is $33.",["fees"])
 ]},
/* ---- MEDIUM ---- */
{id:"s09",type:"senior",diff:2,name:"Walter Haines",age:80,mood:"friendly",
 says:"(His daughter) Can Dad just renew online? He\u2019s been driving a long time.",
 request:"Renewal, age 80",
 docs:["Texas Class C license (sample, expires next month)","Daughter is with him"],
 steps:[
  st("elig","Can he renew online?","No. At 79 or older Texas requires renewal in person at a driver license office.",["Yes. Online renewal is allowed until 85.","Yes, if his doctor writes a letter.","No. He must take the driving test every time."],"DPS requires drivers 79 and older to renew in person.",["senior"]),
  st("fee","What fee applies at 80?","$33 (ages 18 to 84).",["$9","$16","$11"],"The $9 fee starts at 85.",["fees"]),
  st("next","What happens at the visit?","A specialist reviews his medical history to decide if extra testing is needed. Vision exam, photo, thumbprints and fee. He gets an 8-year license.",["An automatic driving test because of his age.","He gets a 2-year license.","He must give up his license for an ID card."],"There are no mandatory driving tests based on age alone. Ages 79 to 84 get an 8-year license.",["senior"])
 ]},
{id:"s10",type:"senior",diff:2,name:"Edith Marlow",age:86,mood:"worried",
 says:"I know I\u2019m late, my license ran out five months ago. How much is this going to cost me?",
 request:"Renewal, age 86, expired 5 months",
 docs:["Texas Class C license (sample, expired five months ago)","Citizenship already on record"],
 steps:[
  st("elig","Can she renew, or does she start over?","She can still renew. It has been expired under 2 years, and at 79+ she renews in person, which she is doing.",["She must apply as a new applicant because it expired.","She can renew online.","She must wait until she is 90."],"A license can be renewed up to two years after it expires. Drivers 79+ renew in person.",["renew","senior"]),
  st("fee","What is her fee?","$9 (age 85 and older).",["$33","$16","$11"],"Age 85 and older pay $9.",["fees"]),
  st("next","How long will her new license be valid?","2 years.",["8 years","4 years","6 years"],"Ages 85 and over get a 2-year license.",["senior","fees"])
 ]},
{id:"s11",type:"senior",diff:2,name:"Harold Pierce",age:67,mood:"calm",
 says:"I\u2019m done driving. Can I get an ID card instead without sitting in your waiting room?",
 request:"Surrender license for ID card",
 docs:["REAL ID compliant Texas driver license (sample, star)","U.S. citizen on record"],
 steps:[
  st("elig","Can he do this without a visit?","Yes. U.S. citizens 65 or older with a REAL ID compliant license can surrender it for an ID card online through Texas by Texas.",["No. ID cards always need an office visit.","Only at 79 or older.","Only by mail with a doctor\u2019s note."],"The online option is for seniors 65+, U.S. citizens, holding a REAL ID compliant DL or CDL.",["id","senior"]),
  st("fee","If he came to the office instead, what is the ID fee?","$6 (age 60 and older).",["$16","$11","$33"],"ID cards at 60 and older are $6.",["fees"]),
  st("next","What steps do you give him?","Sign in to his Texas by Texas account, choose Surrender DL for ID, and submit the information. He can call 1-866-DL-RENEW to check status.",["Mail his old license to Austin with a check.","Walk in tomorrow with no appointment.","Take a vision exam online first."],"DPS lists the TxT steps and the 1-866-DL-RENEW status line.",["senior"])
 ]},
{id:"s12",type:"outofstate",diff:2,name:"Tyrone Whitaker",age:34,mood:"calm",
 says:"I moved from Ohio two months ago. I have my Ohio license. What do I need?",
 request:"Transfer out-of-state license",
 docs:["Valid Ohio driver license (sample card)","U.S. passport (sample)","Two Texas residency documents (lease and utility bill)","Vehicle registered in Texas, insurance card"],
 steps:[
  st("elig","What exams does he take?","None. He surrenders the Ohio license and is exempt from the knowledge and skills exams.",["Both knowledge and skills exams.","Only the knowledge exam.","He must hold a learner license for 6 months."],"New residents 18+ with a valid out-of-state U.S. license surrender it and skip the knowledge and skills exams.",["moving"]),
  st("fee","What fee does he pay?","$33",["$16","$11","$48"],"A new license for ages 18 to 84 is $33.",["fees"]),
  st("next","What else happens at the counter?","Vision exam, photo, thumbprints, evidence of Texas vehicle registration and proof of insurance. He surrenders the Ohio license.",["He keeps the Ohio license as a backup.","He must complete the ITD course.","He must complete a 6-hour adult driver course."],"New residents surrendering an out-of-state license show vehicle registration and insurance. ITD and adult driver ed are waived.",["apply","moving"])
 ]},
{id:"s13",type:"outofstate",diff:2,name:"Helen Castillo",age:52,mood:"calm",
 says:"My Arizona license expired about 14 months ago. I assume I have to start from scratch?",
 request:"Transfer expired out-of-state license",
 docs:["Arizona license, expired 14 months ago (sample)","U.S. birth certificate, certified (sample)","SSN card and bank statement (supporting documents)","Two Texas residency documents"],
 steps:[
  st("elig","Does she have to take the tests?","No. A license not expired more than 2 years is exempt from the knowledge and skills exams, ITD and adult driver ed for ages 18+.",["Yes. An expired license needs full testing.","Only if expired over 90 days.","Only the skills test."],"DPS waives the exams for a valid out-of-state license or one not expired more than two years.",["moving"]),
  st("fee","What is the fee?","$33",["$16","$9","$11"],"New Class C license, ages 18 to 84.",["fees"])
 ]},
{id:"s14",type:"teen",diff:2,name:"Caleb Whitmore (with mother Denise)",age:15,mood:"anxious",
 says:"(Mother) He finished his classroom hours. We brought everything the website listed.",
 request:"First learner license, age 15",
 docs:["Driver ed certificate for 6-hour classroom course (sample)","VOE form issued 10 days ago, shows 90%+ attendance","Certified birth certificate, Social Security card and school report card","Mother present with her own ID; two residency documents; SSN checked electronically"],
 steps:[
  st("docs","Are the requirements met?","Yes. Age 15 to 17, classroom ed done, VOE under 30 days old, parent present, and identity shown with a certified birth certificate plus two supporting documents.",["No. He needs the Impact Texas Teen Drivers certificate first.","No. A learner license always needs the 24-hour course.","No. The VOE must be signed by DPS."],"The ITTD certificate is for the provisional license. The classroom requirement is 6 hours concurrent or 24 hours block.",["teen","identity"]),
  st("fee","What is the learner license fee?","$16",["$33","$11","$9"],"A learner license under 18 is $16 and expires on the 18th birthday.",["fees"]),
  st("next","What do you review with them before they leave?","The learner needs a licensed adult 21+ in the front passenger seat, no cell phone use including hands-free, and a 6-month hold.",["He may drive alone between 5 AM and midnight.","Hands-free calls are allowed.","The hold period is 90 days."],"Learner license restrictions: adult 21+ in the front seat, no cell phone use, held at least six months unless he turns 18.",["teen"])
 ]},
{id:"s15",type:"teen",diff:2,name:"Jaylen Pruett (with father)",age:16,mood:"anxious",
 says:"(Father) He\u2019s been driving great. He turned 16, so he can have his provisional now, right?",
 request:"Provisional license",
 docs:["Learner license issued 4 months ago","Driver ed completed","ITTD certificate (sample)"],
 steps:[
  st("elig","Is he eligible today?","Not yet. A learner license must be held at least 6 months before a provisional license.",["Yes. Age 16 is enough.","Yes, since he has the ITTD certificate.","Yes, if his father vouches."],"Provisional license requires holding the learner license (or MRDL) at least 6 months, age 16, driver ed and ITTD.",["gdl"]),
  st("refuse","Which explanation is best?","\u201cHe\u2019s doing the right things. Texas requires a full 6 months with the learner license first, so he can come back then and we\u2019ll move quickly.\u201d",["\u201cNot today. Next.\u201d","\u201cI can\u2019t help it, you should have read the rules.\u201d","\u201cAsk your lawyer.\u201d"],"Be clear, kind and specific about what must happen next.",["gdl","practice"]),
  st("next","What should they bring when he is eligible?","The ITTD certificate (valid 90 days), driver ed completion and the learner license. The skills test must be passed.",["A letter from his school principal.","A new VOE form.","Nothing more is needed."],"ITD certificates are valid for 90 days and are required before the driving skills test.",["itd","gdl"])
 ]},
{id:"s16",type:"teen",diff:2,name:"Marcus Hollander",age:20,mood:"calm",
 says:"I never got a license. My friends drive me everywhere. I want it done today.",
 request:"First license, age 20",
 docs:["U.S. passport (sample)","Two residency documents","No driver education certificate"],
 steps:[
  st("elig","What is missing?","A 6-hour adult driver education course is required for first-time applicants 18 through 24. He also needs the ITD certificate before the skills test.",["Nothing. Driver ed is only for minors.","Only a parent\u2019s signature.","Only the vision exam."],"Adult driver education (6 hours) applies to first-time applicants 18 to 24.",["apply","itd"]),
  st("refuse","Which reply works?","\u201cI can\u2019t finish today without the 6-hour adult driver ed certificate. Once you have it and the ITD certificate, we can test you.\u201d",["\u201cYou should have come prepared.\u201d","\u201cI\u2019ll skip it this once.\u201d","\u201cThat\u2019s just how it is.\u201d"],"Say what is missing, why it matters and what to bring back.",["apply","practice"]),
  st("fee","What fee will apply at issuance?","$33",["$16","$9","$11"],"A new license at ages 18 to 84.",["fees"])
 ]},
{id:"s17",type:"namechange",diff:2,name:"Angela Fontaine",age:45,mood:"calm",
 says:"I\u2019m divorced and I want my maiden name back on my license.",
 request:"Name change on current license",
 docs:["Texas driver license in married name (sample, valid)","Certified copy of divorce decree restoring her birth name","Certified birth certificate"],
 steps:[
  st("docs","Does she have what is needed?","Yes. The Texas license is a primary identity document and a certified divorce decree documents the legal name change.",["No. Divorce decrees are not accepted.","No. She also needs a court-ordered name change.","No. She must retake the knowledge exam."],"Divorce decree and marriage license are accepted name-change documents when original or certified.",["identity"]),
  st("fee","What fee applies if she changes now rather than at renewal?","$11",["$33","$16","$6"],"Change of name is processed as a replacement at $11.",["fees","change"]),
  st("next","What happens to the expiration date?","It does not change.",["It restarts at 8 years.","It moves to her next birthday.","It becomes a 2-year card."],"A replacement keeps the current expiration date.",["fees"])
 ]},
{id:"s18",type:"realid",diff:2,name:"Kenji Watanabe",age:36,mood:"calm",
 says:"I need a REAL ID before my flight next spring. Here\u2019s my stuff.",
 request:"REAL ID at renewal",
 docs:["Unexpired U.S. passport (sample)","Current lease (sample)","Electric bill dated 40 days ago (sample)","Texas driver license, no star, expires in one year","SSN verifies electronically"],
 steps:[
  st("docs","Is the paperwork acceptable?","Yes. The passport covers identity and citizenship. The lease and the bill (within 180 days) are two residency documents.",["No. Only one residency document is needed so the bill is unnecessary.","No. The passport is not valid for identity.","No. A lease is never accepted."],"REAL ID needs identity, DOB, SSN, lawful status and residence. Two residency documents are required.",["realid","residency","identity"]),
  st("fee","What fee does he pay?","$33 for an 8-year renewal.",["$11","$16","$9"],"He renews in person: age 18 to 84, $33.",["fees"]),
  st("next","What does he leave with?","A temporary license. A new card marked with the star arrives by mail in about 2 to 3 weeks.",["A star sticker on his old card.","A permanent card with a star the same day.","Nothing until a knowledge test."],"A temporary is issued; the card is mailed.",["apply","realid"])
 ]},
{id:"s19",type:"cdl",diff:2,name:"Brianne Kessler",age:31,mood:"calm",
 says:"I have a regular license. I want my Class A so I can drive a big rig.",
 request:"Start CDL Class A",
 docs:["Valid Texas Class C license (sample)","SSN verified","Medical self-certification form completed; no Commercial Learner Permit yet"],
 steps:[
  st("elig","What must happen before the CDL skills tests?","She needs a Commercial Learner Permit (CLP) and must hold it at least 14 days.",["Nothing. She can test today.","A 6-month learner hold.","A 90-day holding period."],"First-time CDL applicants must get and hold a CLP for at least 14 days.",["cdl"]),
  st("fee","What is the CLP fee?","$25",["$97","$16","$11"],"A CLP original is $25. A CDL (ages 18 to 84) is $97.",["fees"]),
  st("next","What does the CLP let her do?","Practice on public roads in a commercial vehicle with a CDL holder 21+ of the same class sitting next to her. It is valid 180 days or until her base license expires.",["Drive alone.","Use it as ID.","Carry passengers for pay."],"CLP is not valid without the base Texas license and cannot be used for identification.",["cdl"])
 ]},
{id:"s20",type:"veteran",diff:2,name:"Gerald Ashby",age:61,mood:"friendly",
 says:"I\u2019m a retired veteran with a VA disability rating. Do I pay for my renewal?",
 request:"Veteran fee exemption, Class C renewal",
 docs:["VA disability letter showing 70% service-connected rating (sample)","Honorable discharge noted","Receives VA disability compensation"],
 steps:[
  st("elig","Does he qualify for the fee exemption?","Yes. At least 60% service-connected disability, honorable discharge and disability compensation.",["No. Only 100% qualifies.","Only for ID cards.","Only after 65."],"DPS: veterans with at least a 60% rating who meet the requirements may get a free DL or ID.",["vets"]),
  st("fee","What is his fee?","Free.",["$33","$16","$6"],"Disabled veterans (60%): new or renewal is free.",["fees","vets"]),
  st("docs","What proof do you need to see?","A signed VA disability letter, or official documents showing his honorable discharge, rating and compensation.",["A DMV letter.","A neighbor\u2019s reference.","A hospital bill."],"Veterans present a signed VA disability letter or official documents.",["vets"])
 ]},
{id:"s21",type:"veteran",diff:2,name:"Anthony Greer",age:44,mood:"friendly",
 says:"I got a general discharge under honorable conditions. Can I still have VETERAN on my license?",
 request:"Veteran designation at renewal",
 docs:["DD-214 (sample description)","Texas license (sample)"],
 steps:[
  st("elig","Is he eligible?","Yes. Honorable discharge or a general (under honorable conditions) discharge qualifies.",["No. Only honorable discharges qualify.","Only with a VA disability rating.","Only after 10 years."],"Veteran designation eligibility covers honorable or general under honorable conditions.",["vets"]),
  st("fee","What does the designation cost with his renewal?","Nothing extra. The designation is free with an original, renewal or change. His renewal fee is still $33.",["$16 extra.","$11 extra.","His renewal is free."],"The designation is free when applying for an original or renewal license; the usual fee applies.",["vets","fees"])
 ]},
{id:"s22",type:"angry",diff:2,name:"Brenda Kowalczyk",age:48,mood:"angry",
 says:"I\u2019ve waited an hour and now you tell me I\u2019m missing something? This is ridiculous!",
 request:"New license, missing a residency document",
 docs:["U.S. passport (sample)","One residency document: car insurance card in her name and address","No second residency document"],
 steps:[
  st("comm","What is the best response?","\u201cI understand how frustrating that is after waiting. Let me show you exactly what we still need and the quickest way to get it.\u201d",["\u201cYou should have read the checklist.\u201d","\u201cI don\u2019t make the rules.\u201d","\u201cIf you keep yelling I\u2019ll call security.\u201d"],"Acknowledge, then focus on the fix.",["practice"]),
  st("docs","What is the problem with her documents?","Texas requires two residency documents, and one must show she has lived in Texas at least 30 days. She has one.",["Residency is not required for first licenses.","One residency document is enough.","Insurance cards are never accepted."],"Two printed documents with the name and Texas address are required.",["residency"]),
  st("next","What options can you offer?","She can bring a second acceptable document, or if she cannot, she may be eligible for a Texas Residency Affidavit.",["Skip the requirement today.","Accept a handwritten note.","Mail the license without it."],"The residency page allows an affidavit when two documents cannot be provided.",["residency"])
 ]},
{id:"s23",type:"language",diff:2,name:"Alejandra Ruiz",age:58,mood:"anxious",
 says:"(Speaks limited English; her teenage daughter helps interpret.)",
 request:"In-person renewal",
 docs:["Texas license (sample, valid)","Citizenship on record","Her daughter is nervous about translating legal terms"],
 steps:[
  st("comm","Which approach is best?","Speak slowly in plain words, avoid jargon, use written steps or gestures, ask her to repeat back, and use any approved language help your office has.",["Speak louder.","Skip checking and let the daughter handle everything.","Tell her to come back with an English speaker."],"Check understanding rather than assume it. Use approved language assistance where available.",["practice"]),
  st("fee","What is the renewal fee at 58?","$33",["$16","$9","$6"],"Ages 18 to 84: $33.",["fees"]),
  st("next","What do you make sure she understands before leaving?","She has a temporary license, should check it for errors, and the card will come by mail in about 2 to 3 weeks.",["The card is printed before she leaves.","No need to check the temporary.","The card comes in 2 days."],"DPS asks customers to review the temporary for accuracy; cards arrive in about 2 to 3 weeks.",["apply"])
 ]},
{id:"s24",type:"privacy",diff:2,name:"Dolores Whitfield",age:62,mood:"worried",
 says:"My adult son lives in another city. Did he renew his license? What address do you have for him?",
 request:"Information about another person\u2019s record",
 docs:["No documents; she is not the license holder"],
 steps:[
  st("refuse","What is the right answer?","\u201cI\u2019m sorry, I can\u2019t share another person\u2019s motor vehicle record. Your son can check through his own account or contact us himself.\u201d",["\u201cSure, since you\u2019re his mother.\u201d","Give the city only.","Give only the ZIP code."],"The DPPA bars disclosing personal information from a motor vehicle record except for permitted uses. A parent\u2019s worry is not one of them.",["dppa","tn730"]),
  st("next","How do you handle it?","Stay kind, do not confirm or deny details, and point her to him or to the official channels.",["Quietly tell her it\u2019s fine.","Look up the record to confirm \u201cjust the status.\u201d","Ask for her son\u2019s DOB and tell her."],"Even confirming status can disclose personal information. Do not confirm or deny.",["dppa","practice"])
 ]},
/* ---- HARD ---- */
{id:"s25",type:"outofstate",diff:3,name:"Gregory Nakamura",age:38,mood:"calm",
 says:"My Florida license expired three years ago. I figured I\u2019d just surrender it.",
 request:"Out-of-state license expired three years",
 docs:["Florida license, expired three years ago (sample)","Passport, two residency documents, SSN verifies"],
 steps:[
  st("elig","What testing applies?","Because it has been expired over 2 years, he does not get the waiver. He needs vision, knowledge and skills tests and the ITD certificate.",["He is exempt because it is out-of-state.","He needs only a vision test.","He must take a 6-hour adult driver course."],"The waiver covers a valid license or one not expired more than two years. Past that, he tests like a new applicant.",["moving","apply"]),
  st("next","Which certificate does he need and how long is it valid?","Impact Texas Adult Drivers (1 hour). It must be shown before the skills test and is valid 90 days.",["ITTD, valid 1 year.","No certificate at 25+.","ITAD valid 6 months."],"Drivers 25 or older complete ITAD. The certificate is valid 90 days.",["itd"]),
  st("fee","What fee will he pay at issuance?","$33",["$16","$11","$9"],"New license for ages 18 to 84.",["fees"])
 ]},
{id:"s26",type:"outofstate",diff:3,name:"Noelle Baptiste",age:40,mood:"calm",
 says:"I lived in France for years. This is my French driver license. Can I trade it?",
 request:"Foreign license, reciprocity country",
 docs:["Valid, unexpired French license, printed in French (sample)","U.S. passport (sample)","No translation provided"],
 steps:[
  st("elig","What is the rule for her country?","France is a reciprocity country. Her knowledge and skills exams can be waived with a valid, unexpired license.",["Foreign licenses are never accepted.","Only the skills test is waived.","Only French citizens qualify."],"Texas has license reciprocity with France, Germany, South Korea, UAE and Taiwan.",["moving"]),
  st("docs","What is the problem?","The license is not in English or Spanish. It must be translated by a translation service or her consulate.",["No translation is needed for European licenses.","A notarized photocopy is enough.","The specialist can translate it."],"DPS requires translation of foreign licenses not in English or Spanish.",["moving"]),
  st("next","What do you do?","Explain what is needed and have her return with the translation.",["Issue now and ask for the translation later.","Send her to take all the tests.","Tell her it can\u2019t be done."],"She has options. Give clear next steps.",["moving","practice"])
 ]},
{id:"s27",type:"outofstate",diff:3,name:"Marcus Bell",age:29,mood:"calm",
 says:"I\u2019m active duty. My home-state license expired three years ago while I was deployed.",
 request:"Military test exemption",
 docs:["Valid military ID (sample)","Expired out-of-state license (sample, three years)","No paperwork about the state\u2019s military extension policy"],
 steps:[
  st("elig","Does he get the military test exemption today?","Not yet. He needs a valid military ID and proof that the issuing state allows a military extension.",["Yes. The military ID alone is enough.","Only if discharged over 90 days ago.","He must hold a learner license."],"Active-duty members may skip the tests with a valid military ID and proof of the previous state\u2019s extension policy.",["vets","moving"]),
  st("next","What do you tell him?","Bring the proof of the state\u2019s military extension policy. Without it he tests as a new applicant.",["Skip the tests anyway.","Cancel his application.","Call his commander."],"The proof requirement is part of the exemption.",["vets"])
 ]},
{id:"s28",type:"teen",diff:3,name:"Brianna Okoye",age:17,mood:"anxious",
 says:"I did the Impact Texas Teen Drivers video a few months ago. Here\u2019s my certificate for my skills test.",
 request:"Skills test for provisional license",
 docs:["Learner license held 8 months","ITTD certificate dated 100 days ago (sample)","Driver ed completion (sample)"],
 steps:[
  st("docs","What is the issue?","ITD certificates are valid 90 days. Hers is 100 days old and expired.",["Certificates are valid one year.","She does not need a certificate to test.","She must retake driver ed."],"The ITD certificate is valid 90 days and must be presented before the driving skills test.",["itd"]),
  st("next","What should she do?","Complete the 2-hour ITTD online again, print the new certificate and bring it to a new appointment.",["Take the 1-hour ITAD.","Have a parent sign a waiver.","Retake the learner test."],"She is 17 in a minor driver education path, so the ITTD (2 hours) is the program.",["itd"]),
  st("fee","When she is later issued the provisional license, what is the fee?","$16, expiring on her 18th birthday.",["$33","$11","$9"],"Under 18 is $16 and expires on the 18th birthday.",["fees"])
 ]},
{id:"s29",type:"namechange",diff:3,name:"Camille Osei",age:33,mood:"calm",
 says:"I got married last year. I want my license in my married name.",
 request:"Name change, married",
 docs:["U.S. passport (maiden name)","SSN card (maiden name)","PHOTOCOPY of marriage license (married name)","Two residency documents in the married name"],
 steps:[
  st("docs","What is wrong?","The marriage license is a photocopy. DPS requires an original or certified copy, not laminated.",["Photocopies are fine if signed.","Only the passport is a problem.","Residency documents in her married name can\u2019t be used."],"Name-change documents must be original or certified. No photocopies.",["identity"]),
  st("refuse","Which reply is best?","\u201cI can\u2019t accept a photocopy of the marriage license. If you bring the original or a certified copy, we can finish today.\u201d",["\u201cYour documents are wrong.\u201d","\u201cGet a lawyer.\u201d","\u201cWe\u2019ll accept it this once.\u201d"],"State what is needed and why, and give a path forward.",["identity","practice"]),
  st("next","What is the right next step?","Reschedule when she has the original or certified marriage license.",["Issue the license in her maiden name and add her married name later.","Process it and send the copy to a supervisor.","Send her to SSA."],"Without acceptable name-change documentation the name cannot be changed.",["identity"])
 ]},
{id:"s30",type:"namechange",diff:3,name:"Rosa Delgado-Park",age:36,mood:"worried",
 says:"I changed my name last year. Why won\u2019t my Social Security number go through?",
 request:"New license, name-change, SSN not verifying",
 docs:["Passport in her new name (sample)","Certified marriage record (sample)","Residency documents fine","System shows: SSN did not verify"],
 steps:[
  st("docs","Are identity and name change documented?","Yes. A U.S. passport is a primary identity document and the certified marriage record documents the name change.",["No. She also needs a court order.","No. Passport names must match the SS card.","No. Marriage records are not accepted."],"A certified marriage record is an accepted legal name-change document.",["identity"]),
  st("next","What stops the license from being issued?","The SSN must verify with SSA. She needs to contact SSA to correct the record and then return.",["Issue it using her old name.","Override with a photo of her SS card.","Collect a DL-13 affidavit."],"Applicants whose SSN does not verify through SSA must contact SSA to correct it before the license is issued.",["ssn"]),
  st("refuse","What do you say?","\u201cThe SSA record does not match yet. Once SSA updates it, we can finish. I\u2019m sorry for the extra trip.\u201d",["\u201cDPS can\u2019t fix that.\u201d","\u201cI\u2019ll issue you a temporary license anyway.\u201d","\u201cBring a notarized letter and I\u2019ll skip it.\u201d"],"Explain the cause and the fix.",["ssn","practice"])
 ]},
{id:"s31",type:"realid",diff:3,name:"Sofia Marchetti",age:47,mood:"calm",
 says:"I want the star on my card. I brought my passport, SSN card, lease and a phone bill.",
 request:"REAL ID with an old bill",
 docs:["U.S. passport (sample)","Current lease (sample)","Cell phone bill dated 200 days ago (sample)","Texas license without a star"],
 steps:[
  st("docs","What is the problem?","The lease works, but the phone bill is older than 180 days, so she has only one valid residency document.",["Both are fine.","Leases are not accepted.","Phone bills are never accepted."],"Utility and service bills must be dated within 180 days.",["residency"]),
  st("next","What do you ask her to do?","Bring a second residency document dated within 180 days, such as a recent bank statement or utility bill.",["Accept it because the lease is long-term.","Require a new passport.","Skip residency since her old card has an address."],"Two printed residency documents are required. Her identity documents are fine.",["residency"])
 ]},
{id:"s32",type:"realid",diff:3,name:"Ines Carvalho",age:29,mood:"calm",
 says:"Here are two electric bills, one for last month and one for the month before.",
 request:"New license, two bills",
 docs:["U.S. passport (sample)","Two statements from the same electric company for different months, both within 180 days"],
 steps:[
  st("docs","Do they count as two residency documents?","No. Statements for the same service for different months do not count as two.",["Yes. Two months means two documents.","She only needs one.","She needs three."],"DPS says statements for the same service for different months are not acceptable as two documents.",["residency"]),
  st("next","What do you suggest?","A second document from a different source or service, such as a lease, bank statement, or car insurance.",["Mail it to her later.","Accept the first bill and the passport.","Ask for a third bill."],"Pick a second document from a different category or service.",["residency"])
 ]},
{id:"s33",type:"missing",diff:3,name:"Jamal Ricks",age:26,mood:"worried",
 says:"I live with my aunt. Nothing is in my name. Can I still get my license?",
 request:"New license, no residency documents",
 docs:["U.S. passport (sample)","Nothing with his name and Texas address"],
 steps:[
  st("elig","What can he do?","He may be eligible to complete a Texas Residency Affidavit if he cannot provide two documents.",["He must be turned away.","He needs a notarized letter.","Adults under 30 skip the requirement."],"DPS: individuals unable to provide two acceptable documents may be eligible for the affidavit.",["residency"]),
  st("next","What should you do first?","Ask whether he has any other acceptable document (bank statement, pay stub, insurance), then offer the affidavit if not.",["Hand him the affidavit immediately.","Tell him to come back in 30 days.","Accept his aunt\u2019s name."],"The affidavit is a fallback when two documents cannot be provided.",["residency"])
 ]},
{id:"s34",type:"missing",diff:3,name:"Nadia Brennan (with mother)",age:16,mood:"worried",
 says:"(Mother) The school gave us this form last month.",
 request:"Learner license, old VOE",
 docs:["VOE form issued 45 days ago during the school year (sample)","Driver ed completion","Parent present"],
 steps:[
  st("docs","What is wrong?","A VOE is valid 30 days (90 days if issued June through August). This one has expired.",["A VOE is valid for a year.","A VOE is valid for 90 days always.","A VOE is not needed when a parent is present."],"The VOE is valid for 30 days from issuance, or 90 days if issued from June to August.",["teen"]),
  st("refuse","What is a good way to explain?","\u201cThe form has expired, so we need a new one from her school. Once you have it, we can finish quickly.\u201d",["\u201cYour form is no good.\u201d","\u201cThe school should have known better.\u201d","\u201cCome back when you get it right.\u201d"],"Say what happened and what to do next.",["teen","practice"])
 ]},
{id:"s35",type:"angry",diff:3,name:"Curtis Rand",age:81,mood:"angry",
 says:"I\u2019ve been driving since before you were born! I\u2019ll have your job!",
 request:"Renewal, age 81, upset about in-person rule",
 docs:["Texas license (sample, expiring)"],
 steps:[
  st("comm","How do you respond to the threat and yelling?","Stay calm and polite, say once that you want to help but can\u2019t while being shouted at, and involve a supervisor if it continues or you feel unsafe.",["Yell back.","Walk away without telling anyone.","Give in and do what he asks."],"Set a respectful boundary and escalate if needed.",["practice"]),
  st("fee","What is his renewal fee?","$33 (age 81, ages 18 to 84).",["$9","$16","$11"],"Fee changes at 85.",["fees"]),
  st("next","What can you tell him about feedback?","DPS publishes a customer satisfaction survey, a webform to commend an employee and a complaint route to the Office of Inspector General.",["Complaints are ignored.","He can\u2019t give feedback.","Give him your home number."],"The Compact with Texans lists the survey and complaint options.",["compact"])
 ]},
{id:"s36",type:"fraud",diff:3,name:"Alden Mercer",age:31,mood:"calm",
 says:"This is everything I have. I\u2019m in a hurry.",
 request:"New license, suspicious documents",
 docs:["Laminated \u201ccertified\u201d birth certificate (sample)","Photocopy of a Social Security card","Two documents show the name spelled slightly differently"],
 steps:[
  st("docs","What do you notice?","Laminated and photocopied documents are not accepted, and the names do not match across documents.",["Lamination is a plus.","Only the copy is a problem.","Spelling differences are normal."],"Identity documents must be original or certified; laminated copies and photocopies are not accepted. Names must match or be linked by legal name-change documents.",["identity"]),
  st("next","What is the right handling?","Do not accuse. Decline to accept them, explain what is needed, and notify a supervisor per your office\u2019s procedure.",["Call police in front of him.","Confiscate the documents and lecture.","Accept them with a note."],"General practice: stay professional and follow your agency\u2019s procedure.",["practice"]),
  st("refuse","Which wording is best?","\u201cI\u2019m not able to accept these documents as they are. I can show you exactly what we can accept.\u201d",["\u201cThese look fake.\u201d","\u201cYou can\u2019t fool me.\u201d","\u201cI\u2019ll let it go this time.\u201d"],"Say what you cannot accept and what you can, without accusing.",["practice"])
 ]},
{id:"s37",type:"fraud",diff:3,name:"Reggie Dunmore",age:27,mood:"nervous",
 says:"Um, I just need to renew this. It\u2019s my license, I swear.",
 request:"Renewal, identity doubt",
 docs:["Texas license (sample): the printed birth date differs from the one he wrote on the application","Photo does not clearly resemble him","He cannot explain the difference"],
 steps:[
  st("next","What do you do?","Stay calm and professional, do not process it, do not accuse, and bring in your supervisor.",["Process it because it is a Texas card.","Tell him you are calling police and block the exit.","Change the birth date yourself."],"General practice: protect safety and the process; follow your office\u2019s procedure.",["practice"]),
  st("refuse","What can you say?","\u201cI\u2019m unable to finish this today. Let me get my supervisor to help you.\u201d",["\u201cYou\u2019re lying.\u201d","\u201cThis is fraud.\u201d","\u201cNever mind, I\u2019ll fix it.\u201d"],"Neutral wording protects you and the customer.",["practice"])
 ]},
{id:"s38",type:"privacy",diff:3,name:"Kyle Brandt",age:35,mood:"agitated",
 says:"My ex moved. Her license has her new address. Just tell me what it is.",
 request:"Address of another person",
 docs:["No documents; not the license holder"],
 steps:[
  st("refuse","What is the correct answer?","\u201cI\u2019m sorry. I can\u2019t release another person\u2019s information from a motor vehicle record.\u201d",["Give it since he knows her name.","Give only the city.","Give only the street name."],"The DPPA limits disclosure of personal information from motor vehicle records to specific permitted uses. A personal request at a counter is not one of them.",["dppa","tn730"]),
  st("next","How should you handle the rest?","Do not confirm she has a record. Stay calm. Notify a supervisor if he persists or threatens.",["Confirm she is in Texas to be helpful.","Tell him to check the mailbox.","Whisper it to him."],"Do not confirm or deny the existence of a record.",["dppa","practice"])
 ]},
{id:"s39",type:"language",diff:3,name:"Javier Salgado",age:35,mood:"hopeful",
 says:"Can I take the CDL knowledge test in Spanish? My English is limited.",
 request:"CDL knowledge test language",
 docs:["Texas driver license (sample)","SSN verified"],
 steps:[
  st("elig","What is the rule?","Since June 1, 2026, CDL knowledge tests are English only, and applicants must be able to read and speak English well enough, including highway signs.",["Spanish versions are still offered.","An interpreter is allowed on the test.","Only the road test is in English."],"DPS states CDL knowledge exams are English only as of June 1, 2026 and English proficiency is required.",["cdl"]),
  st("refuse","Which reply is fair and clear?","\u201cI\u2019m sorry. CDL tests are in English and applicants have to show English proficiency. I can tell you what is required so you can prepare.\u201d",["\u201cYou can\u2019t drive a truck.\u201d","\u201cLearn English first.\u201d","\u201cI\u2019ll find a Spanish test for you.\u201d"],"Explain the rule and what he can do next.",["cdl","practice"])
 ]},
{id:"s40",type:"cdl",diff:3,name:"Ramona Pike",age:50,mood:"calm",
 says:"I\u2019m a 70 percent disabled veteran. My CDL renewal is free, right?",
 request:"CDL renewal, veteran",
 docs:["VA disability letter, 70% (sample)","Texas CDL (sample)"],
 steps:[
  st("elig","Does the veteran fee exemption apply to a CDL?","No. The exemption does not apply to commercial driver licenses.",["Yes, at 60%+.","Only for hazmat.","Only after 65."],"The fee exemption for disabled veterans does not apply to a CDL.",["vets"]),
  st("fee","What is the CDL renewal fee at 50?","$97",["$33","Free","$25"],"CDL (18 to 84) renewal is $97.",["fees"])
 ]},
{id:"s41",type:"service",diff:3,name:"Anika Rao",age:28,mood:"calm",
 says:"I have a work permit. Can I get a Texas driver license?",
 request:"Limited-term license",
 docs:["Employment authorization card (I-766), unexpired (sample)","Passport (sample)","Residency documents"],
 steps:[
  st("elig","What is true about her license?","DHS must verify her lawful presence before issuance, and the license expires when her lawful presence expires.",["It is an 8-year license.","It can be renewed online.","No verification is needed."],"A limited-term license is for temporary visitors and expires when the lawful presence period expires. A license cannot be issued until DHS verifies lawful presence.",["citizen","fees"]),
  st("fee","What is the limited-term DL fee?","$33",["$16","$9","$11"],"Limited-term driver license is $33. A limited-term ID is $16.",["fees"]),
  st("next","What do you tell her if verification is pending?","The card can\u2019t be issued until DHS verifies. She can check the License Eligibility page.",["Issue anyway.","Cancel the application.","Charge a rush fee."],"The citizenship page states issuance waits for DHS verification and points to the License Eligibility page.",["citizen"])
 ]}
];
