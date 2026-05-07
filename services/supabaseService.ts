import { 
  Customer, Task, Project, Opportunity, Subscription, Payment, 
  UserSession
} from './interface/types';

// This is a stub for future Supabase integration
// It follows the same interface as mockService.ts

export const supabaseService = {
  // Auth
  login: async (_email: string, _name: string): Promise<UserSession> => {
    throw new Error('Supabase integration not implemented yet');
  },
  logout: async (): Promise<void> => {
    throw new Error('Supabase integration not implemented yet');
  },
  getSession: (): UserSession | null => {
    return null;
  },

  // Customers
  getCustomers: async (): Promise<Customer[]> => {
    throw new Error('Supabase integration not implemented yet');
  },
  createCustomer: async (_customer: Omit<Customer, 'id' | 'created_at' | 'updated_at'>): Promise<Customer> => {
    throw new Error('Supabase integration not implemented yet');
  },
  updateCustomer: async (_id: string, _updates: Partial<Customer>): Promise<Customer> => {
    throw new Error('Supabase integration not implemented yet');
  },
  deleteCustomer: async (_id: string): Promise<void> => {
    throw new Error('Supabase integration not implemented yet');
  },

  // Tasks
  getTasks: async (): Promise<Task[]> => {
    throw new Error('Supabase integration not implemented yet');
  },
  createTask: async (_task: Omit<Task, 'id' | 'created_at' | 'updated_at'>): Promise<Task> => {
    throw new Error('Supabase integration not implemented yet');
  },
  updateTask: async (_id: string, _updates: Partial<Task>): Promise<Task> => {
    throw new Error('Supabase integration not implemented yet');
  },
  deleteTask: async (_id: string): Promise<void> => {
    throw new Error('Supabase integration not implemented yet');
  },

  // Projects
  getProjects: async (): Promise<Project[]> => {
    throw new Error('Supabase integration not implemented yet');
  },
  createProject: async (_project: Omit<Project, 'id'>): Promise<Project> => {
    throw new Error('Supabase integration not implemented yet');
  },
  updateProject: async (_id: string, _updates: Partial<Project>): Promise<Project> => {
    throw new Error('Supabase integration not implemented yet');
  },
  deleteProject: async (_id: string): Promise<void> => {
    throw new Error('Supabase integration not implemented yet');
  },

  // Opportunities
  getOpportunities: async (): Promise<Opportunity[]> => {
    throw new Error('Supabase integration not implemented yet');
  },
  createOpportunity: async (_opportunity: Omit<Opportunity, 'id' | 'created_at' | 'updated_at'>): Promise<Opportunity> => {
    throw new Error('Supabase integration not implemented yet');
  },
  updateOpportunity: async (_id: string, _updates: Partial<Opportunity>): Promise<Opportunity> => {
    throw new Error('Supabase integration not implemented yet');
  },
  deleteOpportunity: async (_id: string): Promise<void> => {
    throw new Error('Supabase integration not implemented yet');
  },

  // Subscriptions
  getSubscriptions: async (): Promise<Subscription[]> => {
    throw new Error('Supabase integration not implemented yet');
  },
  createSubscription: async (_sub: Omit<Subscription, 'id'>): Promise<Subscription> => {
    throw new Error('Supabase integration not implemented yet');
  },
  updateSubscription: async (_id: string, _updates: Partial<Subscription>): Promise<Subscription> => {
    throw new Error('Supabase integration not implemented yet');
  },
  deleteSubscription: async (_id: string): Promise<void> => {
    throw new Error('Supabase integration not implemented yet');
  },

  // Payments
  getPayments: async (): Promise<Payment[]> => {
    throw new Error('Supabase integration not implemented yet');
  },
  createPayment: async (_payment: Omit<Payment, 'id'>): Promise<Payment> => {
    throw new Error('Supabase integration not implemented yet');
  },

  seed: async (): Promise<void> => {
    // Supabase usually doesn't need client-side seeding in the same way
  },

  reset: async (): Promise<void> => {
    // Supabase reset would be different
  }
};
