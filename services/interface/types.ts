export type CustomerStatus = 'ativo' | 'inativo' | 'lead' | 'prospect';
export type CustomerSource = 'indicação' | 'Instagram' | 'WhatsApp' | 'tráfego pago' | 'evento' | 'outro';

export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  document: string;
  status: CustomerStatus;
  source: CustomerSource;
  responsible: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export type Priority = 'baixa' | 'média' | 'alta' | 'urgente';
export type TaskStatus = 'pendente' | 'em andamento' | 'aguardando cliente' | 'concluída' | 'cancelada';

export interface Task {
  id: string;
  title: string;
  description: string;
  customer_id?: string;
  assigned_to: string;
  priority: Priority;
  status: TaskStatus;
  due_date: string;
  created_at: string;
  updated_at: string;
}

export type ServiceType = 'tráfego pago' | 'site' | 'landing page' | 'automação' | 'social media' | 'consultoria' | 'treinamento' | 'outro';
export type ProjectStatus = 'briefing' | 'em produção' | 'aguardando cliente' | 'ativo' | 'pausado' | 'finalizado';

export interface Project {
  id: string;
  customer_id: string;
  name: string;
  service_type: ServiceType;
  status: ProjectStatus;
  start_date: string;
  deadline: string;
  responsible: string;
  notes: string;
}

export type OpportunityStage = 'novo lead' | 'contato feito' | 'reunião marcada' | 'proposta enviada' | 'negociação' | 'ganho' | 'perdido';

export interface Opportunity {
  id: string;
  customer_name: string;
  company: string;
  email: string;
  phone: string;
  origin: string;
  service_interest: string;
  stage: OpportunityStage;
  estimated_value: number;
  next_follow_up: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export type SubscriptionStatus = 'ativa' | 'vencida' | 'cancelada' | 'pausada';

export interface Subscription {
  id: string;
  customer_id: string;
  service_name: string;
  monthly_value: number;
  start_date: string;
  next_billing: string;
  status: SubscriptionStatus;
  payment_method: string;
  notes: string;
}

export type PaymentStatus = 'pago' | 'pendente' | 'atrasado';

export interface Payment {
  id: string;
  customer_id: string;
  subscription_id?: string;
  amount: number;
  paid_at: string | null;
  due_date: string;
  payment_method: string;
  description: string;
  status: PaymentStatus;
}

export interface UserSession {
  id: string;
  email: string;
  name: string;
  logged_at: string;
}
