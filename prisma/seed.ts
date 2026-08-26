import { prisma } from '../src/lib/prisma'
import bcrypt from 'bcryptjs'

async function main() {
  // Safe Idempotent Seeding: No deleteMany() to preserve production data & inquiries

  // 1. Ensure Admin User Exists
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@meditechhub.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } });
  
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    await prisma.user.create({
      data: {
        name: 'Admin User',
        email: adminEmail,
        password: hashedPassword,
        role: 'ADMIN'
      }
    });
    console.log(`[Seed] Created admin user: ${adminEmail}`);
  } else {
    console.log(`[Seed] Admin user already exists: ${adminEmail}`);
  }

  const products = [
    // ==================================================
    // 1. PATIENT MONITORING EQUIPMENT
    // ==================================================
    {
      name: "Contec CMS8000 12.1-Inch Multipara Patient Monitor",
      category: "Patient Monitoring Equipment",
      subcategory: "Multipara Monitor",
      brand: "Contec Medical Systems",
      modelInfo: "Model: CMS8000",
      modelNumber: "CMS8000",
      shortDescription: "12.1-inch high-resolution color TFT monitor tracking ECG, SPO2, NIBP, RESP, 2-TEMP, and PR.",
      fullDescription: "Contec CMS8000 is an advanced multi-parameter patient monitor designed for ICU, CCU, operation theatre, and general ward patient monitoring. Features real-time waveform display, ST-segment analysis, arrhythmia detection, and central monitoring station connectivity.",
      usageExplanation: "Continuously tracks and displays patient vital signs in critical care units, operating rooms, and post-surgery recovery wards.",
      features: JSON.stringify(["12.1-inch High Resolution Color TFT Screen", "Simultaneous 7-Channel Waveform Display", "ST-Segment & Arrhythmia Analysis", "Built-in Rechargeable Lithium Battery", "Central Monitoring System (CMS) Support"]),
      imageUrl: "/images/products/patient-monitoring/multipara-monitor.png",
      gallery: JSON.stringify([
        "/images/products/patient-monitoring/multipara-monitor.png",
        "/images/contec_cms8000_side.png",
        "/images/contec_cms8000_accessories.png"
      ]),
      minPrice: 28000,
      maxPrice: 42000,
      priceDisplay: "₹28,000 – ₹42,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "3–5 Days",
      warranty: "1 Year Manufacturer Warranty",
      supplierName: "Contec Authorized Indian Supplier",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified", "CDSCO Registered"]),
      specifications: JSON.stringify([
        { label: "Display Size", value: "12.1 Inch TFT" },
        { label: "Parameters", value: "ECG, SpO2, NIBP, Temp, Resp, PR" },
        { label: "Battery Backup", value: "Up to 3 Hours" },
        { label: "Data Storage", value: "480 Hours Trend Review" },
        { label: "Est. Price", value: "₹28,000 – ₹42,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "3–5 Days" }
      ])
    },
    {
      name: "BPL Cardiart 108T-DIGI 3-Channel ECG Machine",
      category: "Patient Monitoring Equipment",
      subcategory: "ECG Monitor",
      brand: "BPL Medical Technologies",
      modelInfo: "Model: Cardiart 108T-DIGI",
      modelNumber: "108T-DIGI",
      shortDescription: "Portable 3-channel electrocardiograph machine with high-resolution LCD and thermal printer.",
      fullDescription: "BPL Cardiart 108T-DIGI is a compact 3-channel digital ECG machine designed for clinics, nursing homes, and hospital cardiology departments. Features simultaneous 12-lead acquisition, automatic interpretation, and digital printouts.",
      usageExplanation: "Records electrical activity of the heart to diagnose myocardial infarction, arrhythmias, and conduction abnormalities.",
      features: JSON.stringify(["3-Channel ECG Recording", "LCD Screen with Real-Time Display", "Automatic ECG Interpretation", "Built-in High Resolution Thermal Printer", "AC/DC Operation with Battery Backup"]),
      imageUrl: "/images/products/patient-monitoring/ecg-monitor.png",
      gallery: JSON.stringify([
        "/images/products/patient-monitoring/ecg-monitor.png",
        "/images/bpl_ecg_rolls.png"
      ]),
      minPrice: 22000,
      maxPrice: 35000,
      priceDisplay: "₹22,000 – ₹35,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "2–4 Days",
      warranty: "1 Year OEM Warranty",
      supplierName: "BPL Authorized Healthcare Partner",
      isVerified: true,
      certifications: JSON.stringify(["ISO 9001", "ISO 13485", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Channels", value: "3 Channel" },
        { label: "Display", value: "Monochrome LCD" },
        { label: "Printer", value: "Thermal Roll (80mm)" },
        { label: "Interpretation", value: "Automatic Glasgow Algorithm" },
        { label: "Est. Price", value: "₹22,000 – ₹35,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "2–4 Days" }
      ])
    },
    {
      name: "BPL SmartOxy Pulse Oximeter",
      category: "Patient Monitoring Equipment",
      subcategory: "SPO2 Monitor",
      brand: "BPL Medical Technologies",
      modelInfo: "Model: SmartOxy",
      modelNumber: "SmartOxy-04",
      shortDescription: "Fingertip pulse oximeter for fast SPO2 blood oxygen and pulse rate measurements.",
      fullDescription: "BPL SmartOxy is a clinical fingertip pulse oximeter offering quick and accurate blood oxygen saturation (SpO2) and pulse rate monitoring for hospital bedside screening and home care.",
      usageExplanation: "Measures oxygen saturation levels in peripheral blood vessels non-invasively.",
      features: JSON.stringify(["OLED Display with Multi-Directional View", "High SpO2 Accuracy (+/- 2%)", "Low Battery Indicator", "Auto Power Off", "Lanyard & Battery Included"]),
      imageUrl: "/images/products/patient-monitoring/spo2-monitor.png",
      gallery: JSON.stringify([
        "/images/products/patient-monitoring/spo2-monitor.png",
        "/images/bpl_smartoxy_screen.png",
        "/images/bpl_smartoxy_features.png"
      ]),
      minPrice: 1200,
      maxPrice: 2400,
      priceDisplay: "₹1,200 – ₹2,400",
      availability: "IN_STOCK",
      moq: "5 Units",
      leadTime: "1–2 Days",
      warranty: "1 Year Replacement Warranty",
      supplierName: "BPL Direct Medical Supplier",
      isVerified: true,
      certifications: JSON.stringify(["CE Certified", "RoHS Compliant"]),
      specifications: JSON.stringify([
        { label: "Display", value: "Dual Color OLED" },
        { label: "SpO2 Range", value: "70% - 100%" },
        { label: "Pulse Range", value: "30 - 250 BPM" },
        { label: "Est. Price", value: "₹1,200 – ₹2,400" },
        { label: "MOQ", value: "5 Units" },
        { label: "Lead Time", value: "1–2 Days" }
      ])
    },
    {
      name: "Dr. Morepen BBP-02 Automatic Blood Pressure Monitor",
      category: "Patient Monitoring Equipment",
      subcategory: "Blood Pressure Monitor",
      brand: "Dr. Morepen",
      modelInfo: "Model: BBP-02",
      modelNumber: "BBP-02",
      shortDescription: "Upper-arm automatic digital blood pressure monitor with WHO blood pressure indicator.",
      fullDescription: "Dr. Morepen BBP-02 features Smart Inflation technology for comfortable and reliable blood pressure readings with irregular heartbeat detection and 120-memory storage.",
      usageExplanation: "Automated measurement of systolic, diastolic blood pressure and pulse rate.",
      features: JSON.stringify(["Comfortable Upper Arm Cuff", "WHO BP Classification Indicator", "Irregular Heartbeat Sensor", "Memory for 2 Users (120 Readings)", "Large LCD Display Panel"]),
      imageUrl: "/images/products/patient-monitoring/blood-pressure-monitor.png",
      gallery: JSON.stringify([
        "/images/products/patient-monitoring/blood-pressure-monitor.png",
        "/images/morepen_bp_pack.png",
        "/images/morepen_bp_use.png"
      ]),
      minPrice: 1450,
      maxPrice: 2200,
      priceDisplay: "₹1,450 – ₹2,200",
      availability: "IN_STOCK",
      moq: "2 Units",
      leadTime: "2–3 Days",
      warranty: "1 Year Warranty",
      supplierName: "Dr. Morepen Authorized Dealer",
      isVerified: true,
      certifications: JSON.stringify(["ISO 9001", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Measurement Method", value: "Oscillometric" },
        { label: "Pressure Range", value: "0 - 300 mmHg" },
        { label: "Memory Storage", value: "120 Sets" },
        { label: "Est. Price", value: "₹1,450 – ₹2,200" },
        { label: "MOQ", value: "2 Units" },
        { label: "Lead Time", value: "2–3 Days" }
      ])
    },
    {
      name: "Mindray BeneVision N17 ICU Patient Monitor",
      category: "Patient Monitoring Equipment",
      subcategory: "ICU Monitor",
      brand: "Mindray",
      modelInfo: "Model: BeneVision N17",
      modelNumber: "N17-ICU",
      shortDescription: "19-inch capacitive touchscreen high-acuity ICU patient monitor with advanced hemodynamics.",
      fullDescription: "Mindray BeneVision N17 provides comprehensive clinical information for critical care units. Supports rSO2, ICG, PiCCO, ScvO2, EEG, and BIS monitoring with seamless electronic health record (EHR) connectivity.",
      usageExplanation: "Monitors complex hemodynamic and physiological parameters in high-acuity intensive care patients.",
      features: JSON.stringify(["19-inch 1080p Capacitive Multi-Touch Screen", "Modular Expansion Slot Architecture", "Advanced Cardiac & Hemodynamic Algorithms", "Paperless Alarm Management", "Seamless Hospital HIS/EMR Integration"]),
      imageUrl: "/images/products/patient-monitoring/icu-monitor.svg",
      gallery: JSON.stringify([
        "/images/products/patient-monitoring/icu-monitor.svg",
        "/images/products/patient-monitoring/central-monitoring-station.svg"
      ]),
      minPrice: 185000,
      maxPrice: 290000,
      priceDisplay: "₹1,85,000 – ₹2,90,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "7–10 Days",
      warranty: "2 Years OEM Warranty",
      supplierName: "Mindray Direct India",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified", "US FDA Cleared"]),
      specifications: JSON.stringify([
        { label: "Display Size", value: "19 Inch Full HD Touch" },
        { label: "Hemodynamics", value: "PiCCO, ScvO2, rSO2, ICG" },
        { label: "Connectivity", value: "HL7, Wi-Fi, Ethernet" },
        { label: "Est. Price", value: "₹1,85,000 – ₹2,90,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "7–10 Days" }
      ])
    },
    {
      name: "Philips Avalon FM30 Fetal & Maternal Monitor",
      category: "Patient Monitoring Equipment",
      subcategory: "Fetal Monitor",
      brand: "Philips Healthcare",
      modelInfo: "Model: Avalon FM30",
      modelNumber: "FM30",
      shortDescription: "High-precision fetal and maternal monitor with Smart Pulse coincidence detection and integrated CTG recorder.",
      fullDescription: "Philips Avalon FM30 provides advanced continuous antepartum and intrapartum monitoring of fetal heart rates (including twins/triplets), uterine activity (TOCO), and maternal vital signs (NIBP, SpO2, Pulse, ECG) with automated Smart Pulse cross-channel verification to distinguish maternal from fetal heart rates.",
      usageExplanation: "Monitors fetal wellbeing, uterine contractions, and maternal vital parameters during antepartum and labor stages.",
      features: JSON.stringify([
        "Smart Pulse Automated Coincidence Detection",
        "Cross-Channel Verification (Separates Maternal & Fetal Heart Rates)",
        "6.5-inch High Resolution Color Touchscreen",
        "Antepartum & Intrapartum Fetal Monitoring",
        "Integrated Dual-Fold Strip Thermal Recorder",
        "External (US/TOCO) and Internal (DECG/IUP) Parameter Support"
      ]),
      imageUrl: "/images/products/patient-monitoring/philips-avalon-fm30.png",
      gallery: JSON.stringify([
        "/images/products/patient-monitoring/philips-avalon-fm30.png"
      ]),
      minPrice: 280000,
      maxPrice: 350000,
      priceDisplay: "₹2,80,000 – ₹3,50,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "3–5 Days",
      warranty: "2 Years Manufacturer Warranty",
      supplierName: "Philips Authorized Healthcare Partner India",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified", "US FDA Cleared", "CDSCO Registered"]),
      specifications: JSON.stringify([
        { label: "Display Size", value: "6.5 Inch Color TFT Touch" },
        { label: "Parameters", value: "Dual FHR, TOCO, Maternal NIBP, SpO2, Pulse, ECG, IUP" },
        { label: "Smart Technology", value: "Smart Pulse Coincidence Detection" },
        { label: "Recorder", value: "Integrated Dual-Fold Thermal Strip" },
        { label: "Est. Price", value: "₹2,80,000 – ₹3,50,000" },
        { label: "MOQ", value: "1 Unit" },
        { label: "Lead Time", value: "3–5 Days" }
      ])
    },

    // ==================================================
    // 2. OT EQUIPMENT
    // ==================================================
    {
      name: "Meditech Hybrid Electro-Hydraulic OT Table",
      category: "OT Equipment",
      subcategory: "OT Table",
      brand: "Meditech Systems",
      modelInfo: "Model: OT-9000E",
      modelNumber: "OT-9000E",
      shortDescription: "Universal electro-hydraulic operating table with C-arm compatible radiolucent tabletop.",
      fullDescription: "Meditech OT-9000E is a premium electro-hydraulic operating table designed for general surgery, orthopedic, urology, gynaecology, neurosurgery, and cardiovascular procedures.",
      usageExplanation: "Positions patients precisely for surgical access with motorized height, Trendelenburg, lateral tilt, and backplate controls.",
      features: JSON.stringify(["Radiolucent Tabletop for C-Arm Fluoroscopy", "Memory Foam Anti-Bacterial Mattress", "Remote Control Handle with Safety Lock", "Stainless Steel Grade 304 Base Base", "Emergency Battery Backup System"]),
      imageUrl: "/images/products/ot-equipment/ot-table.svg",
      gallery: JSON.stringify([
        "/images/products/ot-equipment/ot-table.svg"
      ]),
      minPrice: 165000,
      maxPrice: 285000,
      priceDisplay: "₹1,65,000 – ₹2,85,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "1–2 Weeks",
      warranty: "2 Years Comprehensive Warranty",
      supplierName: "Meditech India Surgical Division",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Max Load", value: "250 kg" },
        { label: "Height Adjustment", value: "680mm - 980mm" },
        { label: "Trendelenburg", value: "+/- 25 degrees" },
        { label: "Tabletop Material", value: "Carbon Fiber Radiolucent" },
        { label: "Est. Price", value: "₹1,65,000 – ₹2,85,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },
    {
      name: "Dräger Primus Anesthesia Workstation",
      category: "OT Equipment",
      subcategory: "Anesthesia Machine",
      brand: "Dräger",
      modelInfo: "Model: Primus",
      modelNumber: "Primus-2025",
      shortDescription: "High-end integrated anesthesia delivery system with piston ventilator and multi-gas monitoring.",
      fullDescription: "Dräger Primus represents the gold standard in operating theatre anesthesia workstations. Equipped with E-vent plus electrically driven piston ventilator, automatic gas mixing, and agent monitoring.",
      usageExplanation: "Delivers controlled volatile anesthetic gases and ventilation support to patients undergoing surgery.",
      features: JSON.stringify(["Piston-Driven E-Vent Plus Ventilator", "Integrated Anesthetic Agent Gas Analyzer", "Auto-Flow Low Gas Delivery System", "TFT Color Screen Interface", "Electronic Gas Mixer with Oxygen Guard"]),
      imageUrl: "/images/products/ot-equipment/anesthesia-machine.png",
      gallery: JSON.stringify([
        "/images/products/ot-equipment/anesthesia-machine.png"
      ]),
      minPrice: 850000,
      maxPrice: 1450000,
      priceDisplay: "₹8,50,000 – ₹14,50,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "3–4 Weeks",
      warranty: "2 Years OEM Factory Support",
      supplierName: "Dräger Medical India",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified", "US FDA Cleared"]),
      specifications: JSON.stringify([
        { label: "Ventilator Type", value: "Electrically Driven Piston" },
        { label: "Tidal Volume", value: "20 - 1400 mL" },
        { label: "Vaporizers", value: "Dual Selectatec Mount" },
        { label: "Est. Price", value: "₹8,50,000 – ₹14,50,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },
    {
      name: "Mindray HyLED 9 Series Shadowless Surgical Light",
      category: "OT Equipment",
      subcategory: "OT Light",
      brand: "Mindray",
      modelInfo: "Model: HyLED 9700/9500",
      modelNumber: "HyLED-9",
      shortDescription: "Dual-dome ceiling-mounted shadowless LED surgical operating theatre light.",
      fullDescription: "Mindray HyLED 9 Series offers shadow control technology, variable color temperature adjustment (3800K-5000K), and high Color Rendering Index (CRI 96) for accurate tissue representation.",
      usageExplanation: "Provides deep cavity illumination for surgical teams without heat radiation.",
      features: JSON.stringify(["Ultra-Long LED Lifespan (60,000+ Hours)", "AWC Automatic Shadow Management", "Adjustable Color Temperature", "Integrated HD Camera Option", "Ergonomic Central Handle Control"]),
      imageUrl: "/images/products/ot-equipment/ot-light.svg",
      gallery: JSON.stringify([
        "/images/products/ot-equipment/ot-light.svg",
        "/images/products/ot-equipment/shadowless-lamp.svg"
      ]),
      minPrice: 220000,
      maxPrice: 380000,
      priceDisplay: "₹2,20,000 – ₹3,80,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "1–2 Weeks",
      warranty: "3 Years Warranty",
      supplierName: "Mindray India Surgical",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Illuminance", value: "160,000 / 140,000 Lux" },
        { label: "Color Temp", value: "3800K - 5000K" },
        { label: "Color Rendering Index", value: "96 Ra" },
        { label: "Est. Price", value: "₹2,20,00,000 – ₹3,80,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },
    {
      name: "Erbe VIO 300S Electrosurgical Unit",
      category: "OT Equipment",
      subcategory: "Electrosurgical Unit",
      brand: "Erbe Elektromedizin",
      modelInfo: "Model: VIO 300S",
      modelNumber: "VIO-300S",
      shortDescription: "Advanced 300W digital electrosurgical generator for monopolar and bipolar cutting/coagulation.",
      fullDescription: "Erbe VIO 300S automatically regulates output power depending on tissue impedance, delivering precise micro-surgical cutting and argon plasma coagulation compatibility.",
      usageExplanation: "Surgically cuts tissue and stops bleeding via electrical current.",
      features: JSON.stringify(["Automatic Tissue Resistance Sensing", "Monopolar Cut/Coag & Bipolar Coagulation", "Plug & Play Smart Instrument Detection", "Argon Plasma Coagulation (APC2) Interface"]),
      imageUrl: "/images/products/ot-equipment/electrosurgical-unit.svg",
      gallery: JSON.stringify([
        "/images/products/ot-equipment/electrosurgical-unit.svg"
      ]),
      minPrice: 340000,
      maxPrice: 520000,
      priceDisplay: "₹3,40,000 – ₹5,20,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "2 Weeks",
      warranty: "1 Year OEM Warranty",
      supplierName: "Erbe Authorized Dealer India",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Max Power Output", value: "300 Watts" },
        { label: "Frequency", value: "350 kHz" },
        { label: "Modes", value: "AUTO CUT, SOFT COAG, FORCED COAG, BIPOLAR" },
        { label: "Est. Price", value: "₹3,40,000 – ₹5,20,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },
    {
      name: "Olympus VISERA ELITE II 4K Endoscopy Tower",
      category: "OT Equipment",
      subcategory: "Endoscopy Tower",
      brand: "Olympus",
      modelInfo: "Model: Visera Elite II",
      modelNumber: "OTV-S300",
      shortDescription: "Integrated 4K UHD video processing and LED light source unit for minimally invasive surgery.",
      fullDescription: "Olympus VISERA ELITE II simplifies laparoscopic, urological, and ENT endoscopic procedures with 4K resolution, Narrow Band Imaging (NBI), and 3D imaging capability.",
      usageExplanation: "Enables surgeons to perform minimally invasive laparoscopic surgeries with ultra-clear video imaging.",
      features: JSON.stringify(["4K UHD Video Processing", "Narrow Band Imaging (NBI) Technology", "Integrated LED Cold Light Source", "Touchscreen Control Console", "USB Video Recording & Still Image Capture"]),
      imageUrl: "/images/products/ot-equipment/endoscopy-tower.svg",
      gallery: JSON.stringify([
        "/images/products/ot-equipment/endoscopy-tower.svg"
      ]),
      minPrice: 1850000,
      maxPrice: 3200000,
      priceDisplay: "₹18,50,000 – ₹32,00,000",
      availability: "LIMITED",
      moq: "1 System",
      leadTime: "4–6 Weeks",
      warranty: "2 Years OEM Support",
      supplierName: "Olympus Medical India",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified", "US FDA Cleared"]),
      specifications: JSON.stringify([
        { label: "Resolution", value: "3840 x 2160 (4K UHD)" },
        { label: "Light Source", value: "High Intensity LED" },
        { label: "Special Light", value: "NBI (Narrow Band Imaging)" },
        { label: "Est. Price", value: "₹18,50,000 – ₹32,00,000" },
        { label: "MOQ", value: "1 System" }
      ])
    },

    // ==================================================
    // 3. HOSPITAL FURNITURE
    // ==================================================
    {
      name: "Godrej Interio Motorized 5-Function ICU Bed",
      category: "Hospital Furniture",
      subcategory: "ICU Bed",
      brand: "Godrej Interio",
      modelInfo: "Model: ICU-5F Motorized",
      modelNumber: "GI-ICU-5F",
      shortDescription: "Fully motorized 5-function electric ICU bed with CPR quick release and nurse control panel.",
      fullDescription: "Godrej Interio 5-Function ICU Bed offers electrical adjustment of backrest, knee-rest, height, Trendelenburg, and Reverse Trendelenburg. Equipped with ABS split side rails, dual nurse control panel, and central braking system.",
      usageExplanation: "Provides maximum patient comfort, safety, and caregiver accessibility in intensive care environments.",
      features: JSON.stringify(["5 Motorized Functions (Height, Back, Knee, Trendelenburg, Rev-Trendelenburg)", "ABS Split Tuck-Away Side Rails with Angle Indicators", "Central Locking Castor Wheels", "One-Touch Manual CPR Release Handle", "Radiolucent Backrest with X-Ray Cassette Holder"]),
      imageUrl: "/images/products/hospital-furniture/icu-bed.svg",
      gallery: JSON.stringify([
        "/images/products/hospital-furniture/icu-bed.svg",
        "/images/products/hospital-furniture/electric-hospital-bed.svg"
      ]),
      minPrice: 85000,
      maxPrice: 145000,
      priceDisplay: "₹85,000 – ₹1,45,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "3–7 Days",
      warranty: "2 Years Warranty",
      supplierName: "Godrej Interio Healthcare Division",
      isVerified: true,
      certifications: JSON.stringify(["ISO 9001", "ISO 13485", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Functions", value: "5 Function Electric" },
        { label: "Weight Capacity", value: "220 kg" },
        { label: "Castor Size", value: "125mm Central Locking" },
        { label: "Framework", value: "Epoxy Powder Coated Mild Steel" },
        { label: "Est. Price", value: "₹85,000 – ₹1,45,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },
    {
      name: "Meditech Deluxe Bedside Locker Cabinet",
      category: "Hospital Furniture",
      subcategory: "Bedside Locker",
      brand: "Meditech Furniture",
      modelInfo: "Model: BL-102",
      modelNumber: "BL-102",
      shortDescription: "CRCA steel hospital bedside locker with ABS top, towel rail, and smooth castors.",
      fullDescription: "Meditech BL-102 is a durable hospital ward bedside locker cabinet constructed from premium powder-coated steel with an anti-microbial molded ABS top tray.",
      usageExplanation: "Stores personal belongings, medicines, and water bottles for admitted ward patients.",
      features: JSON.stringify(["CRCA Sheet Steel Body with Powder Coating", "Molded ABS Top with Raised Anti-Spill Edges", "Single Drawer & Bottom Cabinet", "Side Towel Rail & Shoe Rack Base", "Twin Swivel Castor Wheels"]),
      imageUrl: "/images/products/hospital-furniture/bedside-locker.png",
      gallery: JSON.stringify([
        "/images/products/hospital-furniture/bedside-locker.png"
      ]),
      minPrice: 3800,
      maxPrice: 6500,
      priceDisplay: "₹3,800 – ₹6,500",
      availability: "IN_STOCK",
      moq: "5 Units",
      leadTime: "2–4 Days",
      warranty: "1 Year Structural Warranty",
      supplierName: "Meditech Direct Furniture Depot",
      isVerified: true,
      certifications: JSON.stringify(["ISO 9001"]),
      specifications: JSON.stringify([
        { label: "Dimensions", value: "400 x 400 x 820 mm" },
        { label: "Material", value: "CRCA Steel & ABS Top" },
        { label: "Finish", value: "7-Tank Epoxy Powder Coated" },
        { label: "Est. Price", value: "₹3,800 – ₹6,500" },
        { label: "MOQ", value: "5 Units" }
      ])
    },
    {
      name: "Meditech Emergency Resuscitation Crash Cart",
      category: "Hospital Furniture",
      subcategory: "Crash Cart",
      brand: "Meditech Furniture",
      modelInfo: "Model: CC-500",
      modelNumber: "CC-500",
      shortDescription: "ABS medical crash cart trolley with 5 drawers, IV pole, CPR board, and oxygen tank holder.",
      fullDescription: "Meditech CC-500 Emergency Crash Cart is an essential mobile station for code blue resuscitation events. Features high-strength ABS construction, central key lock, utility bins, and defibrillator shelf.",
      usageExplanation: "Organizes emergency medications, airway equipment, and defibrillators for instant transport during cardiac arrests.",
      features: JSON.stringify(["High-Strength ABS Modular Construction", "5 Color-Coded Sealed Drawers", "Integrated CPR Cardiac Backboard", "Top Defibrillator Tray & Sliding Side Shelf", "Centralized Key Lock & Breakaway Seals"]),
      imageUrl: "/images/products/hospital-furniture/crash-cart.svg",
      gallery: JSON.stringify([
        "/images/products/hospital-furniture/crash-cart.svg"
      ]),
      minPrice: 28500,
      maxPrice: 42000,
      priceDisplay: "₹28,500 – ₹42,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "3–5 Days",
      warranty: "1 Year Warranty",
      supplierName: "Meditech Hospital Solutions",
      isVerified: true,
      certifications: JSON.stringify(["ISO 9001", "ISO 13485"]),
      specifications: JSON.stringify([
        { label: "Drawers", value: "5 (2 Small, 2 Medium, 1 Large)" },
        { label: "Castor Diameter", value: "125mm Swivel with Brakes" },
        { label: "Accessories", value: "IV Pole, Oxygen Cylinder Holder, CPR Board" },
        { label: "Est. Price", value: "₹28,500 – ₹42,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },
    {
      name: "Meditech Hydraulic Patient Transfer Stretcher Trolley",
      category: "Hospital Furniture",
      subcategory: "Stretcher",
      brand: "Meditech Furniture",
      modelInfo: "Model: ST- hydraulic",
      modelNumber: "ST-800",
      shortDescription: "Hydraulic height-adjustable emergency transport stretcher trolley with collapsible side rails.",
      fullDescription: "Meditech ST-800 features twin hydraulic pumps for effortless height adjustment, Trendelenburg tilting, direction-steering 5th wheel, and durable radiolucent bed top.",
      usageExplanation: "Safely transports emergency and trauma patients within hospital departments.",
      features: JSON.stringify(["Twin Hydraulic Height Adjustment (560mm-890mm)", "Gas-Spring Backrest Adjustment", "Collapsible Stainless Steel Side Guard Rails", "Directional 5th Wheel for Smooth Cornering", "Built-In Oxygen Cylinder Tray"]),
      imageUrl: "/images/products/hospital-furniture/stretcher.svg",
      gallery: JSON.stringify([
        "/images/products/hospital-furniture/stretcher.svg"
      ]),
      minPrice: 48000,
      maxPrice: 75000,
      priceDisplay: "₹48,000 – ₹75,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "4–6 Days",
      warranty: "1 Year OEM Warranty",
      supplierName: "Meditech Ward & ICU Gear",
      isVerified: true,
      certifications: JSON.stringify(["ISO 9001", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Safe Working Load", value: "220 kg" },
        { label: "Castor Size", value: "150mm Central Locking" },
        { label: "Mattress Thickness", value: "70mm High Density Waterproof" },
        { label: "Est. Price", value: "₹48,000 – ₹75,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },

    // ==================================================
    // 4. DIAGNOSTIC EQUIPMENT
    // ==================================================
    {
      name: "Siemens Magnetom Lumina 3.0T MRI Machine",
      category: "Diagnostic Equipment",
      subcategory: "MRI Scanner",
      brand: "Siemens Healthineers",
      modelInfo: "Model: Lumina 3T",
      modelNumber: "Lumina-3T",
      shortDescription: "High-field 3.0 Tesla magnetic resonance imaging system with 70cm wide bore and AI reconstruction.",
      fullDescription: "Siemens Magnetom Lumina 3.0T provides extraordinary image clarity and clinical versatility. Features BioMatrix technology, Deep Resolve AI image reconstruction, and zero-boil-off helium magnet technology.",
      usageExplanation: "Generates high-contrast non-invasive magnetic resonance scans of neurological, musculoskeletal, abdominal, and cardiovascular structures.",
      features: JSON.stringify(["70cm BioMatrix Wide Bore for Patient Comfort", "Deep Resolve AI-Assisted Fast Scanning", "Acoustic Noise Reduction Quiet Suite", "Zero-Boil-Off Helium Magnet Design"]),
      imageUrl: "/images/products/diagnostic/mri-machine.svg",
      gallery: JSON.stringify([
        "/images/products/diagnostic/mri-machine.svg"
      ]),
      minPrice: 28000000,
      maxPrice: 52000000,
      priceDisplay: "₹2,80,00,000 – ₹5,20,00,000",
      availability: "LIMITED",
      moq: "1 Unit",
      leadTime: "8–12 Weeks",
      warranty: "2 Years Complete Factory Warranty",
      supplierName: "Siemens Healthineers India",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified", "US FDA Cleared"]),
      specifications: JSON.stringify([
        { label: "Field Strength", value: "3.0 Tesla" },
        { label: "Bore Diameter", value: "70 cm Wide Bore" },
        { label: "Gradient System", value: "XJR 45 mT/m @ 200 T/m/s" },
        { label: "Helium Consumption", value: "Zero-Boil-Off Technology" },
        { label: "Est. Price", value: "₹2,80,00,000 – ₹5,20,00,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },
    {
      name: "Siemens Somatom Definition 128-Slice CT Scanner",
      category: "Diagnostic Equipment",
      subcategory: "CT Scanner",
      brand: "Siemens Healthineers",
      modelInfo: "Model: Definition AS+",
      modelNumber: "Somatom-128",
      shortDescription: "High-speed 128-slice computed tomography scanner for cardiac, oncology, and trauma imaging.",
      fullDescription: "Siemens Somatom Definition 128-Slice CT Scanner delivers rapid sub-millimeter isotropic resolution at ultra-low X-ray radiation doses with SAFIRE iterative reconstruction.",
      usageExplanation: "Produces 3D volumetric X-ray attenuation images for trauma workups, cardiac angiography, and oncology staging.",
      features: JSON.stringify(["128 Slices per Rotation", "Stellar Detector Technology", "SAFIRE Low-Dose Iterative Reconstruction", "Fast 0.33s Rotation Speed"]),
      imageUrl: "/images/products/diagnostic/ct-scanner.svg",
      gallery: JSON.stringify([
        "/images/products/diagnostic/ct-scanner.svg"
      ]),
      minPrice: 15000000,
      maxPrice: 23000000,
      priceDisplay: "₹1,50,00,000 – ₹2,30,00,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "6–8 Weeks",
      warranty: "2 Years Factory Warranty",
      supplierName: "Siemens Healthineers India",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified", "US FDA Cleared"]),
      specifications: JSON.stringify([
        { label: "Slices", value: "128 Slices" },
        { label: "Gantry Aperture", value: "78 cm" },
        { label: "Rotation Time", value: "0.33 Seconds" },
        { label: "Tube Capacity", value: "8.0 MHU" },
        { label: "Est. Price", value: "₹1,50,00,000 – ₹2,30,00,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },
    {
      name: "Philips EPIQ Elite 4D Ultrasound / Color Doppler",
      category: "Diagnostic Equipment",
      subcategory: "Ultrasound Machine",
      brand: "Philips Healthcare",
      modelInfo: "Model: EPIQ Elite",
      modelNumber: "EPIQ-Elite",
      shortDescription: "Premium diagnostic ultrasound system with nSIGHT architecture and shear-wave elastography.",
      fullDescription: "Philips EPIQ Elite represents top-tier clinical diagnostic ultrasound performance for obstetrics, cardiology, vascular doppler, abdominal, and musculoskeletal imaging.",
      usageExplanation: "Non-invasively visualizes internal soft tissues, fetal development, cardiac valves, and blood flow velocity.",
      features: JSON.stringify(["nSIGHT Proprietary Beamforming Architecture", "PureWave Crystal Transducers", "Shear Wave Elastography", "21.5-inch HD MaxVue Display Screen"]),
      imageUrl: "/images/products/diagnostic/ultrasound-machine.svg",
      gallery: JSON.stringify([
        "/images/products/diagnostic/ultrasound-machine.svg"
      ]),
      minPrice: 2800000,
      maxPrice: 4500000,
      priceDisplay: "₹28,00,000 – ₹45,00,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "2–4 Weeks",
      warranty: "2 Years Warranty",
      supplierName: "Philips India Healthcare",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified", "US FDA Cleared"]),
      specifications: JSON.stringify([
        { label: "Transducers Supported", value: "Convex, Linear, Phased Array, Endocavitary" },
        { label: "Imaging Modes", value: "2D, 3D/4D, Color Doppler, Pulsed Wave, CW" },
        { label: "Display Size", value: "21.5 Inch HD LCD" },
        { label: "Est. Price", value: "₹28,00,000 – ₹45,00,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },
    {
      name: "Dr. Morepen GlucoOne BG-03 Blood Glucose Monitor",
      category: "Diagnostic Equipment",
      subcategory: "Blood Glucose Meter",
      brand: "Dr. Morepen",
      modelInfo: "Model: BG-03",
      modelNumber: "BG-03",
      shortDescription: "Self-testing blood glucose monitoring system with 50 test strips.",
      fullDescription: "Dr. Morepen GlucoOne BG-03 requires only 0.5 µL blood sample and delivers accurate blood glucose readings in just 5 seconds.",
      usageExplanation: "Measures blood glucose concentration for diabetes management.",
      features: JSON.stringify(["Biosensor Technology", "Requires 0.5 microliter sample", "Results in 5 Seconds", "300 Memory Slots with Date & Time"]),
      imageUrl: "/images/products/diagnostic/blood-glucose-meter.png",
      gallery: JSON.stringify([
        "/images/products/diagnostic/blood-glucose-meter.png",
        "/images/glucoone_pack.png"
      ]),
      minPrice: 650,
      maxPrice: 1200,
      priceDisplay: "₹650 – ₹1,200",
      availability: "IN_STOCK",
      moq: "10 Kits",
      leadTime: "1–2 Days",
      warranty: "Lifetime Warranty on Meter",
      supplierName: "Dr. Morepen Authorized Partner",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Test Time", value: "5 Seconds" },
        { label: "Sample Volume", value: "0.5 µL" },
        { label: "Strips Included", value: "50 Strips" },
        { label: "Est. Price", value: "₹650 – ₹1,200" },
        { label: "MOQ", value: "10 Kits" }
      ])
    },

    // ==================================================
    // 5. LIFE SUPPORT EQUIPMENT
    // ==================================================
    {
      name: "Hamilton C6 ICU Critical Care Ventilator",
      category: "Life Support Equipment",
      subcategory: "Ventilator",
      brand: "Hamilton Medical",
      modelInfo: "Model: Hamilton-C6",
      modelNumber: "C6-ICU",
      shortDescription: "Next-generation ICU mechanical ventilator with IntelliCycle ventilation and adaptive support.",
      fullDescription: "Hamilton C6 offers advanced ventilation modes (INTELLiVENT-ASV) that automatically adjust ventilation and oxygenation parameters continuously based on lung dynamics.",
      usageExplanation: "Sustains respiratory function in patients with acute respiratory distress syndrome (ARDS), trauma, or respiratory failure.",
      features: JSON.stringify(["INTELLiVENT-ASV Automated Ventilation", "17-inch High Definition Touchscreen", "Integrated High-Flow Oxygen Therapy", "Real-Time Transpulmonary Pressure Monitoring", "Dynamic Lung Visualizer"]),
      imageUrl: "/images/products/life-support/ventilator-icu.svg",
      gallery: JSON.stringify([
        "/images/products/life-support/ventilator-icu.svg"
      ]),
      minPrice: 1250000,
      maxPrice: 1950000,
      priceDisplay: "₹12,50,000 – ₹19,50,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "1–2 Weeks",
      warranty: "2 Years OEM Warranty",
      supplierName: "Hamilton Medical India",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified", "US FDA Cleared"]),
      specifications: JSON.stringify([
        { label: "Tidal Volume", value: "20 to 2000 mL" },
        { label: "Modes", value: "ASV, INTELLiVENT, PCV, VCV, SIMV, CPAP/PSV, HiFlowO2" },
        { label: "Screen", value: "17 Inch TFT Color Touch" },
        { label: "Est. Price", value: "₹12,50,000 – ₹19,50,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },
    {
      name: "Zoll R Series Biphasic Defibrillator Monitor",
      category: "Life Support Equipment",
      subcategory: "Defibrillator",
      brand: "Zoll Medical",
      modelInfo: "Model: R Series ALS",
      modelNumber: "R-ALS",
      shortDescription: "Professional biphasic defibrillator with CPR dashboard and transcutaneous pacing.",
      fullDescription: "Zoll R Series provides comprehensive resuscitation tools, real-time CPR quality feedback (depth and rate), biphasic 200J shock delivery, and external transcutaneous pacing.",
      usageExplanation: "Delivers therapeutic electrical shocks to terminate life-threatening ventricular fibrillation and tachycardia.",
      features: JSON.stringify(["Real CPR Help with Depth and Rate Prompts", "Biphasic Rectilinear Waveform (RBW)", "External Transcutaneous Pacing Mode", "3-Lead / 12-Lead ECG Monitoring", "One-Step Adult/Pediatric Electrodes"]),
      imageUrl: "/images/products/life-support/defibrillator.svg",
      gallery: JSON.stringify([
        "/images/products/life-support/defibrillator.svg"
      ]),
      minPrice: 380000,
      maxPrice: 620000,
      priceDisplay: "₹3,80,000 – ₹6,20,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "1 Week",
      warranty: "2 Years Warranty",
      supplierName: "Zoll Authorized Distributor India",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified", "US FDA Cleared"]),
      specifications: JSON.stringify([
        { label: "Waveform", value: "Biphasic Rectilinear" },
        { label: "Energy Output", value: "1 to 200 Joules" },
        { label: "Display", value: "Color LCD Screen" },
        { label: "Est. Price", value: "₹3,80,000 – ₹6,20,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },
    {
      name: "Fresenius 4008S V10 Hemodialysis Machine",
      category: "Life Support Equipment",
      subcategory: "Dialysis Machine",
      brand: "Fresenius Medical Care",
      modelInfo: "Model: 4008S V10",
      modelNumber: "4008S-V10",
      shortDescription: "Renal replacement therapy hemodialysis unit with Online Clearance Monitor (OCM).",
      fullDescription: "Fresenius 4008S V10 is trusted worldwide for safe renal replacement therapy. Features Online Clearance Monitoring (OCM), DIASAFE plus ultrafilter for ultra-pure dialysate, and automated priming.",
      usageExplanation: "Filters metabolic waste products and excess fluid from blood in patients with end-stage renal disease (ESRD).",
      features: JSON.stringify(["Online Clearance Monitor (OCM) for Real-Time Kt/V", "DIASAFE Plus Ultra-Pure Fluid Filter", "Automated Priming & Disinfection Cycles", "Ultrafiltration Profile Programming"]),
      imageUrl: "/images/products/life-support/dialysis-machine.svg",
      gallery: JSON.stringify([
        "/images/products/life-support/dialysis-machine.svg"
      ]),
      minPrice: 680000,
      maxPrice: 950000,
      priceDisplay: "₹6,80,000 – ₹9,50,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "2–3 Weeks",
      warranty: "2 Years Warranty",
      supplierName: "Fresenius Medical Care India",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Blood Pump Rate", value: "15 to 600 mL/min" },
        { label: "Dialysate Flow", value: "300 / 500 / 800 mL/min" },
        { label: "UF Rate", value: "0 to 4000 mL/h" },
        { label: "Est. Price", value: "₹6,80,000 – ₹9,50,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },
    {
      name: "B. Braun Perfusor Space Syringe Infusion Pump",
      category: "Life Support Equipment",
      subcategory: "Infusion Pump",
      brand: "B. Braun",
      modelInfo: "Model: Perfusor Space",
      modelNumber: "Perfusor-Space",
      shortDescription: "Compact high-precision micro-syringe infusion pump with dose error reduction system.",
      fullDescription: "B. Braun Perfusor Space syringe pump provides accurate medication infusion for critical care, pediatrics, and anesthesia. Features custom drug library and automatic syringe size recognition.",
      usageExplanation: "Delivers exact doses of concentrated intravenous drugs over specified timeframes.",
      features: JSON.stringify(["Dose Error Reduction System (DERS)", "Automatic Syringe Size Recognition (2ml - 60ml)", "Piston Drive High Rate Accuracy (+/- 2%)", "Battery Operation up to 8 Hours"]),
      imageUrl: "/images/products/life-support/syringe-pump.svg",
      gallery: JSON.stringify([
        "/images/products/life-support/syringe-pump.svg"
      ]),
      minPrice: 38000,
      maxPrice: 55000,
      priceDisplay: "₹38,000 – ₹55,000",
      availability: "IN_STOCK",
      moq: "2 Units",
      leadTime: "3–5 Days",
      warranty: "1 Year OEM Warranty",
      supplierName: "B. Braun India Medical",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Flow Rate Range", value: "0.01 to 999.9 mL/h" },
        { label: "Syringe Compatibility", value: "2, 5, 10, 20, 30, 50/60 mL" },
        { label: "Battery", value: "Rechargeable NiMH (8 Hours)" },
        { label: "Est. Price", value: "₹38,000 – ₹55,000" },
        { label: "MOQ", value: "2 Units" }
      ])
    },

    // ==================================================
    // 6. SURGICAL INSTRUMENTS
    // ==================================================
    {
      name: "Meditech Stainless Steel Artery Forceps (Halsted Mosquito 12.5cm)",
      category: "Surgical Instruments",
      subcategory: "Surgical Forceps",
      brand: "Meditech Surgical",
      modelInfo: "Model: Halsted Mosquito Straight",
      modelNumber: "SF-FORCEPS-01",
      shortDescription: "German-grade stainless steel straight mosquito artery forceps for delicate hemostasis.",
      fullDescription: "Meditech Halsted Mosquito Artery Forceps are manufactured from premium AISI 420 German stainless steel, offering fine serrated jaws and ratchet locking handle.",
      usageExplanation: "Used by surgeons to clamp small blood vessels and control bleeding during surgical procedures.",
      features: JSON.stringify(["AISI 420 High Carbon German Stainless Steel", "Precision Interlocking Serrated Jaws", "Ergonomic 3-Position Ratchet Handle", "Autoclavable & Corrosion Resistant"]),
      imageUrl: "/images/products/surgical-instruments/artery-forceps.png",
      gallery: JSON.stringify([
        "/images/products/surgical-instruments/artery-forceps.png"
      ]),
      minPrice: 280,
      maxPrice: 450,
      priceDisplay: "₹280 – ₹450",
      availability: "IN_STOCK",
      moq: "10 Units",
      leadTime: "1–2 Days",
      warranty: "5 Years Replacement Warranty against Rusting",
      supplierName: "Meditech Instrument Forge",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Length", value: "12.5 cm (5 Inch)" },
        { label: "Jaw Type", value: "Straight Serrated" },
        { label: "Material", value: "German Stainless Steel" },
        { label: "Est. Price", value: "₹280 – ₹450" },
        { label: "MOQ", value: "10 Units" }
      ])
    },
    {
      name: "Meditech Premium Cheatle Forceps 26cm with Jar",
      category: "Surgical Instruments",
      subcategory: "Surgical Forceps",
      brand: "Meditech Surgical",
      modelInfo: "Model: Cheatle 26cm",
      modelNumber: "CF-260",
      shortDescription: "Heavy-duty stainless steel Cheatle sterilizing forceps with stainless steel holding jar.",
      fullDescription: "Meditech Cheatle Forceps are designed for transferring sterilized instruments from autoclaves and boiler trays without contamination.",
      usageExplanation: "Maintains aseptic technique during sterile instrument handling in OT and CSSD departments.",
      features: JSON.stringify(["Heavy Gauge Stainless Steel", "Deeply Curved Jaws for Firm Grip", "Includes Stainless Steel Storage Jar", "Autoclavable up to 134°C"]),
      imageUrl: "/images/products/surgical-instruments/cheatle-forceps.png",
      gallery: JSON.stringify([
        "/images/products/surgical-instruments/cheatle-forceps.png"
      ]),
      minPrice: 650,
      maxPrice: 950,
      priceDisplay: "₹650 – ₹950",
      availability: "IN_STOCK",
      moq: "5 Units",
      leadTime: "1–2 Days",
      warranty: "3 Years Warranty",
      supplierName: "Meditech Instrument Forge",
      isVerified: true,
      certifications: JSON.stringify(["ISO 9001", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Length", value: "26 cm (10 Inch)" },
        { label: "Included", value: "Cheatle Forceps + SS Jar" },
        { label: "Material", value: "Stainless Steel 304" },
        { label: "Est. Price", value: "₹650 – ₹950" },
        { label: "MOQ", value: "5 Units" }
      ])
    },
    {
      name: "Meditech Surgical Scalpel Handle #3 with Blades",
      category: "Surgical Instruments",
      subcategory: "Scalpel",
      brand: "Meditech Surgical",
      modelInfo: "Model: Scalpel Handle #3",
      modelNumber: "SH-3",
      shortDescription: "Stainless steel scalpel handle No. 3 compatible with surgical blade sizes 10-15.",
      fullDescription: "Meditech Scalpel Handle #3 provides superior tactile control for precise anatomical tissue incisions. Comes with a box of 100 sterile carbon steel blades.",
      usageExplanation: "Holds surgical razor blades for making clean skin and tissue incisions.",
      features: JSON.stringify(["Solid Stainless Steel Construction with Engraved Scale", "Compatible with Blade Nos. 10, 11, 12, 15", "Includes 100 Sterile Carbon Steel Blades", "Fully Autoclavable Handle"]),
      imageUrl: "/images/products/surgical-instruments/surgical-scalpel.png",
      gallery: JSON.stringify([
        "/images/products/surgical-instruments/surgical-scalpel.png"
      ]),
      minPrice: 420,
      maxPrice: 750,
      priceDisplay: "₹420 – ₹750",
      availability: "IN_STOCK",
      moq: "5 Kits",
      leadTime: "1–2 Days",
      warranty: "2 Years Warranty on Handle",
      supplierName: "Meditech Instrument Forge",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Handle No.", value: "#3 Handle" },
        { label: "Blades Included", value: "Box of 100 Blades (No. 11)" },
        { label: "Est. Price", value: "₹420 – ₹750" },
        { label: "MOQ", value: "5 Kits" }
      ])
    },

    // ==================================================
    // 7. IMAGING EQUIPMENT
    // ==================================================
    {
      name: "Allengers HF 59R Mobile Surgical C-Arm System",
      category: "Imaging Equipment",
      subcategory: "C-Arm System",
      brand: "Allengers Medical Systems",
      modelInfo: "Model: HF 59R",
      modelNumber: "HF-59R",
      shortDescription: "High-frequency surgical C-arm fluoroscopy system with 9-inch image intensifier.",
      fullDescription: "Allengers HF 59R mobile C-arm delivers crisp real-time X-ray fluoroscopy images for orthopedics, neurosurgery, vascular, and urology procedures with low radiation exposure.",
      usageExplanation: "Provides live intraoperative X-ray fluoroscopy video feed to guide surgeons during procedures.",
      features: JSON.stringify(["9-Inch High-Contrast Image Intensifier", "3.5 KW High Frequency X-Ray Generator", "Memory Module with 100,000+ Image Storage", "Dual 19-inch Flat LED Monitors on Mobile Cart", "Dose Area Product (DAP) Meter"]),
      imageUrl: "/images/products/imaging/c-arm-system.svg",
      gallery: JSON.stringify([
        "/images/products/imaging/c-arm-system.svg"
      ]),
      minPrice: 1150000,
      maxPrice: 1850000,
      priceDisplay: "₹11,50,000 – ₹18,50,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "2–3 Weeks",
      warranty: "2 Years OEM Warranty",
      supplierName: "Allengers Authorized Sales India",
      isVerified: true,
      certifications: JSON.stringify(["AERB Approved", "ISO 13485", "BIS Certified"]),
      specifications: JSON.stringify([
        { label: "Generator Output", value: "3.5 kW High Frequency" },
        { label: "Image Intensifier", value: "9 Inch Triple Field" },
        { label: "Monitors", value: "Dual 19 Inch Medical Grade LCD" },
        { label: "Est. Price", value: "₹11,50,000 – ₹18,50,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },
    {
      name: "GE Optima XR240amx Digital Mobile X-Ray Machine",
      category: "Imaging Equipment",
      subcategory: "Portable X-Ray",
      brand: "GE Healthcare",
      modelInfo: "Model: Optima XR240amx",
      modelNumber: "XR240-DR",
      shortDescription: "Battery-powered wireless digital mobile radiography X-ray system for bedside imaging.",
      fullDescription: "GE Optima XR240amx features high-resolution FlashPad wireless digital detector, motorized drive wheels, and instant preview display for fast ICU bedside chest and trauma X-rays.",
      usageExplanation: "Brings digital X-ray capability directly to immobilised patients in ICU rooms, trauma bays, and isolation wards.",
      features: JSON.stringify(["FlashPad Wireless Digital Flat Panel Detector", "Motorized Drive Handle with Auto-Brake", "High Output 30kW High-Frequency Generator", "Instant 3-Second Image Preview"]),
      imageUrl: "/images/products/imaging/portable-xray.svg",
      gallery: JSON.stringify([
        "/images/products/imaging/portable-xray.svg"
      ]),
      minPrice: 3200000,
      maxPrice: 4800000,
      priceDisplay: "₹32,00,000 – ₹48,00,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "3–4 Weeks",
      warranty: "2 Years Warranty",
      supplierName: "GE Healthcare India",
      isVerified: true,
      certifications: JSON.stringify(["AERB Approved", "ISO 13485", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Detector", value: "Wireless Flat Panel (35x43cm)" },
        { label: "Power Output", value: "30 kW" },
        { label: "Battery Drive", value: "Motorized Variable Speed" },
        { label: "Est. Price", value: "₹32,00,000 – ₹48,00,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },

    // ==================================================
    // 8. LABORATORY EQUIPMENT
    // ==================================================
    {
      name: "Sysmex XN-550 5-Part Differential Automated Hematology Analyzer",
      category: "Laboratory Equipment",
      subcategory: "Hematology Analyzer",
      brand: "Sysmex Corporation",
      modelInfo: "Model: XN-550",
      modelNumber: "XN-550",
      shortDescription: "Compact 5-part differential blood cell counter with automated cap piercing and touchscreen.",
      fullDescription: "Sysmex XN-550 delivers comprehensive complete blood count (CBC) and 5-part leucocyte differential results using fluorescent flow cytometry technology.",
      usageExplanation: "Analyzes blood samples to measure hemoglobin, RBC, WBC count, and differential white blood cell populations.",
      features: JSON.stringify(["Fluorescent Flow Cytometry Technology", "Throughput up to 60 Samples / Hour", "Automated Cap Piercing Sampler Unit", "10.4-inch Color Touchscreen", "Low Sample Volume Requirement (25 µL)"]),
      imageUrl: "/images/products/laboratory/hematology-analyzer.svg",
      gallery: JSON.stringify([
        "/images/products/laboratory/hematology-analyzer.svg"
      ]),
      minPrice: 650000,
      maxPrice: 980000,
      priceDisplay: "₹6,50,000 – ₹9,80,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "1–2 Weeks",
      warranty: "1 Year Complete Warranty",
      supplierName: "Sysmex India Pvt Ltd",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified", "IVD Compliant"]),
      specifications: JSON.stringify([
        { label: "Parameters", value: "26 Reportable Parameters + 5-Part Diff" },
        { label: "Throughput", value: "60 Tests / Hour" },
        { label: "Sample Volume", value: "25 µL Whole Blood" },
        { label: "Est. Price", value: "₹6,50,000 – ₹9,80,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },
    {
      name: "Erba XL 200 Fully Automated Biochemistry Analyzer",
      category: "Laboratory Equipment",
      subcategory: "Biochemistry Analyzer",
      brand: "Erba Mannheim",
      modelInfo: "Model: XL 200",
      modelNumber: "XL-200",
      shortDescription: "Fully automated clinical chemistry analyzer with 200 tests/hour throughput and ISE unit option.",
      fullDescription: "Erba XL 200 is a versatile benchtop automated biochemistry analyzer featuring stat sampling, clot detection, laundry station, and holographic grating spectrophotometer.",
      usageExplanation: "Measures liver enzymes, kidney parameters, lipid profiles, and blood chemistry biomarkers.",
      features: JSON.stringify(["200 Photometric Tests per Hour", "Refrigerated Reagent Carousel (30 Positions)", "Static Photometer with 8 Wavelengths", "Low Reaction Volume (180 µL)", "LIMS / HIS Bi-Directional Connectivity"]),
      imageUrl: "/images/products/laboratory/biochemistry-analyzer.svg",
      gallery: JSON.stringify([
        "/images/products/laboratory/biochemistry-analyzer.svg"
      ]),
      minPrice: 420000,
      maxPrice: 650000,
      priceDisplay: "₹4,20,000 – ₹6,50,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "1–2 Weeks",
      warranty: "1 Year OEM Warranty",
      supplierName: "Erba Transasia Diagnostics",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Throughput", value: "200 Tests / Hour" },
        { label: "Reagent Positions", value: "30 Refrigerated Positions" },
        { label: "Reaction Volume", value: "180 - 400 µL" },
        { label: "Est. Price", value: "₹4,20,000 – ₹6,50,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },

    // ==================================================
    // 9. EMERGENCY & CRITICAL CARE
    // ==================================================
    {
      name: "Meditech Heavy-Duty Hospital Suction Machine",
      category: "Emergency & Critical Care",
      subcategory: "Suction Machine",
      brand: "Meditech Medical",
      modelInfo: "Model: MS-SUCTION-40L",
      modelNumber: "MS-40L",
      shortDescription: "High-vacuum high-flow mobile electric suction apparatus with twin 2.5L polycarbonate jars.",
      fullDescription: "Meditech MS-40L Suction Machine features oil-free maintenance-free piston pump delivering 40 Liters/min suction rate with overflow protection valve and foot switch control.",
      usageExplanation: "Clears airway secretions, mucus, blood, and fluids during resuscitation, OT procedures, and bedside suction.",
      features: JSON.stringify(["Oil-Free Maintenance Free Piston Pump", "Twin 2.5 Liter Shatterproof Polycarbonate Jars", "Automatic Overflow Cut-Off Safety Valve", "Foot Pedal Switch for Hands-Free Operation", "Base Castors for Easy Ward Transport"]),
      imageUrl: "/images/products/emergency-critical-care/suction-machine.png",
      gallery: JSON.stringify([
        "/images/products/emergency-critical-care/suction-machine.png"
      ]),
      minPrice: 14500,
      maxPrice: 22000,
      priceDisplay: "₹14,500 – ₹22,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "2–3 Days",
      warranty: "1 Year Warranty",
      supplierName: "Meditech Direct Medical",
      isVerified: true,
      certifications: JSON.stringify(["ISO 9001", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Max Vacuum", value: "700 mmHg (-0.09 MPa)" },
        { label: "Pumping Rate", value: "40 Liters / Minute" },
        { label: "Jar Capacity", value: "2 x 2500 mL" },
        { label: "Est. Price", value: "₹14,500 – ₹22,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },
    {
      name: "Ambu Mark IV Adult Silicone Manual Resuscitator (AMBU Bag)",
      category: "Emergency & Critical Care",
      subcategory: "Resuscitator Bag",
      brand: "Ambu",
      modelInfo: "Model: Mark IV Adult",
      modelNumber: "Mark-IV",
      shortDescription: "100% latex-free autoclavable silicone manual resuscitation bag with oxygen reservoir.",
      fullDescription: "Ambu Mark IV features double-wall concept giving tactile feedback of airway resistance while safeguarding against excessive lung inflation.",
      usageExplanation: "Provides manual positive pressure ventilation to non-breathing emergency patients.",
      features: JSON.stringify(["Autoclavable up to 134°C (Bag and Mask)", "100% Latex-Free High-Grade Silicone", "Unique Double Wall Concept for Pressure Safety", "Includes Face Mask & Oxygen Reservoir Bag"]),
      imageUrl: "/images/products/emergency-critical-care/resuscitator-bag.svg",
      gallery: JSON.stringify([
        "/images/products/emergency-critical-care/resuscitator-bag.svg"
      ]),
      minPrice: 4200,
      maxPrice: 6800,
      priceDisplay: "₹4,200 – ₹6,800",
      availability: "IN_STOCK",
      moq: "2 Kits",
      leadTime: "1–2 Days",
      warranty: "1 Year Warranty",
      supplierName: "Ambu India Authorized Distributor",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Stroke Volume", value: "1300 mL (Adult)" },
        { label: "Reservoir Volume", value: "1500 mL" },
        { label: "Autoclavable", value: "Yes (134°C)" },
        { label: "Est. Price", value: "₹4,200 – ₹6,800" },
        { label: "MOQ", value: "2 Kits" }
      ])
    },

    // ==================================================
    // 10. OTHER HOSPITAL EQUIPMENT
    // ==================================================
    {
      name: "Meditech Stainless Steel 3-Bay Surgical Scrub Sink Station",
      category: "Other Hospital Equipment",
      subcategory: "Scrub Station",
      brand: "Meditech Furniture",
      modelInfo: "Model: SS-SCRUB-3",
      modelNumber: "SS-3BAY",
      shortDescription: "Sensor-operated hands-free surgical scrub sink in heavy 304-grade stainless steel.",
      fullDescription: "Meditech SS-3BAY Scrub Station provides hands-free infrared sensor water taps, thermostatic mixing valve, automated soap dispensers, and thermostatic digital water heater interface for OT surgical teams.",
      usageExplanation: "Allows surgeons and nurses to perform aseptic pre-operative hand scrubbing without touching handles.",
      features: JSON.stringify(["Heavy Duty 304 Grade Stainless Steel Construction", "Hands-Free Infrared Sensor Water & Soap Taps", "Thermostatic Mixing Valve for Temperature Control", "Deep Slanted Basin Design to Prevent Water Splashing"]),
      imageUrl: "/images/products/other/scrub-station.svg",
      gallery: JSON.stringify([
        "/images/products/other/scrub-station.svg"
      ]),
      minPrice: 65000,
      maxPrice: 98000,
      priceDisplay: "₹65,000 – ₹98,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "1 Week",
      warranty: "2 Years Structural Warranty",
      supplierName: "Meditech OT Fabricators",
      isVerified: true,
      certifications: JSON.stringify(["ISO 9001", "CE Certified"]),
      specifications: JSON.stringify([
        { label: "Bays", value: "3 Bay Station" },
        { label: "Material", value: "SS 304 (1.5mm Thickness)" },
        { label: "Operation", value: "Infrared Sensor / Knee Touch Switch" },
        { label: "Est. Price", value: "₹65,000 – ₹98,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    },
    {
      name: "Meditech Autonomous UV-C Hospital Disinfection Robot",
      category: "Other Hospital Equipment",
      subcategory: "Disinfection Robot",
      brand: "Meditech Robotics",
      modelInfo: "Model: UV-ROBOT-V2",
      modelNumber: "UV-V2",
      shortDescription: "Autonomous LIDAR-guided UV-C light sterilization robot for hospital OT and ICU ward decontamination.",
      fullDescription: "Meditech UV-ROBOT-V2 navigates hospital rooms autonomously using 2D LIDAR and ultrasonic sensors, delivering 360-degree high-intensity 254nm UV-C light to eradicate 99.99% of hospital-acquired pathogens.",
      usageExplanation: "Sterilizes operating rooms, ICUs, and isolation wards rapidly without human exposure to UV radiation.",
      features: JSON.stringify(["360-Degree High Output 254nm UV-C Light Array", "Autonomous LIDAR & Ultrasonic Room Mapping", "Motion Sensor Auto-Shutoff for Safety", "Decontaminates a 50 sq.m Room in 15 Minutes", "Cloud Dashboard Audit Reports"]),
      imageUrl: "/images/products/other/uv-disinfection-robot.svg",
      gallery: JSON.stringify([
        "/images/products/other/uv-disinfection-robot.svg"
      ]),
      minPrice: 750000,
      maxPrice: 1250000,
      priceDisplay: "₹7,50,000 – ₹12,50,000",
      availability: "IN_STOCK",
      moq: "1 Unit",
      leadTime: "2 Weeks",
      warranty: "2 Years Robotics Warranty",
      supplierName: "Meditech Robotics Division",
      isVerified: true,
      certifications: JSON.stringify(["ISO 13485", "CE Certified", "RoHS"]),
      specifications: JSON.stringify([
        { label: "UV Wavelength", value: "254 nm UV-C" },
        { label: "Navigation", value: "SLAM LIDAR + Ultrasonic Sensors" },
        { label: "Sterilization Efficacy", value: "99.99% Pathogen Elimination" },
        { label: "Est. Price", value: "₹7,50,000 – ₹12,50,000" },
        { label: "MOQ", value: "1 Unit" }
      ])
    }
  ]

  let createdCount = 0;
  let updatedCount = 0;

  for (const productData of products) {
    const existing = await prisma.product.findFirst({
      where: { name: productData.name }
    });

    if (!existing) {
      await prisma.product.create({
        data: productData
      });
      createdCount++;
    } else {
      await prisma.product.update({
        where: { id: existing.id },
        data: productData
      });
      updatedCount++;
    }
  }

  console.log(`[Seed] Successfully processed ${products.length} products (${createdCount} created, ${updatedCount} updated).`);
}

main()
  .catch((e) => {
    console.error('[Seed Error]', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
