export type UserRole = "admin" | "doctor" | "billing";
export type ClaimStatus = "open" | "approved" | "denied" | "appealing";
export type DocType = "insurance_card" | "lab_result" | "referral" | "prior_auth" | "other";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  created_at: string;
}

export interface Claim {
  id: string;
  patient_id: string;
  patient_name?: string;
  medical_record_number?: string;
  submitted_by?: string;
  submitted_by_name?: string;
  diagnosis_code: string;
  description?: string;
  amount: number;
  status: ClaimStatus;
  created_at: string;
  updated_at: string;
}

export interface Document {
  id: string;
  patient_id: string;
  uploaded_by?: string;
  uploaded_by_name?: string;
  file_name: string;
  file_url: string;
  file_type?: string;
  doc_type?: DocType;
  created_at: string;
}

export interface Patient {
  id: string;
  name: string;
  date_of_birth: string;
  email?: string;
  phone?: string;
  address?: string;
  insurance_provider?: string;
  insurance_id?: string;
  medical_record_number: string;
  created_by?: string;
  created_by_name?: string;
  created_at: string;
  claims?: Claim[];
  documents?: Document[];
}

export interface Notification {
  id: string;
  user_id: string;
  message: string;
  type: string;
  read: boolean;
  metadata?: { claim_id?: string; status?: string };
  created_at: string;
}
