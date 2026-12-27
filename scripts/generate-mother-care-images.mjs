import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.join(process.cwd(), 'public', 'images', 'mother-care');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Bespoke Mother Care editorial cards & clinical visual diagrams
// Grounded strictly in JHPIEGO/ACCESS Basic Maternal & Newborn Care & Nepal MOH216
const PLATES = [
  {
    file: 'anc-4-visit-timeline.jpg',
    badge: 'JHPIEGO ANTENATAL CARE SCHEDULE',
    title: 'Minimum 4 Essential Antenatal Visits in Pregnancy',
    titleNp: 'गर्भावस्थामा कम्तीमा ४ अनिवार्य एन्टी-नेटल जाँच तालिका',
    accent: '#2D5A27',
    bgTint: '#EEF5ED',
    stats: [
      { label: 'Visit 1 · ~16 Wks', val: 'Baseline & Iron/Folate', sub: 'BP, Hb ≥11 g/dL, TT-1' },
      { label: 'Visit 2 · 24–28 Wks', val: 'Mid-Term Screen', sub: 'Fetal Kicks, Urine Sugar' },
      { label: 'Visit 3 · ~32 Wks', val: 'Position & Growth', sub: 'Swelling, BP & Anaemia' },
      { label: 'Visit 4 · ~36 Wks', val: 'Birth Plan Final', sub: 'Transport, Kit & Lie Check' },
    ],
    visualType: 'timeline',
    footer: 'Plus additional visits anytime for fever, bleeding, blurred vision, reduced baby movement, or <7 g/dL severe anaemia.',
  },
  {
    file: 'pregnancy-nutrition-plate.jpg',
    badge: 'MATERNAL NUTRITION PLATE · +200 KCAL/DAY',
    title: 'Daily Expectant Mother Thali & Nutrient Pairings',
    titleNp: 'गर्भवती आमाको दैनिक थाली र पोषण सन्तुलन (+२०० क्यालोरी)',
    accent: '#2D5A27',
    bgTint: '#F4F8F2',
    stats: [
      { label: 'Daily Energy Boost', val: '+200 kcal / day', sub: '1 Extra Balanced Meal (More if underweight)' },
      { label: 'Iron + Folate Pair', val: '60mg Fe + 400mcg', sub: 'Pair Vitamin C (Amla/Lemon); No tea within 2h' },
      { label: 'Calcium & Protein', val: 'Seeds, Lentils, Greens', sub: 'Pumpkin seeds, dal, almonds & curd' },
      { label: 'Hydration & Clean', val: '2–3 L Boiled/Safe', sub: 'Boil questionable water 10 min; iodine salt' },
    ],
    visualType: 'thali',
    footer: 'Tea & coffee tannins block non-heme iron absorption—space morning/afternoon chiya at least 2 hours away from meals & iron tablets.',
  },
  {
    file: 'pregnancy-weight-gain-curve.jpg',
    badge: 'MOH216 & JHPIEGO TRACKER · +10–12 KG TARGET',
    title: 'Steady Pregnancy Weight Gain & Left Side-Lying Relief',
    titleNp: 'गर्भावस्थामा सुरक्षित तौल वृद्धि र बायाँ कोल्टे सुत्ने नियम',
    accent: '#1E5F74',
    bgTint: '#EDF6F9',
    stats: [
      { label: 'Healthy Total Gain', val: '10 to 12 kg', sub: 'Measured every ANC visit after 1st trimester' },
      { label: 'Left Side Rest', val: 'Relieves Vena Cava', sub: 'Prevents supine dizziness & boosts fetal flow' },
      { label: 'Extra Daily Meal', val: '+1 Wholesome Meal', sub: 'Dal-bhat, greens, nuts, fruits or dates puree' },
      { label: 'Birth Spacing', val: '≥ 3 Years Apart', sub: 'Allows full maternal iron & nutrient rebuild' },
    ],
    visualType: 'growth',
    footer: 'Textbox 2-14 (JHPIEGO): Lying flat on the back in late pregnancy compresses major pelvic blood vessels—always choose side-lying rest.',
  },
  {
    file: 'birth-preparedness-kit.jpg',
    badge: 'BIRTH PREPAREDNESS & COMPLICATION READINESS',
    title: '6 Family Readiness Pillars + Clean Hospital Bag',
    titleNp: 'प्रसूति पूर्व तयारीका ६ स्तम्भ र अस्पताल झोला जाँचसूची',
    accent: '#8B5A2B',
    bgTint: '#FAF3EA',
    stats: [
      { label: '1. Skilled Birth', val: 'Birthing Center', sub: 'Locate SBA / ANM / Hospital before week 36' },
      { label: '2. Emergency Funds', val: 'Saved Cash + Bag', sub: 'Ready transport route + 24/7 taxi contact' },
      { label: '3. Birth Companion', val: 'Husband / Relative', sub: 'Matched potential blood donor identified' },
      { label: '4. Clean Baby Bag', val: 'Warm Cotton Wraps', sub: '2 soft cloths, knit cap, clean blade/tie if remote' },
    ],
    visualType: 'checklist',
    footer: 'Chapter 1 Male Involvement: Partners who plan transport, nutrition & emergency savings cut the critical delay to emergency care.',
  },
  {
    file: 'maternal-danger-signs-redflags.jpg',
    badge: 'URGENT HOSPITAL TRIAGE · CHAPTER 11 RED FLAGS',
    title: '7 Maternal Danger Signs: Go to Hospital Immediately',
    titleNp: 'गर्भावस्था र सुत्केरीका ७ गम्भीर खतराका लक्षण (तुरुन्त अस्पताल)',
    accent: '#B91C1C',
    bgTint: '#FEF2F2',
    stats: [
      { label: 'Pre-Eclampsia Risk', val: 'Severe Headache', sub: 'Blurred vision, upper tummy pain, face/hand swelling' },
      { label: 'Hemorrhage (PPH)', val: 'Heavy Vaginal Bleed', sub: 'Soaking >1 pad/hour or passing large clots' },
      { label: 'Sepsis / Infection', val: 'Fever > 38°C', sub: 'Chills, foul-smelling discharge, tender womb' },
      { label: 'Fetal & Fits Alert', val: 'Convulsions / Weak Kicks', sub: 'Severe pallor/breathlessness or no baby movement' },
    ],
    visualType: 'warning',
    footer: 'NEVER wait until morning if any danger sign appears during pregnancy, labor, or the first 6 weeks postpartum.',
  },
  {
    file: 'true-vs-false-labor-guide.jpg',
    badge: 'CHAPTER 6 CHILDBIRTH · PARTOGRAPH AT 4 CM',
    title: 'True Labor vs False Labor + Active Progression',
    titleNp: 'साँचो प्रसूति व्यथा र झुटो व्यथा चिन्ने सहज तरिका',
    accent: '#6D28D9',
    bgTint: '#F5F3FF',
    stats: [
      { label: 'False Contractions', val: 'Irregular & Weak', sub: 'Ease with walking/rest; do NOT dilate cervix' },
      { label: 'True Labor Pattern', val: 'Regular & Stronger', sub: 'Back-to-front tightening; closer over time' },
      { label: 'Latent Phase (1–3cm)', val: 'Up to 20h First', sub: 'Eat light warm foods, walk gently, hydrate' },
      { label: 'Active Phase (4–10cm)', val: '≥ 1 cm / Hour', sub: 'Plotted on Partograph; Alert & 4h Action line' },
    ],
    visualType: 'compare',
    footer: 'Active management of 3rd stage (AMTSL: oxytocin within 1 min, gentle cord traction + uterine massage) prevents postpartum hemorrhage.',
  },
  {
    file: 'labor-positions-comfort.jpg',
    badge: 'PHYSIOLOGIC BIRTH · CH. 6 NON-SUPINE POSITIONS',
    title: 'Comfort Positions & Gentle Breathing in Labor',
    titleNp: 'प्रसूति पीडा कम गर्ने सुरक्षित आसन र श्वासप्रश्वास विधि',
    accent: '#0F766E',
    bgTint: '#F0FDFA',
    stats: [
      { label: 'Squatting / Upright', val: 'Uses Gravity Help', sub: 'Opens pelvic outlet & eases downward descent' },
      { label: 'Hands-and-Knees', val: 'Eases Backache', sub: 'Relieves pressure on lower spine during surges' },
      { label: 'Side-Lying Rest', val: 'Conserves Energy', sub: 'Supports steady blood flow without flat back strain' },
      { label: 'Pant-Pant-Blow', val: 'Avoid Breath Hold', sub: 'Gentle guided exhalations protect pelvic tissues' },
    ],
    visualType: 'positions',
    footer: 'JHPIEGO Guide: Freedom to walk, drink light fluids, keep a chosen companion, and avoid routine episiotomy speeds safe recovery.',
  },
  {
    file: 'immediate-newborn-first-hour.jpg',
    badge: 'THE GOLDEN FIRST HOUR · CHAPTER 6 & 8',
    title: 'Essential First-Hour Newborn Protection Protocol',
    titleNp: 'जन्मिएको पहिलो एक घण्टा: शिशु सुरक्षाका ५ अनिवार्य कदम',
    accent: '#2D5A27',
    bgTint: '#ECFDF5',
    stats: [
      { label: '0–1 Minute', val: 'Dry & Stimulate', sub: 'Normal breathing ≥30/min; skin-to-skin on chest' },
      { label: 'Cord & Temp', val: '3cm & 5cm Clamp', sub: 'Keep warm 36.5–37.5°C; add knit cap quickly' },
      { label: 'Within 1st Hour', val: 'First Colostrum', sub: 'Antibody-rich yellow first milk builds immunity' },
      { label: 'Day-1 Clinical Care', val: 'Vit K1 + Eye Drops', sub: '1mg Vitamin K1 <6h; delay first bath 6–24 hours' },
    ],
    visualType: 'goldenhour',
    footer: 'Wait at least 6 hours—and ideally 24 hours—before the first bath to protect vernix warmth and avoid newborn hypothermia.',
  },
  {
    file: 'breastfeeding-4plus4-latch.jpg',
    badge: 'MOH216 + JHPIEGO ANNEX 3 · "4 + 4" LATCH CHECKLIST',
    title: 'Perfect 4+4 Breastfeeding Positioning & Deep Latch',
    titleNp: 'सही स्तनपान: ४ आसन (Position) र ४ गहिरो लच (Attachment)',
    accent: '#2D5A27',
    bgTint: '#F2F9F1',
    stats: [
      { label: '4 Position Cues', val: 'Head & Body Straight', sub: 'Facing breast, close tummy-to-mummy, whole body supported' },
      { label: '4 Latch Cues', val: 'Mouth Wide Open', sub: 'Chin touches breast, lower lip flanged out, more upper areola' },
      { label: '4 Mother Holds', val: 'Cradle · Football', sub: 'Cross-cradle (newborns) & Side-lying (C-section rest)' },
      { label: 'Feeding Cue', val: '8–12 Feeds / 24h', sub: 'Empty 1 breast fully before offering 2nd hindmilk' },
    ],
    visualType: 'latch',
    footer: 'Painful or cracked nipples almost always signal a shallow nipple-only latch—gently break suction with clean finger & re-latch wide.',
  },
  {
    file: 'lactation-nutrition-hydration.jpg',
    badge: 'CHAPTER 7 POSTPARTUM · +500 KCAL LACTATION FUEL',
    title: 'Postpartum & Sutkeri Nutrition for Milk & Recovery',
    titleNp: 'सुत्केरी र स्तनपान गराउने आमाको पोषण योजना (+५०० क्यालोरी)',
    accent: '#9A3412',
    bgTint: '#FFF7ED',
    stats: [
      { label: 'Energy Need', val: '+500 kcal / day', sub: '+2 extra nutrient-dense meals daily (MOH216)' },
      { label: 'Calcium Rebuild', val: '+1,200 mg (+3 Serv.)', sub: 'Sesame/pumpkin seeds, dairy, greens & figs' },
      { label: 'Daily Fluids', val: '≥ 8 Glasses (2L+)', sub: 'Drink 1 warm water/milk/soup cup every breastfeed' },
      { label: 'Iron & Vit A', val: '3 Mo Iron + Vit A', sub: 'Continue 60mg/400mcg Iron-Folate 3 months postpartum' },
    ],
    visualType: 'sutkeri',
    footer: 'Avoid high-dose Vitamin A supplements in early pregnancy, but rebuild maternal stores safely during the first 6 weeks postpartum.',
  },
  {
    file: 'hand-expression-cup-feeding.jpg',
    badge: 'ANNEX 3 HAND EXPRESSION · SAFE CUP & PALADAI FEEDING',
    title: 'Hand Expression, Storage Windows & Open Cup Feeding',
    titleNp: 'हातले दूध दुहने, सुरक्षित राख्ने र कप/चम्चाले खुवाउने विधि',
    accent: '#1D4ED8',
    bgTint: '#EFF6FF',
    stats: [
      { label: '"C" Hold Technique', val: '2–3cm Behind Areola', sub: 'Press chestward -> Compress -> Release (Never slide/pinch)' },
      { label: 'Session Rhythm', val: '3–5 Min Each Side', sub: '20–30 min full session; gently warm & massage breast first' },
      { label: 'Safe Storage Time', val: '6h Room · 24h Fridge', sub: 'Clean covered jar up to 6h room temp / 24h cold fridge' },
      { label: 'Cup / Paladai Rule', val: 'Baby Sips Upright', sub: 'Rest cup rim gently on lower lip—NEVER pour down throat!' },
    ],
    visualType: 'cup',
    footer: 'Clean open cup & steel spoon feeding avoids nipple confusion and lowers bacteria buildup far more safely than plastic feeding bottles.',
  },
  {
    file: 'engorgement-mastitis-relief.jpg',
    badge: 'CHAPTER 10 BREAST CARE · SORE NIPPLES TO MASTITIS',
    title: 'Fast Relief for Engorgement, Blocked Ducts & Mastitis',
    titleNp: 'स्तन गानिने, दुख्ने र सुन्निने समस्याको सुरक्षित समाधान',
    accent: '#BE185D',
    bgTint: '#FDF2F8',
    stats: [
      { label: 'Day 2–4 Fullness', val: 'Warm Before · Cool After', sub: '5–10m warm cloth before feed; hand-express soften areola' },
      { label: 'Cracked Nipples', val: 'Drop of Hindmilk', sub: 'Dab fresh breastmilk on nipple & air-dry; start less-sore side' },
      { label: 'Mastitis Alert', val: 'Fever + Red Wedge', sub: 'Urgent antibiotics (cloxacillin); KEEP breastfeeding & resting!' },
      { label: 'Supply Myth Check', val: '≥ 6 Wet / Day = Enough', sub: 'Stress blocks oxytocin let-down—calm breathing restores flow' },
    ],
    visualType: 'breastcare',
    footer: 'Stopping breastfeeding during mastitis worsens milk stasis and abscess risk—keep emptying the affected breast gently and complete meds.',
  },
  {
    file: 'kangaroo-mother-care-warmth.jpg',
    badge: 'CHAPTER 8 & 10 · KANGAROO MOTHER CARE (KMC)',
    title: 'Skin-to-Skin Warmth for Small & Newborn Babies',
    titleNp: 'कंगारू मातृ स्याहार (KMC): कम तौल र नवजात शिशुको न्यानोपन',
    accent: '#B45309',
    bgTint: '#FFFBEB',
    stats: [
      { label: 'Normal Temp Range', val: '36.5°C – 37.5°C', sub: 'Check baby feet every 4h: cool feet = cold stress warning' },
      { label: 'LBW Weight Rule', val: '< 2,500 g Special Care', sub: '<2 kg needs clinic monitoring + frequent KMC 24/7' },
      { label: 'Rewarming Target', val: '0.5°C / Hour Slow Rise', sub: 'Gentle skin-to-skin + cap + socks; avoid overheating fire' },
      { label: 'Safe Sleep Posture', val: 'Back or Supported Side', sub: 'Up to 20h sleep/day; firm mattress, zero loose pillows' },
    ],
    visualType: 'kmc',
    footer: 'Both mother and father can perform skin-to-skin KMC—chest heat automatically steadies newborn heart rate, breathing & blood sugar.',
  },
  {
    file: 'newborn-cord-bath-hygiene.jpg',
    badge: 'DRY CORD CARE · DELAYED 24H SPONGE BATH',
    title: 'Zero-Infection Umbilical Cord & Gentle Skin Hygiene',
    titleNp: 'नाभी सुक्खा राख्ने र नवजात शिशुको सुरक्षित सरसफाइ',
    accent: '#0369A1',
    bgTint: '#F0F9FF',
    stats: [
      { label: 'Cord Rule #1', val: 'Clean & Dry Only', sub: 'No oil, ash, cow dung, haldi, or traditional paste ever!' },
      { label: 'Diaper Folding', val: 'Fold Below Stump', sub: 'Exposes stump to clean air; naturally falls in 4–7 days' },
      { label: 'Bathing Protocol', val: 'Wait ≥ 6h (Pref. 24h)', sub: 'Warm water only, NO soap on face, NO talcum powder/lotions' },
      { label: 'Cord Red Flags', val: '>1cm Redness or Pus', sub: 'Swelling around belly button or foul odor = urgent clinic' },
    ],
    visualType: 'hygiene',
    footer: 'Handwashing for 10–15 seconds with soap & water before touching the newborn or cord prevents up to 15% of fatal neonatal infections.',
  },
  {
    file: 'normal-newborn-quirks-reassurance.jpg',
    badge: 'CHAPTER 9 NEWBORN REASSURANCE · NORMAL VARIATIONS',
    title: '8 Scary-Looking Newborn Signs That Are Completely Normal',
    titleNp: 'नवजात शिशुमा देखिने सामान्य लक्षण (नडराउनुहोस् तर नचलाउनुहोस्)',
    accent: '#047857',
    bgTint: '#ECFDF5',
    stats: [
      { label: 'Skin Marks', val: 'Milia · Mongolian Spot', sub: 'Blue-gray back spots fade by age 2–3; white nose dots resolve' },
      { label: 'Hormone Shifts', val: 'Day 1–7 Breast Swell', sub: 'Never squeeze swollen buds! Brief Day 1–7 spot bleeds normal' },
      { label: 'Birth Head/Eye', val: 'Caput (3d) · Eye Spot', sub: 'Subconjunctival eye red spot fades in 2–3w; oral pearls normal' },
      { label: 'Never Force/Bind', val: 'Foreskin · Hernia · Tie', sub: 'Do NOT bind umbilical hernia, retract foreskin, or clip tongue tie' },
    ],
    visualType: 'quirks',
    footer: 'Wait patiently—baby acne, stork bites, erythema toxicum, and birth head molding fade naturally without harsh creams or squeezing.',
  },
  {
    file: 'newborn-stool-diaper-tracker.jpg',
    badge: 'CHAPTER 8 FEEDING CHECK · STOOL & DIAPER TRACKER',
    title: 'How to Know Newborn Milk Intake Is Healthy (Days 1–7)',
    titleNp: 'नवजात शिशुले पर्याप्त दूध पाएको छ/छैन? दिसा-पिसाब जाँच',
    accent: '#2D5A27',
    bgTint: '#F4F8F2',
    stats: [
      { label: 'Wet Diapers (48h+)', val: '≥ 6 Pale/Clear / Day', sub: 'Single best sign baby is well-hydrated on breastmilk' },
      { label: 'Day 1–2 Stool', val: 'Black Tarry Meconium', sub: 'Clears within first 48h as rich colostrum flows' },
      { label: 'Day 3–5 Stool', val: 'Green-Brown Transition', sub: 'Signals mature milk transitioning into stomach cleanly' },
      { label: 'Day 5+ & Weight', val: 'Yellow Soft 4–10x/d', sub: 'Normal ≤10% drop after birth regained by ~Day 7 term' },
    ],
    visualType: 'tracker',
    footer: 'Brick-pink urate dust on a Day-2 diaper is mild; persistent dark concentrated urine or <6 wet diapers/day after 48h needs latch check.',
  },
  {
    file: 'newborn-emergency-jaundice-sepsis.jpg',
    badge: 'CHAPTER 11 PEDIATRIC EMERGENCY · SEPSIS & JAUNDICE',
    title: 'Newborn Fever, Jaundice & Sepsis Immediate Danger Signs',
    titleNp: 'नवजात शिशुको कमलपित्त (जन्डिस), ज्वरो र सेप्सिस खतरा संकेत',
    accent: '#DC2626',
    bgTint: '#FEF2F2',
    stats: [
      { label: 'Fever Warning', val: 'Temp > 37.5°C', sub: 'NEVER give newborn paracetamol/antipyretic—hospital STAT!' },
      { label: 'Toxic Jaundice', val: '<24h or Palms/Soles', sub: 'Yellow on limbs Day 2 or >2 weeks (term) = bilirubin test' },
      { label: 'Sepsis Triage', val: 'Weak Suck / Lethargy', sub: 'Resp ≥60 or <30/min, grunting, chest indrawing, convulsions' },
      { label: 'Mouth Check', val: 'Milk vs Thrush Wipe', sub: 'Milk wipes off easily; white patches that bleed = treat thrush' },
    ],
    visualType: 'newbornalert',
    footer: 'Every hour matters in neonates (<28 days): a quiet, poorly feeding, cold (<36.5°C) or feverish (>37.5°C) newborn needs immediate evaluation.',
  },
  {
    file: 'baby-weaning-6-to-24-months-ors.jpg',
    badge: 'MOH216 PORTIONS · TEETHING TRUTHS · HOME ORS FORMULA',
    title: '6–24 Month Cup Portions, Brushing & Home ORS Mix',
    titleNp: '६–२४ महिनाको खानाको मात्रा, दाँत सफाइ र घरमै जीवनजल बनाउने विधि',
    accent: '#2D5A27',
    bgTint: '#F4F8F2',
    stats: [
      { label: '6–8 Months Guide', val: '2–3 tbsp -> 1/2 Cup', sub: '2–3 thick meals/day + frequent breastfeeding (Zero honey <12m!)' },
      { label: '9–11 & 12–24 Mo', val: '1/2 Cup -> 1 Full Cup', sub: '3–4 mashed meals + 1–2 wholesome snacks (dates/sweet potato lito)' },
      { label: 'Teething & Teeth', val: 'Brush First Tooth!', sub: 'Teething NEVER causes diarrhea/high fever; tiny rice-grain paste' },
      { label: 'Emergency Home ORS', val: '1L + 8 Sugar + ½ Salt', sub: 'Clean boiled cooled water—taste test: NO saltier than tears!' },
    ],
    visualType: 'weaning',
    footer: 'Give full WHO/MOH Zinc (10–20mg x 10–14 days) + ORS for diarrhea—and remember NaturesMud whole fruit powders need ZERO added sugar or salt.',
  },
];

function renderIconSvg(type, accent) {
  switch (type) {
    case 'timeline':
      return `<svg viewBox="0 0 120 120" width="94" height="94" fill="none">
        <circle cx="60" cy="60" r="54" fill="${accent}15" stroke="${accent}" stroke-width="3"/>
        <rect x="30" y="34" width="60" height="54" rx="10" fill="#fff" stroke="${accent}" stroke-width="3"/>
        <path d="M44 26v14M76 26v14M30 50h60" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="48" cy="66" r="5" fill="#C9982A"/><circle cx="72" cy="66" r="5" fill="${accent}"/>
        <path d="M56 79c2.5-3 5.5-3 8 0" stroke="#B91C1C" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
    case 'thali':
    case 'sutkeri':
      return `<svg viewBox="0 0 120 120" width="94" height="94" fill="none">
        <circle cx="60" cy="60" r="54" fill="${accent}15" stroke="${accent}" stroke-width="3"/>
        <circle cx="60" cy="62" r="34" fill="#fff" stroke="${accent}" stroke-width="3.5"/>
        <circle cx="46" cy="54" r="10" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
        <circle cx="74" cy="54" r="10" fill="#BBF7D0" stroke="#15803D" stroke-width="2"/>
        <ellipse cx="60" cy="76" rx="16" ry="8" fill="#FECACA" stroke="#B91C1C" stroke-width="2"/>
        <path d="M88 26c4 7 4 17 0 24" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
    case 'growth':
    case 'tracker':
      return `<svg viewBox="0 0 120 120" width="94" height="94" fill="none">
        <circle cx="60" cy="60" r="54" fill="${accent}15" stroke="${accent}" stroke-width="3"/>
        <path d="M28 84V34M28 84h64" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M34 74c12-10 22-8 32-20 8-10 16-14 24-18" stroke="#C9982A" stroke-width="5" stroke-linecap="round"/>
        <circle cx="90" cy="36" r="6" fill="${accent}"/>
      </svg>`;
    case 'warning':
    case 'newbornalert':
      return `<svg viewBox="0 0 120 120" width="94" height="94" fill="none">
        <circle cx="60" cy="60" r="54" fill="#FEE2E2" stroke="#DC2626" stroke-width="3"/>
        <path d="M60 25L95 86H25L60 25z" fill="#fff" stroke="#DC2626" stroke-width="4" stroke-linejoin="round"/>
        <path d="M60 47v20" stroke="#DC2626" stroke-width="5" stroke-linecap="round"/>
        <circle cx="60" cy="77" r="3.5" fill="#DC2626"/>
      </svg>`;
    case 'goldenhour':
    case 'kmc':
    case 'latch':
      return `<svg viewBox="0 0 120 120" width="94" height="94" fill="none">
        <circle cx="60" cy="60" r="54" fill="${accent}15" stroke="${accent}" stroke-width="3"/>
        <path d="M60 88s-30-18-30-39c0-11 8-19 18-19 6 0 10 4 12 8 2-4 6-8 12-8 10 0 18 8 18 19 0 21-30 39-30 39z" fill="#FDE68A" stroke="${accent}" stroke-width="3.5"/>
        <circle cx="60" cy="55" r="10" fill="#fff" stroke="${accent}" stroke-width="2.5"/>
      </svg>`;
    default:
      return `<svg viewBox="0 0 120 120" width="94" height="94" fill="none">
        <circle cx="60" cy="60" r="54" fill="${accent}15" stroke="${accent}" stroke-width="3"/>
        <rect x="34" y="34" width="52" height="52" rx="14" fill="#fff" stroke="${accent}" stroke-width="3"/>
        <path d="M46 60l10 10 18-20" stroke="#C9982A" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
  }
}

function buildHtml(plate) {
  const icon = renderIconSvg(plate.visualType, plate.accent);
  const cards = plate.stats
    .map(
      (s, i) => `
      <div style="background:#FFFFFF;border:2px solid ${plate.accent}24;border-radius:20px;padding:20px 22px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 6px 18px rgba(0,0,0,0.04);">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <span style="font-size:13px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;color:${plate.accent};">${s.label}</span>
          <span style="width:26px;height:26px;border-radius:999px;background:${plate.accent};color:#fff;font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center;">${i + 1}</span>
        </div>
        <div style="font-size:24px;font-weight:900;color:#111827;line-height:1.18;margin-bottom:6px;">${s.val}</div>
        <div style="font-size:14.5px;font-weight:500;color:#4B5563;line-height:1.38;">${s.sub}</div>
      </div>`
    )
    .join('');

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 675px;
    font-family: "Segoe UI", "Nirmala UI", system-ui, -apple-system, sans-serif;
    background: linear-gradient(135deg, #FAF7F2 0%, ${plate.bgTint} 100%);
    color: #1F2937;
    padding: 36px 44px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    overflow: hidden;
  }
  .decor-top {
    position: absolute;
    top: -90px;
    right: -90px;
    width: 280px;
    height: 280px;
    border-radius: 999px;
    background: ${plate.accent}12;
  }
  .decor-bot {
    position: absolute;
    bottom: -110px;
    left: -70px;
    width: 260px;
    height: 260px;
    border-radius: 999px;
    background: #C9982A14;
  }
</style>
</head>
<body>
  <div class="decor-top"></div>
  <div class="decor-bot"></div>

  <!-- Header Row -->
  <div style="display:flex;align-items:center;justify-content:space-between;gap:24px;position:relative;z-index:2;">
    <div style="flex:1;">
      <div style="display:inline-flex;align-items:center;gap:8px;background:${plate.accent};color:#FFFFFF;font-size:12px;font-weight:900;letter-spacing:0.08em;padding:6px 14px;border-radius:999px;text-transform:uppercase;margin-bottom:10px;">
        <span>● NATURESMUD MOTHER CARE</span>
        <span style="opacity:0.6;">|</span>
        <span style="color:#FDE68A;">${plate.badge}</span>
      </div>
      <h1 style="font-size:31px;font-weight:900;color:#111827;line-height:1.18;margin-bottom:5px;">${plate.title}</h1>
      <p style="font-size:19px;font-weight:700;color:${plate.accent};line-height:1.3;">${plate.titleNp}</p>
    </div>
    <div style="flex-shrink:0;background:#FFFFFF;border-radius:24px;padding:10px;border:2px solid ${plate.accent}22;box-shadow:0 8px 20px rgba(0,0,0,0.06);">
      ${icon}
    </div>
  </div>

  <!-- 2x2 Visual Clinical Grid -->
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;position:relative;z-index:2;margin:14px 0;">
    ${cards}
  </div>

  <!-- Footer Note -->
  <div style="position:relative;z-index:2;background:#FFFFFF;border-left:6px solid #C9982A;border-radius:14px;padding:14px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px;box-shadow:0 4px 12px rgba(0,0,0,0.04);">
    <p style="font-size:14px;font-weight:600;color:#374151;line-height:1.35;">${plate.footer}</p>
    <div style="flex-shrink:0;text-align:right;font-size:12px;font-weight:800;color:${plate.accent};text-transform:uppercase;letter-spacing:0.05em;">
      naturesmud.com/blog<br/>
      <span style="color:#9CA3AF;font-weight:600;">JHPIEGO · MOH216</span>
    </div>
  </div>
</body>
</html>`;
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1200, height: 675 }, deviceScaleFactor: 1 });

  for (const plate of PLATES) {
    await page.setContent(buildHtml(plate), { waitUntil: 'load' });
    const outPath = path.join(OUT_DIR, plate.file);
    await page.screenshot({ path: outPath, type: 'jpeg', quality: 90 });
    const sizeKb = Math.round(fs.statSync(outPath).size / 1024);
    console.log(`✅ Generated ${plate.file} (${sizeKb} KB)`);
  }

  await browser.close();
  console.log(`\n🎉 All ${PLATES.length} Mother Care plates saved to ${OUT_DIR}`);
}

main().catch((err) => {
  console.error('Image generation failed:', err);
  process.exit(1);
});
