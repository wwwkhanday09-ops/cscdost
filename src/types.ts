export type ServiceCategory = 
  | 'All Categories'
  | 'CSC Government Services'
  | 'Digital & Cyber Services'
  | 'Education & Admissions'
  | 'Business Registrations';

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  description: string;
  govtFee: number;
  portalFee: number;
  turnaround: string;
  iconName: string;
  popular?: boolean;
  requiredDocs?: string[];
}

export type BulletinCategory = 
  | 'Latest Jobs'
  | 'Admit Cards'
  | 'Results'
  | 'Answer Keys'
  | 'Syllabus'
  | 'Admissions';

export interface BulletinItem {
  id: string;
  title: string;
  organization: string;
  category: BulletinCategory;
  postDate: string;
  lastDate: string;
  isNew: boolean;
  totalPosts?: string;
  ageLimit?: string;
  feeInfo: string;
  qualification: string;
  serviceIdToLink?: string;
}

export interface ApplicationToken {
  tokenId: string;
  applicantName: string;
  whatsappMobile: string;
  email: string;
  dob: string;
  serviceId: string;
  serviceName: string;
  category: 'General/OBC' | 'SC/ST/EWS/PwD';
  govtFee: number;
  portalFee: number;
  gstFee: number;
  totalFee: number;
  submittedAt: string;
  status: 'Received' | 'Node Verified' | 'Processing at Department' | 'Approved & Dispatched' | 'Action Required';
  estimatedCompletion: string;
  vleNote?: string;
}

export type FontScale = 'normal' | 'large' | 'xlarge';
