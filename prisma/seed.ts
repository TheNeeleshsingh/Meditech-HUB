import { PrismaClient } from '@prisma/client'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import bcrypt from 'bcryptjs'

const adapter = new PrismaBetterSqlite3({ url: 'file:./dev.db' })
const prisma = new PrismaClient({ adapter })

async function main() {
  await prisma.product.deleteMany()
  await prisma.user.deleteMany()

  // Create Admin User
  const hashedPassword = await bcrypt.hash('admin123', 10)
  await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@meditechhub.com',
      password: hashedPassword,
      role: 'ADMIN'
    }
  })

  const products = [
    // ==========================================
    // 1. DIAGNOSTIC EQUIPMENT
    // ==========================================
    {
      name: "Siemens Magnetom Lumina 3.0T MRI Machine",
      category: "Diagnostic Equipment",
      brand: "Siemens Healthineers",
      shortDescription: "High-field magnetic resonance imaging system offering superior image quality and clinical versatility.",
      usageExplanation: "Used for creating highly detailed diagnostic images of soft tissues, organs, and bones. Provides advanced neurological, orthopedic, and cardiovascular scanning without ionizing radiation.",
      features: JSON.stringify(["70cm BioMatrix Wide Bore", "Acoustic Noise Reduction Technology", "AI-Assisted Image Reconstruction (Deep Resolve)", "Zero-Boil-Off Helium Magnet"]),
      modelInfo: "Model: Lumina 3T | Year: 2026",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹2,80,00,000 - ₹5,20,00,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "8-12 Weeks" },
        { label: "Field Strength", value: "3.0 Tesla" },
        { label: "Bore Size", value: "70 cm" },
        { label: "Gantry Weight", value: "6.5 Tons" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800",
        "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800",
        "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800"
      ]),
      availability: "LIMITED",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?q=80&w=800"
    },
    {
      name: "Siemens Somatom Definition 128-Slice CT Scanner",
      category: "Diagnostic Equipment",
      brand: "Siemens Healthineers",
      shortDescription: "High-speed 128-slice computed tomography scanner for rapid, sub-millimeter clinical imaging.",
      usageExplanation: "Generates high-resolution cross-sectional body scans. Critically utilized for cardiology assessments, oncology staging, trauma evaluation, and internal bleeding detection.",
      features: JSON.stringify(["128 slices per rotation", "Stellar Detector Technology", "Adaptive Dose Shielding", "Metal Artifact Reduction Software"]),
      modelInfo: "Model: Definition AS+ | Year: 2025",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹1,50,00,000 - ₹2,30,00,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "6-8 Weeks" },
        { label: "Slices", value: "128" },
        { label: "Rotation Time", value: "0.33 seconds" },
        { label: "Tube Rating", value: "8.0 MHU" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?q=80&w=800",
        "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800"
    },
    {
      name: "Philips EPIQ Elite 4D Ultrasound / Color Doppler Machine",
      category: "Diagnostic Equipment",
      brand: "Philips Healthcare",
      shortDescription: "High-end clinical diagnostic ultrasound system with 4D imaging and shear-wave elastography.",
      usageExplanation: "Provides live-action non-invasive visual screening of internal anatomy. Critical for prenatal obstetrics, pediatric cardiology, hepatology, and guided biopsies.",
      features: JSON.stringify(["nSIGHT Imaging Architecture", "PureWave Transducer Crystals", "Shear Wave Elastography", "MaxVue HD Display Panel"]),
      modelInfo: "Model: EPIQ Elite | Year: 2025",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹28,00,000 - ₹45,00,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "2-4 Weeks" },
        { label: "Transducers", value: "Linear, Convex, Phased Array" },
        { label: "Display Size", value: "21.5 inch LCD" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800",
        "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1579684453423-f84349ef60b0?q=80&w=800"
    },
    {
      name: "GE Optima XR646 Digital X-Ray Machine",
      category: "Diagnostic Equipment",
      brand: "GE Healthcare",
      shortDescription: "Floor-mounted ceiling suspension digital radiography system with flat panel detectors.",
      usageExplanation: "Utilizes targeted electromagnetic radiation to image skeletal alignments, lung fields, and joint configurations. Crucial in emergency ER triage and orthopedics.",
      features: JSON.stringify(["Auto-Positioning Tube Head", "FlashPad Wireless Detectors", "Helix Advanced Image Processing"]),
      modelInfo: "Model: XR646 Pro",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹38,00,000 - ₹62,00,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "4-6 Weeks" },
        { label: "Generator Rating", value: "65 kW" },
        { label: "Detector Size", value: "41 cm x 41 cm" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?q=80&w=800",
        "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800"
    },
    {
      name: "Olympus Evis Exera III HD Endoscopy & Colonoscopy Tower",
      category: "Diagnostic Equipment",
      brand: "Olympus",
      shortDescription: "High-definition video endoscopy system for internal gastrointestinal diagnostics.",
      usageExplanation: "Allows clinicians to perform internal examinations of the digestive tract. Vital for colonoscopy, gastroscopy, and tissue biopsy collection.",
      features: JSON.stringify(["Dual Focus Optical System", "Narrow Band Imaging (NBI)", "ScopeGuide 3D Visualization", "Waterproof Connector Assembly"]),
      modelInfo: "Model: CV-190 | Year: 2025",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹18,00,000 - ₹32,00,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "3-4 Weeks" },
        { label: "Light Source", value: "300W Xenon" },
        { label: "Resolution", value: "Full HD 1080p" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1579154261294-a101a242886f?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800"
    },

    // ==========================================
    // 2. PATIENT MONITORING EQUIPMENT
    // ==========================================
    {
      name: "Bionet BM7 Multipara Patient Monitor (12.1 Inch)",
      category: "Patient Monitoring Equipment",
      brand: "Bionet",
      shortDescription: "Multi-parameter bedside vital signs monitor for standard ward and semi-ICU applications.",
      usageExplanation: "Tracks essential physiological signs of a patient, including heart activity, pressure levels, and temperature. Widely used in general medicine wards.",
      features: JSON.stringify(["12.1-inch color touchscreen display", "7 ECG lead traces visual output", "SpO2 & NIBP monitoring arrays", "Built-in thermal printing"]),
      modelInfo: "Model: BM7 Pro",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹65,000 - ₹95,000" },
        { label: "MOQ", value: "2 Units" },
        { label: "Lead Time", value: "1-2 Weeks" },
        { label: "Parameters", value: "ECG, SpO2, NIBP, Respiration, Temp" },
        { label: "Power Backup", value: "3 Hours Battery" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1551076805-e166946bc9eb?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
    },
    {
      name: "Mindray BeneVision N17 High-End ICU Multipara Monitor",
      category: "Patient Monitoring Equipment",
      brand: "Mindray",
      shortDescription: "High-acuity clinical ICU patient monitor with module plugin bays.",
      usageExplanation: "Continuous diagnostic level tracking for unstable ICU patients, supporting invasive lines and anesthetic gas gas readings.",
      features: JSON.stringify(["17-inch wide aspect screen", "Seamless plug-and-play parameter modules", "Invasive Blood Pressure (IBP) support", "HemoSight hemodynamics toolset"]),
      modelInfo: "Model: BeneVision N17",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹2,10,000 - ₹3,40,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "2 Weeks" },
        { label: "Standard Parameters", value: "ECG, SpO2, NIBP, Respiration, Dual Temp" },
        { label: "Advanced Modules", value: "IBP, CO2, Cardiac Output, AG (Anesthetic Gas)" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1551076805-e166946bc9eb?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
    },
    {
      name: "Contec CMS8000 Bedside Multipara Patient Monitor",
      category: "Patient Monitoring Equipment",
      brand: "Contec",
      shortDescription: "Compact bedside vital signs monitor for nursing homes and recovery wards.",
      usageExplanation: "Ideal for basic post-operative observation, outpatient clinics, and cardiac monitoring clinics.",
      features: JSON.stringify(["12.1-inch TFT display", "Arrhythmia and ST segment analysis", "Drug calculation tables", "Audio and visual alarm prompts"]),
      modelInfo: "Model: CMS8000",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹42,000 - ₹58,000" },
        { label: "MOQ", value: "3 Units" },
        { label: "Lead Time", value: "1 Week" },
        { label: "Display Resolution", value: "800 x 600" },
        { label: "Weight", value: "4.0 kg" }
      ]),
      gallery: JSON.stringify([
        "/images/contec_cms8000_side.png",
        "/images/contec_cms8000_accessories.png"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "/images/contec_cms8000_front.png"
    },
    {
      name: "BPL Cardiart 108T 3-Channel ECG Machine",
      category: "Patient Monitoring Equipment",
      brand: "BPL Medical Technologies",
      shortDescription: "Compact 3-channel digital electrocardiograph with automatic measurement and interpretation.",
      usageExplanation: "Records electrical activity of the heart for diagnosing arrhythmias, myocardial infarction, and conduction defects. Designed for clinic and bedside rounds.",
      features: JSON.stringify(["3-channel printout on 50mm paper", "Automatic measurement and interpretation", "High resolution thermal printing", "Digital filter to eliminate AC and muscle tremor"]),
      modelInfo: "Model: Cardiart 108T-DIGI",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹22,000 - ₹58,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "1 Week" },
        { label: "ECG Channels", value: "3 Channels" },
        { label: "Paper Size", value: "50mm x 20m Roll" },
        { label: "Operating Modes", value: "Manual, Auto, Arrhythmia" }
      ]),
      gallery: JSON.stringify([
        "/images/bpl_ecg_rolls.png"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "/images/bpl_ecg_machine.png"
    },
    {
      name: "Dr. Morepen GlucoOne Blood Glucose Monitor (BG-03)",
      category: "Patient Monitoring Equipment",
      brand: "Dr. Morepen",
      shortDescription: "Biosensor-based blood glucose monitoring system with no coding technology and fast 5-second results.",
      usageExplanation: "Measures blood glucose levels in blood samples. Ideal for home monitoring and bedside screening by clinicians.",
      features: JSON.stringify([
        "Biosensor Technology for high accuracy",
        "No Coding required for easy operation",
        "Fast 5-second measurement time",
        "Large memory capacity of 300 readings with date and time",
        "Small blood sample volume of 0.5 µL"
      ]),
      modelInfo: "Model: BG-03",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹550 - ₹950" },
        { label: "MOQ", value: "10 Units" },
        { label: "Lead Time", value: "1 Week" },
        { label: "Test Time", value: "5 Seconds" },
        { label: "Sample Size", value: "0.5 µL" },
        { label: "Memory Size", value: "300 results" },
        { label: "Measurement Range", value: "20 - 600 mg/dL" }
      ]),
      gallery: JSON.stringify([
        "/images/glucoone_use.png",
        "/images/glucoone_pack.png",
        "/images/glucoone_promo.png"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "/images/glucoone_main.png"
    },
    {
      name: "Nellcor Bedside Pulse Oximeter (SPO2 Monitor)",
      category: "Patient Monitoring Equipment",
      brand: "Medtronic",
      shortDescription: "Continuous pulse oximeter monitor with SatSeconds alarm management.",
      usageExplanation: "Measures oxygen saturation levels in neonatal, pediatric, and adult patients. Vital for respiratory wards.",
      features: JSON.stringify(["SatSeconds Alarm Management", "Plethysmographic waveform trace", "Neonatal screening preset modes"]),
      modelInfo: "Model: PM100N",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹72,000 - ₹95,000" },
        { label: "MOQ", value: "2 Units" },
        { label: "Lead Time", value: "1 Week" },
        { label: "SpO2 Range", value: "1% to 100%" },
        { label: "Pulse Rate Range", value: "20 to 250 bpm" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
    },
    {
      name: "BPL SmartOxy Fingertip Pulse Oximeter",
      category: "Patient Monitoring Equipment",
      brand: "BPL Medical Technologies",
      shortDescription: "CE-certified high-accuracy fingertip pulse oximeter with multi-directional color OLED display and Perfusion Index measurement.",
      usageExplanation: "Non-invasive measurement of arterial oxygen saturation (SpO2), pulse rate, and perfusion index. Perfect for home health checks, outpatient clinics, and ICU spot-checks.",
      features: JSON.stringify([
        "4-Directional Colour OLED display for multi-angle reading",
        "Highly Accurate SpO2 readings during motion or low perfusion",
        "Visual and audible alarm indications for high/low limits",
        "Measures Perfusion Index (PI) to check pulse strength",
        "CE certified and ISO 13485 compliant"
      ]),
      modelInfo: "Model: SmartOxy",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹1,200 - ₹2,500" },
        { label: "MOQ", value: "20 Units" },
        { label: "Lead Time", value: "1 Week" },
        { label: "SpO2 Range", value: "35% - 100%" },
        { label: "Pulse Rate Range", value: "25 - 250 bpm" },
        { label: "Display Type", value: "Dual-color OLED Display" },
        { label: "Battery Type", value: "2 x AAA Alkaline Batteries" }
      ]),
      gallery: JSON.stringify([
        "/images/bpl_smartoxy_features.png",
        "/images/bpl_smartoxy_04.png",
        "/images/bpl_smartoxy_screen.png"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "/images/bpl_smartoxy_main.png"
    },
    {
      name: "Omron Professional Digital BP Apparatus (HBP-1320)",
      category: "Patient Monitoring Equipment",
      brand: "Omron",
      shortDescription: "Professional desk blood pressure monitor designed for busy medical clinics.",
      usageExplanation: "Quick, highly accurate determination of patient systolic, diastolic, and pulse rate values.",
      features: JSON.stringify(["Clinically validated oscillometric measurement", "Large backlight numerical display", "Robust carry handle layout"]),
      modelInfo: "Model: HBP-1320",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹24,000 - ₹32,000" },
        { label: "MOQ", value: "5 Units" },
        { label: "Lead Time", value: "1 Week" },
        { label: "Accuracy Rating", value: "± 3 mmHg" },
        { label: "Cuff Compatibility", value: "SS, S, M, L, XL sizes" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
    },
    {
      name: "Dr. Morepen BP Monitor (BP-02)",
      category: "Patient Monitoring Equipment",
      brand: "Dr. Morepen",
      shortDescription: "Fully automatic, digital upper-arm blood pressure monitor with comfort inflation technology and irregular heartbeat detection.",
      usageExplanation: "Measures systolic and diastolic blood pressure, and pulse rate. Ideal for home monitoring and point-of-care vital checks.",
      features: JSON.stringify([
        "Comfort Inflation Technology for gentler measurements",
        "Large LCD screen displays Systolic, Diastolic & Pulse rate",
        "Memory storage for up to 60 readings",
        "Hypertension classification indicator (WHO standard color codes)",
        "Irregular Heartbeat detection alerts"
      ]),
      modelInfo: "Model: BP-02",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹700 - ₹1,300" },
        { label: "MOQ", value: "10 Units" },
        { label: "Lead Time", value: "1 Week" },
        { label: "Pressure Range", value: "40 - 230 mmHg" },
        { label: "Pulse Range", value: "40 - 199 beats/min" },
        { label: "Pressure Accuracy", value: "±3 mmHg" },
        { label: "Pulse Accuracy", value: "±5%" }
      ]),
      gallery: JSON.stringify([
        "/images/morepen_bp_features.png",
        "/images/morepen_bp_use.png",
        "/images/morepen_bp_pack.png",
        "/images/morepen_bp_promo.png"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "/images/morepen_bp_main.png"
    },
    {
      name: "BPL Personal Weighing Scale (PWS-01)",
      category: "Patient Monitoring Equipment",
      brand: "BPL Medical Technologies",
      shortDescription: "High-accuracy digital bathroom and clinical body scale with tempered glass platform and 180kg capacity.",
      usageExplanation: "Measures patient body weight with 100g precision. Used in general wards, clinics, OPDs, and home health tracking.",
      features: JSON.stringify([
        "High Accuracy Sensors for precise measurement",
        "Large electronic LCD display screen",
        "6mm thick transparent tempered glass platform",
        "Automatic switch on and off (step-on technology)",
        "Overload and low battery indications"
      ]),
      modelInfo: "Model: PWS-01",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹750 - ₹1,500" },
        { label: "MOQ", value: "10 Units" },
        { label: "Lead Time", value: "1 Week" },
        { label: "Max Capacity", value: "180 kg" },
        { label: "Graduation", value: "100 g" },
        { label: "Platform Material", value: "6mm Tempered Glass" },
        { label: "Units Available", value: "kg, lb, st" }
      ]),
      gallery: JSON.stringify([
        "/images/bpl_scale_features.png",
        "/images/bpl_scale_specs.png",
        "/images/bpl_scale_use.png",
        "/images/bpl_scale_sensor.png"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "/images/bpl_scale_main.png"
    },
    {
      name: "BPL Twin Fetal Monitor / CTG NST Machine (FM9854)",
      category: "Patient Monitoring Equipment",
      brand: "BPL Medical Technologies",
      shortDescription: "Obstetric cardiotocograph (CTG) monitor for twin fetal heart rate monitoring.",
      usageExplanation: "Measures fetal heart rate and uterine contractions during labor. Used in delivery rooms and maternity wards.",
      features: JSON.stringify(["High sensitivity ultrasound transducers", "Twin monitoring capable probes", "Built-in thermal printing module", "Fetal movement calculations"]),
      modelInfo: "Model: FM9854 Dual",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹95,000 - ₹1,40,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "1 Week" },
        { label: "FHR Range", value: "50 - 240 bpm" },
        { label: "TOCO Range", value: "0 - 100 units" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
    },
    {
      name: "Central Monitoring Station (CMS) for ICU / Ward",
      category: "Patient Monitoring Equipment",
      brand: "Mindray",
      shortDescription: "Central telemetry monitoring station software and screen array for nursing stations.",
      usageExplanation: "Consolidates real-time patient monitor feeds from up to 64 beds into a centralized screen setup for nurse viewing.",
      features: JSON.stringify(["Dual-screen layout options", "240-hour telemetry patient waveforms data store", "Audible alerts at central desk"]),
      modelInfo: "Model: BeneVision CMS",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹4,50,000 - ₹8,20,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "3-4 Weeks" },
        { label: "Bed Capacity", value: "Up to 64 Beds" },
        { label: "Network Protocol", value: "Wired/Wireless LAN" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1551076805-e166946bc9eb?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1551076805-e166946bc9eb?q=80&w=800"
    },
    {
      name: "Masimo EMMA Capnography Monitor (ETCO2 Monitor)",
      category: "Patient Monitoring Equipment",
      brand: "Masimo",
      shortDescription: "Portable mainstream capnograph for real-time EtCO2 monitoring.",
      usageExplanation: "Measures end-tidal carbon dioxide levels in intubated patients. Deployed in emergency medical services and ICUs.",
      features: JSON.stringify(["Real-time capnography plots", "Battery operation with zero warm-up time", "Audible alarm systems"]),
      modelInfo: "Model: EMMA Capno",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹1,20,000 - ₹1,80,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "1 Week" },
        { label: "EtCO2 Accuracy", value: "± 2 mmHg" },
        { label: "Battery Life", value: "8 Hours continuous" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
    },
    {
      name: "Philips CCU Cardiac Monitor (IntelliVue)",
      category: "Patient Monitoring Equipment",
      brand: "Philips Healthcare",
      shortDescription: "High-end clinical cardiac monitor with multi-parameter diagnostic analysis.",
      usageExplanation: "Specifically tailored for acute coronary care units (CCU), detecting micro changes in cardiac rhythms.",
      features: JSON.stringify(["IntelliVue portal integration", "Advanced arrhythmia detection algoritms", "15-inch color display panel"]),
      modelInfo: "Model: IntelliVue MX550",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹2,60,000 - ₹4,10,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "2 Weeks" },
        { label: "Cardio Tools", value: "ST Map, Horizon Trends" },
        { label: "IBP Lines", value: "Up to 4 Lines support" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1551076805-e166946bc9eb?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
    },
    {
      name: "Welch Allyn OPD Vital Signs Monitor",
      category: "Patient Monitoring Equipment",
      brand: "Welch Allyn",
      shortDescription: "Spot-check and continuous vital signs monitor for out-patient departments.",
      usageExplanation: "Measures basic patient vital signs (temperature, pressure, oximetry) rapidly for EHR records.",
      features: JSON.stringify(["SureBP 15-second blood pressure readings", "SureTemp Plus oral thermometer", "Wifi data transfer integrations"]),
      modelInfo: "Model: Connex 6000",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹1,45,000 - ₹1,95,000" },
        { label: "MOQ", value: "2 Units" },
        { label: "Lead Time", value: "1 Week" },
        { label: "Display Panel", value: "8-inch Touchscreen" },
        { label: "Data Protocols", value: "HL7 interface standard" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
    },

    // ==========================================
    // 3. ICU EQUIPMENT
    // ==========================================
    {
      name: "Dräger ICU Ventilator (Advanced Evita V800)",
      category: "ICU Equipment",
      brand: "Dräger",
      shortDescription: "Premium ICU ventilator providing high-performance invasive and non-invasive ventilation.",
      usageExplanation: "Assists or replaces breathing functions for critical respiratory patients. Commonly deployed in trauma rooms, adult ICUs, and neonatal units.",
      features: JSON.stringify(["Volume & Pressure Controlled Ventilation", "SmartCare/PS Automated Weaning", "High-Flow Oxygen Therapy", "Integrated CO2 Monitoring"]),
      modelInfo: "Model: V800 | Year: 2025",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹8,50,000 - ₹13,50,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "1-2 Weeks" },
        { label: "Tidal Volume Range", value: "2 ml - 2000 ml" },
        { label: "Screen Size", value: "15.4-inch Touchscreen" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800",
        "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1583912265922-98ff525e6fd7?q=80&w=800"
    },
    {
      name: "B. Braun Volumetric IV Infusion Pump",
      category: "ICU Equipment",
      brand: "B. Braun",
      shortDescription: "Micro-volumetric smart infusion pump with dose error reduction systems.",
      usageExplanation: "Administers precise amounts of intravenous fluids, medications, and nutrition to critically ill ICU patients.",
      features: JSON.stringify(["SpaceGuard Anti-Free-Flow Mechanism", "Drug Library Integration", "Stackable Modular Design", "Battery Backup"]),
      modelInfo: "Model: Infusomat Space V2",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹85,000 - ₹1,40,000" },
        { label: "MOQ", value: "5 Units" },
        { label: "Lead Time", value: "1-2 Weeks" },
        { label: "Infusion Rate Range", value: "0.1 - 1200 ml/h" },
        { label: "Accuracy", value: "± 5%" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
    },
    {
      name: "B. Braun Syringe Infusion Pump",
      category: "ICU Equipment",
      brand: "B. Braun",
      shortDescription: "Compact smart syringe pump for precise micro-volume drug deliveries.",
      usageExplanation: "Delivers minute doses of critical drugs (like vasopressors and anesthetics) using standard syringes under high-precision controls.",
      features: JSON.stringify(["Automatic Syringe Size Detection", "Integrated Drug Dose Calculator", "Compact Stackable Frame", "Wireless Telemetry Compatible"]),
      modelInfo: "Model: Perfusor Space",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹75,000 - ₹1,15,000" },
        { label: "MOQ", value: "5 Units" },
        { label: "Lead Time", value: "1-2 Weeks" },
        { label: "Compatible Syringes", value: "10, 20, 30, 50/60 ml" },
        { label: "Flow Rate Increment", value: "0.01 ml/h" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
    },
    {
      name: "Mindray Biphasic Defibrillator Machine (BeneHeart D6)",
      category: "ICU Equipment",
      brand: "Mindray",
      shortDescription: "Professional 4-in-1 monitor and biphasic defibrillator with AED and pacing.",
      usageExplanation: "Delivers direct electrical shock therapy to restore normal sinus rhythm in emergency cardiac arrest cases. Essential for crash carts and ERs.",
      features: JSON.stringify(["Biphasic Shock Technology", "Manual, AED, Monitor, & Pacing Modes", "Multi-parameter Vital Signs (SpO2, NIBP)", "5-second charging to 360J"]),
      modelInfo: "Model: BeneHeart D6",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹2,50,000 - ₹3,80,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "1 Week" },
        { label: "Energy Selection", value: "1J to 360J" },
        { label: "Battery Run Time", value: "5 hours continuous" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?q=80&w=800"
    },
    {
      name: "Fresenius Dialysis Machine (Hemodialysis 5008S)",
      category: "ICU Equipment",
      brand: "Fresenius Medical Care",
      shortDescription: "Advanced hemodialysis machine offering online hemodiafiltration (HDF) therapy.",
      usageExplanation: "Filters waste products and excess water from patient blood during chronic renal failure treatments. Deployed in dedicated nephrology clinics.",
      features: JSON.stringify(["Online HDF Standard", "AutoSub Plus Fluid Management", "Therapy Monitor Touchscreen Interface", "Online Clearance Monitor (OCM)"]),
      modelInfo: "Model: 5008S Therapy | Year: 2025",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹6,50,000 - ₹9,80,000" },
        { label: "MOQ", value: "2 Units" },
        { label: "Lead Time", value: "3-4 Weeks" },
        { label: "Therapy Types", value: "HD, HDF, HF" },
        { label: "Blood Flow Range", value: "30 - 600 ml/min" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
    },
    {
      name: "Surgical Suction Machine (High-Vacuum Suction Pump)",
      category: "ICU Equipment",
      brand: "Olympus",
      shortDescription: "Heavy-duty surgical suction pump with twin autoclave collection jars.",
      usageExplanation: "Clears blood, fluid, and tissue debris from surgical cavities during operating theater procedures.",
      features: JSON.stringify(["Oil-Free Rotary Pump Mechanism", "Double Overflow Safe Floating Valves", "Anti-Bacterial Hydrophobic Filter", "Pedal-Controlled Operation Mode"]),
      modelInfo: "Model: VS-500",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹45,000 - ₹68,000" },
        { label: "MOQ", value: "2 Units" },
        { label: "Lead Time", value: "1 Week" },
        { label: "Max Vacuum Rating", value: "-0.09 MPa" },
        { label: "Suction Capacity", value: "≥ 40 Liters/min" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1584362917165-526a968579e8?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "/images/suction_machine.png"
    },

    // ==========================================
    // 4. OPERATION THEATRE EQUIPMENT
    // ==========================================
    {
      name: "Operation Theatre OT Table (Electric Maquet Alphamaxx)",
      category: "Operation Theatre Equipment",
      brand: "Getinge (Maquet)",
      shortDescription: "Electro-hydraulic multi-flex operating table designed for specialized surgery procedures.",
      usageExplanation: "Positions patients comfortably and securely during neurosurgery, orthopedic interventions, and laparoscopy procedures.",
      features: JSON.stringify(["Electro-Hydraulic Drive Mechanisms", "X-Ray Translucent Tabletop Sections", "Extreme Modular Shift Controls", "Heavy Weight Capability (Up to 450kg)"]),
      modelInfo: "Model: Alphamaxx 1133 | Year: 2025",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹18,00,000 - ₹28,00,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "4-6 Weeks" },
        { label: "Adjustment Modes", value: "Electric Remote" },
        { label: "Lateral Tilt Angle", value: "20° Left / Right" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1551076805-e166946bc9eb?q=80&w=800"
    },
    {
      name: "Operation Theatre OT Light (LED Shadowless Steris Aurinio)",
      category: "Operation Theatre Equipment",
      brand: "Steris",
      shortDescription: "Shadowless overhead surgical LED light system with high color rendering.",
      usageExplanation: "Illuminates deep surgical sites with pure, heatless lighting. Critical for shadow management in cardiothoracic and neuro operations.",
      features: JSON.stringify(["Multi-lens Matrix Shadow Reduction", "Pure Cold Light Emission (no IR)", "Adjustable Color Temp (3800K-4800K)", "Built-in HD Camera Preparation"]),
      modelInfo: "Model: Aurinio L200",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹5,80,000 - ₹9,50,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "3-4 Weeks" },
        { label: "Light Output", value: "160,000 Lux" },
        { label: "LED Bulb Lifespan", value: "60,000 hours" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1551076805-e166946bc9eb?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800"
    },
    {
      name: "Double Dome LED OT Light (Shadowless Surgical Light)",
      category: "Operation Theatre Equipment",
      brand: "Cognate",
      shortDescription: "Ceiling-mounted double dome surgical LED light setup.",
      usageExplanation: "Provides redundant, continuous shadowless illumination in surgical zones.",
      features: JSON.stringify(["Double dome modular visual system", "Aero-dynamic light head layout", "Variable field sizes"]),
      modelInfo: "Model: Shadowless D2",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹3,20,000 - ₹5,40,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "2 Weeks" },
        { label: "Light intensity", value: "140,000 + 120,000 Lux" },
        { label: "Control unit", value: "LCD Wall Controller" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800"
    },
    {
      name: "Electrosurgical Cautery Machine (Alan 400W)",
      category: "Operation Theatre Equipment",
      brand: "Alan Electronic Systems",
      shortDescription: "High-frequency electrosurgical generator (cautery) with feedback safety sensors.",
      usageExplanation: "Used for cutting, coagulating, desiccating, and fulgurating tissue during micro and macro surgeries.",
      features: JSON.stringify(["Microprocessor patient plate contact alerts", "Monopolar & bipolar operations", "Program memory slots"]),
      modelInfo: "Model: Alan 400W",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹1,45,000 - ₹2,15,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "1-2 Weeks" },
        { label: "RF Power Output", value: "400 Watts Cut" },
        { label: "Safety standard", value: "Class I Type CF" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1551076805-e166946bc9eb?q=80&w=800"
    },
    {
      name: "Diathermy Cautery & Vessel Sealing Machine (Bovie)",
      category: "Operation Theatre Equipment",
      brand: "Bovie Medical",
      shortDescription: "Advanced surgical diathermy machine with vessel sealing capabilities.",
      usageExplanation: "Performs precise vascular sealing and hemostasis during open and laparoscopic surgeries.",
      features: JSON.stringify(["Bovie Bipolar Vessel Sealing technology", "Touchscreen adjustment system", "Digital error code tracking"]),
      modelInfo: "Model: Bovie IDS-310",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹2,80,000 - ₹4,10,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "2 Weeks" },
        { label: "Generator Rating", value: "300 Watts" },
        { label: "Compliance", value: "IEC 60601-1-2" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1551076805-e166946bc9eb?q=80&w=800"
    },
    {
      name: "Eye Surgery Microscope (Zeiss Ophthalmic OPMI Lumera)",
      category: "Operation Theatre Equipment",
      brand: "Carl Zeiss",
      shortDescription: "Professional surgical microscope for ophthalmic and neurosurgical operations.",
      usageExplanation: "Enables micro-vascular surgery and ophthalmology cataract surgeries with superior optical stereography.",
      features: JSON.stringify(["Stereo Coaxial Illumination (SCI)", "Motorized zoom and focus panels", "Integrated HD camera routing"]),
      modelInfo: "Model: OPMI Lumera i",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹14,00,000 - ₹28,00,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "6-8 Weeks" },
        { label: "Objective Lens", value: "f=200 mm" },
        { label: "Magnification Range", value: "4.3x to 25.5x" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800"
    },
    {
      name: "Anesthesia Workstation / Anesthesia Machine (Dräger Primus)",
      category: "Operation Theatre Equipment",
      brand: "Dräger",
      shortDescription: "Complete integrated anesthesia delivery workstation with precision vaporizers.",
      usageExplanation: "Delivers balanced gas concentrations (oxygen, air, nitrous oxide, and anesthetic vapors) to surgical patients. Essential for main operating theaters.",
      features: JSON.stringify(["E-Vent Plus Electronic Ventilator", "Dual Vaporizer Mounting System", "Integrated Patient Monitoring", "Closed-Loop Anaesthesia Control"]),
      modelInfo: "Model: Primus Classic",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹12,00,000 - ₹18,50,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "2-3 Weeks" },
        { label: "Gas Mixing", value: "Electronic Control" },
        { label: "Ventilator Modes", value: "Volume, Pressure, Pressure Support" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "/images/anesthesia_machine.png"
    },
    {
      name: "Laparoscopy Tower Set (Stryker 4K Endoscopy System)",
      category: "Operation Theatre Equipment",
      brand: "Stryker",
      shortDescription: "Complete surgical endoscopy camera and light tower system for minimally invasive surgery.",
      usageExplanation: "Houses light sources, camera consoles, gas insufflators, and recording blocks for arthroscopy and laparoscopy operations.",
      features: JSON.stringify(["4K high resolution visual camera sensor", "Pneumatic CO2 gas insufflator block", "L9000 LED light engine unit"]),
      modelInfo: "Model: Stryker 1688 AIM",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹18,50,000 - ₹34,00,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "4 Weeks" },
        { label: "Insufflation Max", value: "45 Liters/min" },
        { label: "Monitor Size", value: "32-inch 4K Surgical Display" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1579154261294-a101a242886f?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800"
    },

    // ==========================================
    // 5. HOSPITAL FURNITURE
    // ==========================================
    {
      name: "ICU Motorized Bed (5 Function Hillrom)",
      category: "Hospital Furniture",
      brand: "Hillrom",
      shortDescription: "Fully motorized critical care ICU bed with integrated scale and pulmonary therapy.",
      usageExplanation: "Supports bedbound critical care patients. Designed with motorized positioning to prevent pressure ulcers and assist lateral turns.",
      features: JSON.stringify(["One-Button Trendelenburg Adjustment", "Integrated Bed Weighing System", "Dual Side Control Rail Panels", "Bilateral Pulmonary Rotation System"]),
      modelInfo: "Model: ComfortCare ICU V5",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹2,20,000 - ₹3,60,000" },
        { label: "MOQ", value: "3 Units" },
        { label: "Lead Time", value: "2-4 Weeks" },
        { label: "Positions", value: "Fowler, Trendelenburg, Cardiac Chair" },
        { label: "Load Capacity", value: "250 kg Max" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800",
        "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?q=80&w=800"
    },
    {
      name: "Semi-Fowler Hospital Bed (Single Crank Janak)",
      category: "Hospital Furniture",
      brand: "Janak",
      shortDescription: "Robust steel manual semi-fowler bed with collapsible ABS side rails.",
      usageExplanation: "Used in general hospital wards for patients requiring backrest adjustments.",
      features: JSON.stringify(["Crank mechanism for backrest elevation", "Toughened steel sheet deck platform", "Four corner saline stand provisions"]),
      modelInfo: "Model: JSF-101",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹22,000 - ₹35,000" },
        { label: "MOQ", value: "10 Units" },
        { label: "Lead Time", value: "2 Weeks" },
        { label: "Dimensions", value: "2080 L x 900 W x 600 H mm" },
        { label: "Caster Wheels", value: "4 Wheels with brakes" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?q=80&w=800"
    },
    {
      name: "Fowler Hospital Bed (Double Crank Arjo)",
      category: "Hospital Furniture",
      brand: "Arjo",
      shortDescription: "Two-crank manual fowler bed for general care wards.",
      usageExplanation: "Provides manual height, backrest, and knee-rest positioning for recuperating hospital patients.",
      features: JSON.stringify(["Two independent crank systems", "Steel wire mesh mattress platform", "Detachable ABS plastic headboard panels"]),
      modelInfo: "Model: Arjo FB-2",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹34,00,0 - ₹48,000" }, // standard double crank
        { label: "MOQ", value: "5 Units" },
        { label: "Lead Time", value: "2 Weeks" },
        { label: "Crank Controls", value: "Backrest & Kneerest" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?q=80&w=800"
    },
    {
      name: "Electric Patient Bed (Deluxe Ward Bed)",
      category: "Hospital Furniture",
      brand: "Stryker",
      shortDescription: "Motorized general care hospital bed with digital control pendant.",
      usageExplanation: "Deploys in high-end private rooms and stepdown wards for motorized bed positioning.",
      features: JSON.stringify(["Handheld digital control pad", "Automated cardiac chair position link", "Under-bed nightlight LED"]),
      modelInfo: "Model: Stryker Prime Ward",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹1,40,000 - ₹1,95,000" },
        { label: "MOQ", value: "2 Units" },
        { label: "Lead Time", value: "3 Weeks" },
        { label: "Actuators", value: "4 Linak Electric Motors" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?q=80&w=800"
    },
    {
      name: "General Ward Hospital Bed (Plain Standard)",
      category: "Hospital Furniture",
      brand: "Generic",
      shortDescription: "Flat deck general hospital ward patient bed without cranks.",
      usageExplanation: "Found in general nursing wards for long-term clinical care.",
      features: JSON.stringify(["Sturdy tubular steel frame", "Epoxy powder coating finish", "Provision for drop-in IV rods"]),
      modelInfo: "Model: GWB-Flat",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹9,500 - ₹14,000" },
        { label: "MOQ", value: "20 Units" },
        { label: "Lead Time", value: "1-2 Weeks" },
        { label: "Material", value: "Mild Steel" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?q=80&w=800"
    },
    {
      name: "Patient Examination Table / Couch (OPD Janak)",
      category: "Hospital Furniture",
      brand: "Janak",
      shortDescription: "Cushioned clinical examination couch with storage cabinets.",
      usageExplanation: "Used in out-patient clinics (OPD) for quick physical examinations.",
      features: JSON.stringify(["Comfortable rexine foam padding", "Built-in drawer storage modules", "Foldable step stool attachment"]),
      modelInfo: "Model: JEC-50",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹18,000 - ₹26,000" },
        { label: "MOQ", value: "2 Units" },
        { label: "Lead Time", value: "1 Week" },
        { label: "Dimensions", value: "1800 L x 600 W x 800 H mm" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800"
    },
    {
      name: "Emergency Patient Stretcher Trolley (Hydraulic Stryker)",
      category: "Hospital Furniture",
      brand: "Stryker",
      shortDescription: "Heavy-duty hydraulic casualty patient transfer stretcher.",
      usageExplanation: "Used in emergency rooms and triage zones for rapid transfer of trauma patients.",
      features: JSON.stringify(["Dual-pedal hydraulic height adjust", "X-ray translucent deck platform", "Retractable fifth-wheel steering aid"]),
      modelInfo: "Model: Stryker 1005",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹2,10,000 - ₹3,15,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "2 Weeks" },
        { label: "Weight Capacity", value: "318 kg Max" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800"
    },
    {
      name: "Patient Wheelchair (Foldable Karma Ryder)",
      category: "Hospital Furniture",
      brand: "Karma Healthcare",
      shortDescription: "Lightweight foldable wheelchair with aluminum alloy frame.",
      usageExplanation: "Assists non-ambulatory patients during transfers around wards and departments.",
      features: JSON.stringify(["Tough rust-proof aluminum frame", "Foldable backrest layout", "Solid puncture-proof rubber tires"]),
      modelInfo: "Model: Karma Ryder 1",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹8,500 - ₹14,500" },
        { label: "MOQ", value: "5 Units" },
        { label: "Lead Time", value: "1 Week" },
        { label: "Weight Limit", value: "100 kg Max" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800"
    },
    {
      name: "Overbed Food Table / Hospital Bed Table",
      category: "Hospital Furniture",
      brand: "Janak",
      shortDescription: "Height-adjustable overbed table with laminated top plate.",
      usageExplanation: "Positions over the patient bed to facilitate dining and writing during hospitalization.",
      features: JSON.stringify(["Gas-spring assisted height elevation", "ABS raised-edge spills tray", "Caster wheels for easy rolling"]),
      modelInfo: "Model: JOB-22",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹8,000 - ₹12,500" },
        { label: "MOQ", value: "10 Units" },
        { label: "Lead Time", value: "1 Week" },
        { label: "Height Range", value: "760 to 1040 mm" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?q=80&w=800"
    },
    {
      name: "Hospital Bedside Locker / Cabinet (Deluxe)",
      category: "Hospital Furniture",
      brand: "Generic",
      shortDescription: "Mild steel bedside storage locker with key drawer.",
      usageExplanation: "Placed alongside the patient bed to store personal items and diagnostic files.",
      features: JSON.stringify(["ABS drawer and cupboard door panels", "Top stainless steel rail border tray", "Heavy-duty castor wheels with brakes", "Built-in drawer storage and lower shelf"]),
      modelInfo: "Model: BSL-MS01",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹3,200 - ₹5,800" },
        { label: "MOQ", value: "5 Units" },
        { label: "Lead Time", value: "1 Week" },
        { label: "Dimensions", value: "450 L x 400 W x 820 H mm" },
        { label: "Material", value: "Mild Steel with ABS Front Panels" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "/images/bedside_locker.png"
    },
    {
      name: "Surgical Instrument Trolley / Dressings Trolley (SS 304)",
      category: "Hospital Furniture",
      brand: "Generic",
      shortDescription: "Stainless steel instrument trolley with two shelves and rails.",
      usageExplanation: "Holds surgical kits and diagnostic tools beside operating and clinical tables.",
      features: JSON.stringify(["Full 304 grade stainless steel sheets", "Two tiered shelving with guard rails", "Caster wheels with rubber bumpers"]),
      modelInfo: "Model: IT-SS-304",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹8,500 - ₹12,000" },
        { label: "MOQ", value: "5 Units" },
        { label: "Lead Time", value: "1 Week" },
        { label: "Dimensions", value: "760 L x 460 W x 810 H mm" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
    },
    {
      name: "Emergency Crash Cart / Emergency Trolley (Stainless Steel)",
      category: "Hospital Furniture",
      brand: "Generic",
      shortDescription: "Surgical emergency crash cart with drawer slides and accessory racks.",
      usageExplanation: "Organizes essential lifesaving medicines and tools (like defibrillators) for emergency response.",
      features: JSON.stringify(["Six slide-out drawer divisions", "Oxygen cylinder oxygen bracket holder", "Built-in cardiac massage board panel"]),
      modelInfo: "Model: ECC-Premium",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹28,000 - ₹45,000" },
        { label: "MOQ", value: "2 Units" },
        { label: "Lead Time", value: "1-2 Weeks" },
        { label: "Material", value: "SS 304 and ABS trims" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?q=80&w=800"
    },
    {
      name: "Medicine Distribution Trolley / Ward Cart",
      category: "Hospital Furniture",
      brand: "Janak",
      shortDescription: "Mobile medicine distribution cart with locked container drawers.",
      usageExplanation: "Used by ward nurses during morning medication distribution rounds.",
      features: JSON.stringify(["Central key locking system for security", "30 patient medicine bin compartments", "Silent running non-marking casters"]),
      modelInfo: "Model: JMD-30",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹38,000 - ₹52,000" },
        { label: "MOQ", value: "2 Units" },
        { label: "Lead Time", value: "2 Weeks" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800"
    },
    {
      name: "Patient Transfer Stretcher Trolley (Hydraulic Janak)",
      category: "Hospital Furniture",
      brand: "Janak",
      shortDescription: "Hydraulic transfer trolley with height adjustments and side railings.",
      usageExplanation: "Ensures smooth hydraulic vertical elevation to align stretcher decks with hospital beds.",
      features: JSON.stringify(["Foot-pedal hydraulic height adjust lift", "Gas spring assisted trendelenburg tilts", "Collapsible safety guard rails"]),
      modelInfo: "Model: JHT-90",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹1,10,000 - ₹1,65,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "2 Weeks" },
        { label: "Stretcher deck", value: "ABS plastic sheet" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800"
    },

    // ==========================================
    // 6. STERILIZATION EQUIPMENT
    // ==========================================
    {
      name: "Vertical Autoclave Machine / Steam Sterilizer (85L)",
      category: "Sterilization Equipment",
      brand: "Tuttnauer",
      shortDescription: "High-capacity horizontal steam autoclave for surgical instrument sterilization.",
      usageExplanation: "Kills all bacterial and viral spores on metal surgical kits, containers, and gowns using high pressure steam cycles.",
      features: JSON.stringify(["Pre-Vacuum & Post-Vacuum Air Purges", "Microprocessor Control Interface", "Built-in Ticket Printout Validation", "Double Door Interlocking Safety"]),
      modelInfo: "Model: TS-85H",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹4,20,000 - ₹6,80,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "3-4 Weeks" },
        { label: "Chamber Volume", value: "85 Liters" },
        { label: "Sterilization Temp", value: "121°C to 134°C" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1579154261294-a101a242886f?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800"
    },

    // ==========================================
    // 7. LABORATORY EQUIPMENT
    // ==========================================
    {
      name: "Remi Lab Centrifuge Machine (Benchtop R-8C)",
      category: "Laboratory Equipment",
      brand: "Remi Instruments",
      shortDescription: "Benchtop laboratory centrifuge with digital speed and time displays.",
      usageExplanation: "Spins patient blood and urine samples to separate blood cells and platelets for biochemical laboratory test analysis.",
      features: JSON.stringify(["Brushless induction drive motor", "Safety lid-lock mechanism", "Dynamic braking system"]),
      modelInfo: "Model: Remi R-8C",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹18,00,0 - ₹28,000" }, // standard Remi pricing
        { label: "MOQ", value: "2 Units" },
        { label: "Lead Time", value: "1 Week" },
        { label: "Max Speed", value: "6000 RPM" },
        { label: "Tube Capacity", value: "24 Tubes x 15ml" }
      ]),
      gallery: JSON.stringify([]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1579154261294-a101a242886f?q=80&w=800"
    },
    {
      name: "CBC Machine / Cell Counter (Sysmex XP-100)",
      category: "Laboratory Equipment",
      brand: "Sysmex Corporation",
      shortDescription: "Automated 3-part differential cell counter hematology analyzer.",
      usageExplanation: "Automates Complete Blood Count (CBC) analysis in diagnostics and testing labs, providing white and red blood counts in seconds.",
      features: JSON.stringify(["Fully automated cell counting array", "60 samples per hour processing", "Reagent fluid sensor tracking"]),
      modelInfo: "Model: Sysmex XP-100",
      specifications: JSON.stringify([
        { label: "Est. Price", value: "₹3,80,000 - ₹5,20,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "2 Weeks" },
        { label: "Throughput", value: "60 samples/hour" },
        { label: "Parameters Checked", value: "20 Parameters + 3 Histograms" }
      ]),
      gallery: JSON.stringify([
        "https://images.unsplash.com/photo-1579154261294-a101a242886f?q=80&w=800"
      ]),
      availability: "IN_STOCK",
      brochureUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800"
    }
  ]

  for (const p of products) {
    await prisma.product.create({ data: p })
  }

  console.log('Database seeded with Enterprise V6 data (38 Products across 7 Categories - Indian Naming).')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
