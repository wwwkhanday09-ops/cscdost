import { ServiceItem, BulletinItem, ApplicationToken } from '../types';

export const ALL_SERVICES: ServiceItem[] = [
  // CSC Government Services
  {
    id: 'pan-new',
    title: 'New PAN Card Application (Form 49A)',
    category: 'CSC Government Services',
    description: 'Instant NSDL/UTIITSL Permanent Account Number generation with physical card dispatch.',
    govtFee: 107,
    portalFee: 50,
    turnaround: '2-3 Working Days',
    iconName: 'CreditCard',
    popular: true,
    requiredDocs: ['Aadhaar Card', 'Passport Size Photo', 'Signature Specimen']
  },
  {
    id: 'pan-corr',
    title: 'PAN Card Correction / Name / DOB Update',
    category: 'CSC Government Services',
    description: 'Update mismatched details on existing PAN records with demographic verification.',
    govtFee: 107,
    portalFee: 60,
    turnaround: '3-5 Working Days',
    iconName: 'Edit3',
    requiredDocs: ['Existing PAN Copy', 'Aadhaar Card', 'Proof of Change']
  },
  {
    id: 'aadhaar-upd',
    title: 'Aadhaar Address & Mobile Link Request',
    category: 'CSC Government Services',
    description: 'Biometric & Demographic update appointment and document update assistance.',
    govtFee: 50,
    portalFee: 30,
    turnaround: '24 Hours Slot',
    iconName: 'Fingerprint',
    popular: true,
    requiredDocs: ['Aadhaar Number', 'Proof of Address (Electricity Bill/Ration Card)', 'Active Mobile']
  },
  {
    id: 'ayushman-gold',
    title: 'Ayushman Bharat PM-JAY Golden Card',
    category: 'CSC Government Services',
    description: 'Health Insurance cover up to ₹5 Lakh/family. Instant e-KYC and e-Card download.',
    govtFee: 0,
    portalFee: 30,
    turnaround: 'Same Day',
    iconName: 'ShieldCheck',
    popular: true,
    requiredDocs: ['Ration Card / PM Letter', 'Aadhaar Card', 'Mobile Number']
  },
  {
    id: 'voter-id',
    title: 'New Voter ID Card / Epic Download (Form 6)',
    category: 'CSC Government Services',
    description: 'Fresh voter enrollment, address correction, and color PVC Voter Card request.',
    govtFee: 0,
    portalFee: 40,
    turnaround: '5-7 Days',
    iconName: 'Vote',
    requiredDocs: ['Age Proof', 'Address Proof', 'Passport Photo']
  },
  {
    id: 'pm-kisan',
    title: 'PM Kisan Samman Nidhi e-KYC & Land Seeding',
    category: 'CSC Government Services',
    description: 'Biometric e-KYC verification and land record mapping for quarterly ₹2000 installment.',
    govtFee: 15,
    portalFee: 25,
    turnaround: 'Instant Verification',
    iconName: 'Wheat',
    popular: true,
    requiredDocs: ['Aadhaar Card', 'Land Khata/Khasra Passbook', 'Bank Account Details']
  },
  {
    id: 'eshram-card',
    title: 'e-Shram Card Registration & UWIN Renewal',
    category: 'CSC Government Services',
    description: 'Unorganized workers welfare scheme registration with ₹2 Lakh accidental insurance.',
    govtFee: 0,
    portalFee: 30,
    turnaround: 'Instant Download',
    iconName: 'HardHat',
    requiredDocs: ['Aadhaar Linked Mobile', 'Bank Passbook', 'Occupation Details']
  },
  {
    id: 'domicile-cert',
    title: 'Domicile / Permanent Resident Certificate (PRC)',
    category: 'CSC Government Services',
    description: 'Official Tehsildar verified residence certificate for government admissions & jobs.',
    govtFee: 40,
    portalFee: 60,
    turnaround: '3-7 Working Days',
    iconName: 'FileCheck',
    popular: true,
    requiredDocs: ['Aadhaar Card', 'Ration Card / Voter ID', 'Land Record / School Certificate']
  },
  {
    id: 'caste-cert',
    title: 'Category / Caste / EWS Certificate',
    category: 'CSC Government Services',
    description: 'OBC/SC/ST/EWS official revenue department income & caste certificate generation.',
    govtFee: 40,
    portalFee: 60,
    turnaround: '5-7 Days',
    iconName: 'Award',
    requiredDocs: ['Income Proof', 'Ancestral Certificate Copy', 'Aadhaar']
  },
  {
    id: 'passport-desk',
    title: 'Fresh Indian Passport Application & Slot',
    category: 'CSC Government Services',
    description: 'Passport Seva Kendra appointment booking, annexure filling, and fee submission.',
    govtFee: 1500,
    portalFee: 200,
    turnaround: 'Appointment Booking in 24 hrs',
    iconName: 'Globe',
    requiredDocs: ['Aadhaar Card', '10th Marksheet', 'Bank Passbook with Photo']
  },
  {
    id: 'dl-service',
    title: 'Driving Licence (Learner / Permanent) Booking',
    category: 'CSC Government Services',
    description: 'RTO Learner test application, slot booking, and DL renewal processing.',
    govtFee: 350,
    portalFee: 100,
    turnaround: 'Slot Confirmation in 12 hrs',
    iconName: 'Car',
    requiredDocs: ['Age Proof', 'Address Proof', 'Physical Fitness Form']
  },

  // Digital & Cyber Services
  {
    id: 'photo-doc',
    title: 'Digital Passport Photo & Document Formatting',
    category: 'Digital & Cyber Services',
    description: 'Govt exam spec compliant photo/signature sizing, background cleanup & 300 DPI conversion.',
    govtFee: 0,
    portalFee: 30,
    turnaround: '15 Minutes',
    iconName: 'Camera',
    requiredDocs: ['Original Raw Image / Signature']
  },
  {
    id: 'resume-type',
    title: 'Professional Bio-Data & Typing Service',
    category: 'Digital & Cyber Services',
    description: 'Bilingual (English/Hindi) document typing, resume drafting, and PDF formatting.',
    govtFee: 0,
    portalFee: 50,
    turnaround: '1-2 Hours',
    iconName: 'FileText',
    requiredDocs: ['Rough Draft / Experience Details']
  },
  {
    id: 'pvc-card',
    title: 'High Quality PVC Card Printing',
    category: 'Digital & Cyber Services',
    description: 'Smart plastic PVC card printing for Aadhaar, Voter, Ayushman, PAN, e-Shram.',
    govtFee: 0,
    portalFee: 70,
    turnaround: 'Same Day Dispatch',
    iconName: 'Layers',
    popular: true,
    requiredDocs: ['Official PDF Card File']
  },

  // Education & Admissions
  {
    id: 'scholarship-jk',
    title: 'Post-Matric & National Scholarship Portal (NSP)',
    category: 'Education & Admissions',
    description: 'Fresh application & renewal filing for Minority, SC/ST, and Merit scholarships.',
    govtFee: 0,
    portalFee: 70,
    turnaround: '24 Hours Submission',
    iconName: 'GraduationCap',
    popular: true,
    requiredDocs: ['Income Certificate', 'Marksheet', 'Fee Receipt', 'Bank Passbook']
  },
  {
    id: 'admit-down',
    title: 'Exam Admit Card & Roll No. Hall Ticket Print',
    category: 'Education & Admissions',
    description: 'Fast track download and color printing of hall tickets for all national/state exams.',
    govtFee: 0,
    portalFee: 20,
    turnaround: 'Instant',
    iconName: 'DownloadCloud',
    requiredDocs: ['Registration / Application Number', 'DOB']
  },

  // Business Registrations
  {
    id: 'udyam-reg',
    title: 'UDYAM MSME Business Registration',
    category: 'Business Registrations',
    description: 'Free Micro, Small & Medium Enterprise registration for bank loans and subsidies.',
    govtFee: 0,
    portalFee: 150,
    turnaround: 'Same Day Certificate',
    iconName: 'Building2',
    popular: true,
    requiredDocs: ['Aadhaar', 'PAN Card', 'GST (if available)', 'Bank Account']
  },
  {
    id: 'gst-fresh',
    title: 'New GSTIN Registration & DSC Setup',
    category: 'Business Registrations',
    description: 'Goods & Service Tax registration for traders, contractors, and e-commerce sellers.',
    govtFee: 0,
    portalFee: 499,
    turnaround: '3-5 Days Approval',
    iconName: 'Briefcase',
    requiredDocs: ['PAN & Aadhaar', 'Business Address Proof', 'Rent Agreement / Electricity Bill']
  },
  {
    id: 'fssai-lic',
    title: 'FSSAI Food Safety Licence / Registration',
    category: 'Business Registrations',
    description: 'Basic food business registration for restaurants, bakeries, grocery stores, and vendors.',
    govtFee: 100,
    portalFee: 150,
    turnaround: '2-4 Days',
    iconName: 'Utensils',
    requiredDocs: ['Applicant Photo', 'ID Proof', 'Business Name Details']
  }
];

export const SARKARI_BULLETINS: BulletinItem[] = [
  // Latest Jobs
  {
    id: 'ssc-cgl-2026',
    title: 'SSC CGL 2026 Notification - Combined Graduate Level Exam (17,500+ Vacancies)',
    organization: 'Staff Selection Commission (SSC)',
    category: 'Latest Jobs',
    postDate: '2026-07-28',
    lastDate: '2026-08-25',
    isNew: true,
    totalPosts: '17,500 Posts',
    ageLimit: '18-30 Years',
    feeInfo: 'Gen/OBC: ₹100 | SC/ST/Female: ₹0',
    qualification: 'Any Bachelor Degree (Graduation)',
    serviceIdToLink: 'ssc-cgl-apply'
  },
  {
    id: 'rrb-ntpc-2026',
    title: 'Railway RRB NTPC Non-Technical Popular Categories (11,558 Posts)',
    organization: 'Railway Recruitment Boards (RRB)',
    category: 'Latest Jobs',
    postDate: '2026-07-25',
    lastDate: '2026-08-30',
    isNew: true,
    totalPosts: '11,558 Posts',
    ageLimit: '18-33 Years',
    feeInfo: 'Gen/OBC: ₹500 | SC/ST/PwD: ₹250',
    qualification: '12th Pass / Graduate',
    serviceIdToLink: 'rrb-ntpc-apply'
  },
  {
    id: 'ibps-po-2026',
    title: 'IBPS Probationary Officers PO / MT XIV Recruitment 2026 (4,455 Posts)',
    organization: 'Institute of Banking Personnel Selection',
    category: 'Latest Jobs',
    postDate: '2026-07-20',
    lastDate: '2026-08-18',
    isNew: false,
    totalPosts: '4,455 Posts',
    ageLimit: '20-30 Years',
    feeInfo: 'Gen/OBC/EWS: ₹850 | SC/ST/PH: ₹175',
    qualification: 'Degree in Any Stream'
  },
  {
    id: 'jkssb-constable',
    title: 'JKSSB Police Constable & Sub-Inspector Bharti 2026 (4,000+ Vacancies)',
    organization: 'J&K Services Selection Board',
    category: 'Latest Jobs',
    postDate: '2026-07-22',
    lastDate: '2026-08-28',
    isNew: true,
    totalPosts: '4,022 Posts',
    ageLimit: '18-28 Years',
    feeInfo: 'Gen: ₹500 | Reserved: ₹400',
    qualification: '10th / 12th / Graduate'
  },

  // Admit Cards
  {
    id: 'upsc-pre-admit',
    title: 'UPSC Civil Services Prelims 2026 Admit Card Released - Download Hall Ticket',
    organization: 'Union Public Service Commission',
    category: 'Admit Cards',
    postDate: '2026-07-30',
    lastDate: '2026-08-12',
    isNew: true,
    feeInfo: 'Free Download at CSC Portal',
    qualification: 'Registered Candidates'
  },
  {
    id: 'ssc-chsl-tier2',
    title: 'SSC CHSL 10+2 Tier II Examination Admit Card & City Intimation',
    organization: 'Staff Selection Commission',
    category: 'Admit Cards',
    postDate: '2026-07-29',
    lastDate: '2026-08-10',
    isNew: true,
    feeInfo: 'CSC Convenience Charge ₹20',
    qualification: 'Tier I Qualified'
  },
  {
    id: 'neet-pg-admit',
    title: 'NBE NEET PG 2026 Examination Hall Ticket Out',
    organization: 'National Board of Examinations',
    category: 'Admit Cards',
    postDate: '2026-07-24',
    lastDate: '2026-08-08',
    isNew: false,
    feeInfo: 'Instant Print Available',
    qualification: 'MBBS Graduates'
  },

  // Results
  {
    id: 'cbse-10th-12th-reval',
    title: 'CBSE Class 10th & 12th Revaluation / Compartment Result 2026 Announced',
    organization: 'Central Board of Secondary Education',
    category: 'Results',
    postDate: '2026-07-31',
    lastDate: 'N/A',
    isNew: true,
    feeInfo: 'Free Result Check',
    qualification: 'CBSE Students'
  },
  {
    id: 'neet-ug-final-res',
    title: 'NTA NEET UG 2026 Revised Final Rank Card & Cutoff Released',
    organization: 'National Testing Agency (NTA)',
    category: 'Results',
    postDate: '2026-07-26',
    lastDate: 'N/A',
    isNew: true,
    feeInfo: 'Rank Card Printout ₹20',
    qualification: 'Aspirants'
  },

  // Answer Keys
  {
    id: 'ctet-ans-key',
    title: 'CBSE CTET July 2026 Official Provisional Answer Key & OMR Sheet Objections',
    organization: 'Central Board of Secondary Education',
    category: 'Answer Keys',
    postDate: '2026-07-27',
    lastDate: '2026-08-05',
    isNew: true,
    feeInfo: 'Objection Fee ₹1000/Question',
    qualification: 'CTET Applicants'
  },

  // Syllabus
  {
    id: 'ssc-cgl-syll',
    title: 'SSC CGL Tier I & Tier II Updated Pattern & Detailed Subject-wise Syllabus PDF',
    organization: 'Staff Selection Commission',
    category: 'Syllabus',
    postDate: '2026-07-15',
    lastDate: 'N/A',
    isNew: false,
    feeInfo: 'Free PDF Download',
    qualification: 'Open for All'
  },

  // Admissions
  {
    id: 'du-ug-csas-2026',
    title: 'Delhi University DU UG CSAS Phase II Seat Allocation & Registration 2026',
    organization: 'University of Delhi',
    category: 'Admissions',
    postDate: '2026-07-28',
    lastDate: '2026-08-15',
    isNew: true,
    feeInfo: 'Reg Fee: ₹250',
    qualification: 'CUET UG Appeared'
  },
  {
    id: 'skuast-jk-adm',
    title: 'SKUAST Kashmir B.Sc Agriculture / Horticulture Counselling 2026',
    organization: 'SKUAST Kashmir',
    category: 'Admissions',
    postDate: '2026-07-23',
    lastDate: '2026-08-10',
    isNew: true,
    feeInfo: 'Counselling Fee: ₹1000',
    qualification: '10+2 PCB Qualified'
  }
];

export const INITIAL_SAMPLE_TOKENS: Record<string, ApplicationToken> = {
  'CSC-9842-SRK': {
    tokenId: 'CSC-9842-SRK',
    applicantName: 'Wasim Ahmad',
    whatsappMobile: '+91 70068 33767',
    email: 'khanday09@gmail.com',
    dob: '1998-05-14',
    serviceId: 'pan-new',
    serviceName: 'New PAN Card Application (Form 49A)',
    category: 'General/OBC',
    govtFee: 107,
    portalFee: 50,
    gstFee: 9,
    totalFee: 166,
    submittedAt: '2026-07-31 10:15 AM',
    status: 'Approved & Dispatched',
    estimatedCompletion: 'Completed (e-PAN Sent via Email)',
    vleNote: 'Dispatched physical card via Speed Post (Tracking ID: ED982145890IN).'
  },
  'CSC-1002-PAN': {
    tokenId: 'CSC-1002-PAN',
    applicantName: 'Rohan Sharma',
    whatsappMobile: '+91 98765 43210',
    email: 'rohan.sharma@example.com',
    dob: '2001-11-20',
    serviceId: 'ssc-cgl-2026',
    serviceName: 'SSC CGL 2026 Application Filing',
    category: 'General/OBC',
    govtFee: 100,
    portalFee: 50,
    gstFee: 9,
    totalFee: 159,
    submittedAt: '2026-08-01 09:30 AM',
    status: 'Processing at Department',
    estimatedCompletion: 'Estimated Approval: 2026-08-02',
    vleNote: 'SSC Server e-challan payment verified successfully. Final PDF generated.'
  },
  'CSC-3341-AYU': {
    tokenId: 'CSC-3341-AYU',
    applicantName: 'Fatima Begum',
    whatsappMobile: '+91 70061 22334',
    email: 'fatima.b@example.com',
    dob: '1985-03-12',
    serviceId: 'ayushman-gold',
    serviceName: 'Ayushman Bharat PM-JAY Golden Card',
    category: 'SC/ST/EWS/PwD',
    govtFee: 0,
    portalFee: 30,
    gstFee: 5,
    totalFee: 35,
    submittedAt: '2026-08-01 11:00 AM',
    status: 'Node Verified',
    estimatedCompletion: 'Estimated e-Card Download: Today 05:00 PM',
    vleNote: 'Biometric fingerprint matching completed at CSC Node 212515670018.'
  }
};
