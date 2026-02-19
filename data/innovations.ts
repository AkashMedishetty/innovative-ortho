import { Innovation } from "@/types";

export const innovations: Innovation[] = [
  {
    id: "inno-001",
    name: "Adaptive Bone Fixation Plate",
    description:
      "A next-generation fixation plate that adapts to bone curvature using shape-memory alloy segments, reducing surgical adjustment time and improving fracture alignment outcomes.",
    innovator: "Dr. Elena Vasquez",
    department: "Trauma & Reconstruction",
    category: "Instruments",
    specifications: {
      Material: "Titanium Alloy Ti-6Al-4V",
      "Sizes Available": "Small, Medium, Large",
      "Screw Compatibility": "3.5mm, 4.5mm cortical",
    },
    images: ["/placeholder-1a.jpg", "/placeholder-1b.jpg", "/placeholder-1c.jpg"],
  },
  {
    id: "inno-002",
    name: "Minimally Invasive ACL Repair Technique",
    description:
      "A novel arthroscopic approach for anterior cruciate ligament reconstruction that preserves native tissue remnants, promoting faster biological healing and proprioceptive recovery.",
    innovator: "Dr. Marcus Chen",
    department: "Sports Medicine",
    category: "Techniques",
    specifications: {
      "Incision Size": "< 2cm",
      "Recovery Timeline": "4-6 months",
      "Graft Type": "Autograft hamstring tendon",
    },
    images: ["/placeholder-2a.jpg", "/placeholder-2b.jpg", "/placeholder-2c.jpg"],
  },
  {
    id: "inno-003",
    name: "Bioactive Ceramic Spinal Cage",
    description:
      "An interbody fusion cage made from bioactive ceramic composite that promotes osseointegration without the need for supplemental bone grafting, streamlining spinal fusion procedures.",
    innovator: "Dr. Aisha Patel",
    department: "Spine Surgery",
    category: "Implants",
    specifications: {
      Material: "Hydroxyapatite-reinforced PEEK",
      "Cage Heights": "8mm, 10mm, 12mm, 14mm",
      "Porosity": "65% interconnected",
    },
    images: ["/placeholder-3a.jpg", "/placeholder-3b.jpg"],
  },
  {
    id: "inno-004",
    name: "AI-Assisted Fracture Classification System",
    description:
      "A deep-learning model trained on over 200,000 radiographs that classifies fracture patterns in real time, assisting surgeons with treatment planning and reducing diagnostic variability.",
    innovator: "Dr. James Okafor",
    department: "Trauma & Reconstruction",
    category: "Research",
    specifications: {
      "Model Accuracy": "96.3% on AO/OTA classification",
      "Processing Time": "< 2 seconds per image",
      "Supported Regions": "Distal radius, proximal femur, ankle",
    },
    images: ["/placeholder-4a.jpg", "/placeholder-4b.jpg", "/placeholder-4c.jpg"],
  },
  {
    id: "inno-005",
    name: "Patient-Specific Knee Guide",
    description:
      "3D-printed surgical cutting guides derived from preoperative CT scans, enabling precise bone resection angles tailored to each patient's unique anatomy during total knee arthroplasty.",
    innovator: "Dr. Elena Vasquez",
    department: "Joint Replacement",
    category: "Instruments",
    specifications: {
      "Printing Material": "Medical-grade nylon PA12",
      "Lead Time": "5-7 business days",
      "Angular Accuracy": "± 1.2°",
    },
    images: ["/placeholder-5a.jpg", "/placeholder-5b.jpg", "/placeholder-5c.jpg"],
  },
  {
    id: "inno-006",
    name: "Platelet-Rich Fibrin Augmentation Protocol",
    description:
      "A standardized protocol for preparing and applying autologous platelet-rich fibrin membranes during rotator cuff repair, enhancing tendon-to-bone healing at the repair site.",
    innovator: "Dr. Marcus Chen",
    department: "Sports Medicine",
    category: "Techniques",
    specifications: {
      "Centrifuge Speed": "2700 RPM for 12 minutes",
      "Membrane Yield": "2-4 membranes per draw",
      "Growth Factors": "PDGF, TGF-β, VEGF",
    },
    images: ["/placeholder-6a.jpg", "/placeholder-6b.jpg"],
  },
  {
    id: "inno-007",
    name: "Smart Compression Hip Screw",
    description:
      "A dynamic hip screw with embedded strain sensors that wirelessly transmit load data, allowing clinicians to monitor fracture healing progression without additional imaging.",
    innovator: "Dr. Aisha Patel",
    department: "Trauma & Reconstruction",
    category: "Implants",
    specifications: {
      "Sensor Type": "Piezoelectric strain gauge",
      "Battery Life": "18 months",
      "Data Transmission": "Bluetooth Low Energy",
    },
    images: ["/placeholder-7a.jpg", "/placeholder-7b.jpg", "/placeholder-7c.jpg"],
  },
  {
    id: "inno-008",
    name: "Cartilage Regeneration Scaffold",
    description:
      "A biodegradable hydrogel scaffold seeded with mesenchymal stem cells for focal cartilage defect repair in the knee, offering a biological alternative to microfracture surgery.",
    innovator: "Dr. James Okafor",
    department: "Research",
    category: "Research",
    specifications: {
      "Scaffold Material": "Hyaluronic acid / collagen hydrogel",
      "Degradation Time": "12-18 months",
      "Cell Source": "Autologous bone marrow aspirate",
    },
    images: ["/placeholder-8a.jpg", "/placeholder-8b.jpg"],
  },
  {
    id: "inno-009",
    name: "Robotic-Assisted Spine Pedicle Screw Placement",
    description:
      "A workflow integrating intraoperative CT navigation with a robotic arm for pedicle screw insertion, achieving sub-millimeter accuracy and reducing radiation exposure for the surgical team.",
    innovator: "Dr. Aisha Patel",
    department: "Spine Surgery",
    category: "Techniques",
    specifications: {
      "Placement Accuracy": "98.7% Gertzbein-Robbins Grade A",
      "Radiation Reduction": "60% vs. fluoroscopy-guided",
      "Compatible Systems": "Mazor X, ROSA Spine",
    },
    images: ["/placeholder-9a.jpg", "/placeholder-9b.jpg", "/placeholder-9c.jpg"],
  },
  {
    id: "inno-010",
    name: "Cementless Porous Tantalum Acetabular Cup",
    description:
      "A highly porous tantalum acetabular component designed for revision hip arthroplasty in patients with significant bone loss, providing exceptional initial stability and long-term biological fixation.",
    innovator: "Dr. Elena Vasquez",
    department: "Joint Replacement",
    category: "Implants",
    specifications: {
      Material: "Trabecular Metal (Tantalum)",
      Porosity: "80% open-cell structure",
      "Friction Coefficient": "0.98 against cancellous bone",
    },
    images: ["/placeholder-10a.jpg", "/placeholder-10b.jpg", "/placeholder-10c.jpg"],
  },
];
