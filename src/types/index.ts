export type LeadStage =
  | 'new'
  | 'contacted'
  | 'quote_sent'
  | 'negotiating'
  | 'won'
  | 'lost';

export type LeadType = 'commercial' | 'residential';

export type JobStatus =
  | 'scheduled'
  | 'en_route'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export type ServiceType =
  | 'full_cleanout'
  | 'furniture_removal'
  | 'appliance_removal'
  | 'construction_debris'
  | 'office_cleanout'
  | 'estate_cleanout'
  | 'hoarding_cleanout'
  | 'retail_cleanout'
  | 'warehouse_cleanout'
  | 'recurring_dumpster';

export interface Lead {
  id: string;
  company: string;
  contactName: string;
  contactTitle?: string;
  email: string;
  phone: string;
  type: LeadType;
  stage: LeadStage;
  value: number;
  serviceType: ServiceType;
  location: string;
  notes: string;
  createdAt: string;
  lastContact: string;
  nextFollowUp?: string;
  source: 'website' | 'referral' | 'google' | 'yelp' | 'cold_outreach' | 'repeat';
  tags: string[];
  jobCount?: number;
}

export interface Job {
  id: string;
  jobNumber: string;
  customerId: string;
  customerName: string;
  customerType: LeadType;
  address: string;
  city: string;
  serviceType: ServiceType;
  status: JobStatus;
  priority: Priority;
  scheduledDate: string;
  scheduledTime: string;
  estimatedDuration: number; // hours
  crewIds: string[];
  vehicleId?: string;
  estimatedValue: number;
  finalValue?: number;
  notes: string;
  items: string[];
  beforePhotos?: string[];
  afterPhotos?: string[];
  completedAt?: string;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  type: LeadType;
  contactName?: string;
  contactTitle?: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  totalJobs: number;
  totalRevenue: number;
  lastJobDate?: string;
  nextJobDate?: string;
  preferredService?: ServiceType;
  accountManager?: string;
  tags: string[];
  notes: string;
  createdAt: string;
  isRecurring: boolean;
  recurringFrequency?: 'weekly' | 'biweekly' | 'monthly' | 'quarterly';
}

export interface CrewMember {
  id: string;
  name: string;
  role: 'driver' | 'helper' | 'supervisor';
  phone: string;
  email: string;
  status: 'available' | 'on_job' | 'off_duty' | 'time_off';
  currentJobId?: string;
  completedJobs: number;
  rating: number;
  hireDate: string;
  avatar?: string;
}

export interface Vehicle {
  id: string;
  name: string;
  type: 'truck_14' | 'truck_20' | 'dumpster' | 'pickup';
  licensePlate: string;
  status: 'available' | 'on_job' | 'maintenance';
  currentJobId?: string;
  capacity: string;
}

export interface Quote {
  id: string;
  quoteNumber: string;
  customerId?: string;
  customerName: string;
  email: string;
  phone: string;
  serviceType: ServiceType;
  items: QuoteItem[];
  subtotal: number;
  discount: number;
  total: number;
  status: 'draft' | 'sent' | 'accepted' | 'declined' | 'expired';
  validUntil: string;
  notes: string;
  createdAt: string;
  sentAt?: string;
  acceptedAt?: string;
  isCommercial: boolean;
}

export interface QuoteItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface DashboardMetrics {
  todayRevenue: number;
  weekRevenue: number;
  monthRevenue: number;
  activeJobs: number;
  scheduledJobs: number;
  completedJobsMonth: number;
  openLeads: number;
  commercialLeads: number;
  conversionRate: number;
  avgJobValue: number;
  crewUtilization: number;
  pendingQuotes: number;
}

export interface ActivityItem {
  id: string;
  type: 'job_completed' | 'job_started' | 'lead_added' | 'quote_sent' | 'quote_accepted' | 'payment_received' | 'crew_assigned';
  message: string;
  timestamp: string;
  value?: number;
  jobId?: string;
  leadId?: string;
}
