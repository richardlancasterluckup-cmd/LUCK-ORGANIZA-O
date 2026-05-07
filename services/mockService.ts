import { 
  Customer, Task, Project, Opportunity, Subscription, Payment, 
  CustomerStatus, Priority, TaskStatus, ServiceType, ProjectStatus, OpportunityStage, SubscriptionStatus, PaymentStatus,
  UserSession
} from './interface/types';

const STORAGE_KEYS = {
  CUSTOMERS: 'luckup_customers',
  TASKS: 'luckup_tasks',
  PROJECTS: 'luckup_projects',
  OPPORTUNITIES: 'luckup_opportunities',
  SUBSCRIPTIONS: 'luckup_subscriptions',
  PAYMENTS: 'luckup_payments',
  SESSION: 'luckup_session'
};

const delay = (ms: number = 400) => new Promise(resolve => setTimeout(resolve, ms));

// Helper to get from localStorage
const getFromStorage = <T>(key: string, defaultValue: T): T => {
  if (typeof window === 'undefined') return defaultValue;
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

// Helper to save to localStorage
const saveToStorage = <T>(key: string, data: T): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(data));
};

export const mockService = {
  // Auth
  login: async (email: string, name: string): Promise<UserSession> => {
    await delay();
    const session: UserSession = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      logged_at: new Date().toISOString()
    };
    saveToStorage(STORAGE_KEYS.SESSION, session);
    return session;
  },
  logout: async (): Promise<void> => {
    await delay(200);
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  },
  getSession: (): UserSession | null => {
    return getFromStorage<UserSession | null>(STORAGE_KEYS.SESSION, null);
  },

  // Customers
  getCustomers: async (): Promise<Customer[]> => {
    await delay();
    return getFromStorage<Customer[]>(STORAGE_KEYS.CUSTOMERS, []);
  },
  createCustomer: async (customer: Omit<Customer, 'id' | 'created_at' | 'updated_at'>): Promise<Customer> => {
    await delay();
    const customers = getFromStorage<Customer[]>(STORAGE_KEYS.CUSTOMERS, []);
    const newCustomer: Customer = {
      ...customer,
      id: Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    saveToStorage(STORAGE_KEYS.CUSTOMERS, [...customers, newCustomer]);
    return newCustomer;
  },
  updateCustomer: async (id: string, updates: Partial<Customer>): Promise<Customer> => {
    await delay();
    const customers = getFromStorage<Customer[]>(STORAGE_KEYS.CUSTOMERS, []);
    const index = customers.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Customer not found');
    const updatedCustomer = { ...customers[index], ...updates, updated_at: new Date().toISOString() };
    customers[index] = updatedCustomer;
    saveToStorage(STORAGE_KEYS.CUSTOMERS, customers);
    return updatedCustomer;
  },
  deleteCustomer: async (id: string): Promise<void> => {
    await delay();
    const customers = getFromStorage<Customer[]>(STORAGE_KEYS.CUSTOMERS, []).filter(c => c.id !== id);
    saveToStorage(STORAGE_KEYS.CUSTOMERS, customers);
  },

  // Tasks
  getTasks: async (): Promise<Task[]> => {
    await delay();
    return getFromStorage<Task[]>(STORAGE_KEYS.TASKS, []);
  },
  createTask: async (task: Omit<Task, 'id' | 'created_at' | 'updated_at'>): Promise<Task> => {
    await delay();
    const tasks = getFromStorage<Task[]>(STORAGE_KEYS.TASKS, []);
    const newTask: Task = {
      ...task,
      id: Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    saveToStorage(STORAGE_KEYS.TASKS, [...tasks, newTask]);
    return newTask;
  },
  updateTask: async (id: string, updates: Partial<Task>): Promise<Task> => {
    await delay();
    const tasks = getFromStorage<Task[]>(STORAGE_KEYS.TASKS, []);
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) throw new Error('Task not found');
    const updatedTask = { ...tasks[index], ...updates, updated_at: new Date().toISOString() };
    tasks[index] = updatedTask;
    saveToStorage(STORAGE_KEYS.TASKS, tasks);
    return updatedTask;
  },
  deleteTask: async (id: string): Promise<void> => {
    await delay();
    const tasks = getFromStorage<Task[]>(STORAGE_KEYS.TASKS, []).filter(t => t.id !== id);
    saveToStorage(STORAGE_KEYS.TASKS, tasks);
  },

  // Projects
  getProjects: async (): Promise<Project[]> => {
    await delay();
    return getFromStorage<Project[]>(STORAGE_KEYS.PROJECTS, []);
  },
  createProject: async (project: Omit<Project, 'id'>): Promise<Project> => {
    await delay();
    const projects = getFromStorage<Project[]>(STORAGE_KEYS.PROJECTS, []);
    const newProject: Project = {
      ...project,
      id: Math.random().toString(36).substr(2, 9)
    };
    saveToStorage(STORAGE_KEYS.PROJECTS, [...projects, newProject]);
    return newProject;
  },
  updateProject: async (id: string, updates: Partial<Project>): Promise<Project> => {
    await delay();
    const projects = getFromStorage<Project[]>(STORAGE_KEYS.PROJECTS, []);
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Project not found');
    const updatedProject = { ...projects[index], ...updates };
    projects[index] = updatedProject;
    saveToStorage(STORAGE_KEYS.PROJECTS, projects);
    return updatedProject;
  },
  deleteProject: async (id: string): Promise<void> => {
    await delay();
    const projects = getFromStorage<Project[]>(STORAGE_KEYS.PROJECTS, []).filter(p => p.id !== id);
    saveToStorage(STORAGE_KEYS.PROJECTS, projects);
  },

  // Opportunities
  getOpportunities: async (): Promise<Opportunity[]> => {
    await delay();
    return getFromStorage<Opportunity[]>(STORAGE_KEYS.OPPORTUNITIES, []);
  },
  createOpportunity: async (opportunity: Omit<Opportunity, 'id' | 'created_at' | 'updated_at'>): Promise<Opportunity> => {
    await delay();
    const opportunities = getFromStorage<Opportunity[]>(STORAGE_KEYS.OPPORTUNITIES, []);
    const newOpportunity: Opportunity = {
      ...opportunity,
      id: Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    saveToStorage(STORAGE_KEYS.OPPORTUNITIES, [...opportunities, newOpportunity]);
    return newOpportunity;
  },
  updateOpportunity: async (id: string, updates: Partial<Opportunity>): Promise<Opportunity> => {
    await delay();
    const opportunities = getFromStorage<Opportunity[]>(STORAGE_KEYS.OPPORTUNITIES, []);
    const index = opportunities.findIndex(o => o.id === id);
    if (index === -1) throw new Error('Opportunity not found');
    const updatedOpportunity = { ...opportunities[index], ...updates, updated_at: new Date().toISOString() };
    opportunities[index] = updatedOpportunity;
    saveToStorage(STORAGE_KEYS.OPPORTUNITIES, opportunities);
    return updatedOpportunity;
  },
  deleteOpportunity: async (id: string): Promise<void> => {
    await delay();
    const opportunities = getFromStorage<Opportunity[]>(STORAGE_KEYS.OPPORTUNITIES, []).filter(o => o.id !== id);
    saveToStorage(STORAGE_KEYS.OPPORTUNITIES, opportunities);
  },

  // Subscriptions
  getSubscriptions: async (): Promise<Subscription[]> => {
    await delay();
    const subs = getFromStorage<Subscription[]>(STORAGE_KEYS.SUBSCRIPTIONS, []);
    const now = new Date();
    let changed = false;
    const updatedSubs = subs.map(s => {
      const nextBilling = new Date(s.next_billing);
      if (now > nextBilling && s.status === 'ativa') {
        changed = true;
        return { ...s, status: 'vencida' as SubscriptionStatus };
      }
      return s;
    });
    if (changed) saveToStorage(STORAGE_KEYS.SUBSCRIPTIONS, updatedSubs);
    return updatedSubs;
  },
  createSubscription: async (sub: Omit<Subscription, 'id'>): Promise<Subscription> => {
    await delay();
    const subs = getFromStorage<Subscription[]>(STORAGE_KEYS.SUBSCRIPTIONS, []);
    const newSub: Subscription = {
      ...sub,
      id: Math.random().toString(36).substr(2, 9)
    };
    saveToStorage(STORAGE_KEYS.SUBSCRIPTIONS, [...subs, newSub]);
    return newSub;
  },
  updateSubscription: async (id: string, updates: Partial<Subscription>): Promise<Subscription> => {
    await delay();
    const subs = getFromStorage<Subscription[]>(STORAGE_KEYS.SUBSCRIPTIONS, []);
    const index = subs.findIndex(s => s.id === id);
    if (index === -1) throw new Error('Subscription not found');
    const updatedSub = { ...subs[index], ...updates };
    subs[index] = updatedSub;
    saveToStorage(STORAGE_KEYS.SUBSCRIPTIONS, subs);
    return updatedSub;
  },
  deleteSubscription: async (id: string): Promise<void> => {
    await delay();
    const subs = getFromStorage<Subscription[]>(STORAGE_KEYS.SUBSCRIPTIONS, []).filter(s => s.id !== id);
    saveToStorage(STORAGE_KEYS.SUBSCRIPTIONS, subs);
  },

  // Payments
  getPayments: async (): Promise<Payment[]> => {
    await delay();
    return getFromStorage<Payment[]>(STORAGE_KEYS.PAYMENTS, []);
  },
  createPayment: async (payment: Omit<Payment, 'id'>): Promise<Payment> => {
    await delay();
    const payments = getFromStorage<Payment[]>(STORAGE_KEYS.PAYMENTS, []);
    const newPayment: Payment = {
      ...payment,
      id: Math.random().toString(36).substr(2, 9)
    };
    saveToStorage(STORAGE_KEYS.PAYMENTS, [...payments, newPayment]);
    
    // If it's linked to a subscription, update the subscription next_billing
    if (payment.subscription_id && payment.status === 'pago') {
      const subs = getFromStorage<Subscription[]>(STORAGE_KEYS.SUBSCRIPTIONS, []);
      const subIdx = subs.findIndex(s => s.id === payment.subscription_id);
      if (subIdx !== -1) {
        const currentNext = new Date(subs[subIdx].next_billing);
        currentNext.setDate(currentNext.getDate() + 30);
        subs[subIdx] = { 
          ...subs[subIdx], 
          next_billing: currentNext.toISOString(),
          status: 'ativa'
        };
        saveToStorage(STORAGE_KEYS.SUBSCRIPTIONS, subs);
      }
    }
    
    return newPayment;
  },

  // Seed Data
  seed: async (): Promise<void> => {
    await delay(1000);
    const customers: Customer[] = [
      {
        id: 'c1',
        name: 'Ana Silva',
        company: 'Vinho & Cia',
        email: 'ana@vinho.com',
        phone: '(11) 98888-7777',
        document: '12.345.678/0001-90',
        status: 'ativo',
        source: 'Instagram',
        responsible: 'Vitor',
        notes: 'Cliente focado em tráfego para e-commerce.',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'c2',
        name: 'Bruno Costa',
        company: 'Tech Solutions',
        email: 'bruno@tech.com',
        phone: '(11) 97777-6666',
        document: '98.765.432/0001-10',
        status: 'prospect',
        source: 'tráfego pago',
        responsible: 'Jonathan',
        notes: 'Interesse em novo site institucional.',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'c3',
        name: 'Carla Dias',
        company: 'Estética Glow',
        email: 'carla@glow.com',
        phone: '(11) 96666-5555',
        document: '45.678.901/0001-22',
        status: 'ativo',
        source: 'indicação',
        responsible: 'Richard',
        notes: 'Social media e automação de WhatsApp.',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'c4',
        name: 'Daniel Oliveira',
        company: 'Padaria Real',
        email: 'daniel@real.com',
        phone: '(11) 95555-4444',
        document: '11.222.333/0001-44',
        status: 'lead',
        source: 'WhatsApp',
        responsible: 'Carlos',
        notes: 'Lead vindo do botão do site.',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'c5',
        name: 'Eduarda Santos',
        company: 'Santuário Moda',
        email: 'eduarda@moda.com',
        phone: '(11) 94444-3333',
        document: '33.444.555/0001-66',
        status: 'ativo',
        source: 'outro',
        responsible: 'Vitor',
        notes: 'Gestão completa de marketing digital.',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];

    const tasks: Task[] = [
      {
        id: 't1',
        title: 'Reunião de Briefing',
        description: 'Alinhar expectativas do novo site.',
        customer_id: 'c2',
        assigned_to: 'Jonathan',
        priority: 'alta',
        status: 'pendente',
        due_date: new Date(Date.now() + 86400000).toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 't2',
        title: 'Ajuste de Campanhas Meta',
        description: 'Otimizar CPL das campanhas de estética.',
        customer_id: 'c3',
        assigned_to: 'Richard',
        priority: 'urgente',
        status: 'em andamento',
        due_date: new Date().toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 't3',
        title: 'Postagem Social Media',
        description: 'Criar artes para a semana de ofertas.',
        customer_id: 'c5',
        assigned_to: 'Vitor',
        priority: 'média',
        status: 'aguardando cliente',
        due_date: new Date(Date.now() + 172800000).toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 't4',
        title: 'Configuração de Pixel',
        description: 'Validar eventos de conversão no site Wine.',
        customer_id: 'c1',
        assigned_to: 'Vitor',
        priority: 'alta',
        status: 'pendente',
        due_date: new Date(Date.now() - 86400000).toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
    // Add 4 more tasks for total of 8
    for(let i=5; i<=8; i++) {
        tasks.push({
            id: `t${i}`,
            title: `Tarefa Extra ${i}`,
            description: 'Descrição da tarefa extra.',
            customer_id: i % 2 === 0 ? 'c1' : 'c4',
            assigned_to: 'Carlos',
            priority: 'baixa',
            status: 'pendente',
            due_date: new Date(Date.now() + i * 86400000).toISOString(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        });
    }

    const projects: Project[] = [
      {
        id: 'p1',
        customer_id: 'c1',
        name: 'Gestão Tráfego Wine',
        service_type: 'tráfego pago',
        status: 'ativo',
        start_date: new Date().toISOString(),
        deadline: new Date(Date.now() + 2592000000).toISOString(),
        responsible: 'Vitor',
        notes: 'Contrato semestral.'
      },
      {
        id: 'p2',
        customer_id: 'c2',
        name: 'Site Tech Solutions',
        service_type: 'site',
        status: 'em produção',
        start_date: new Date().toISOString(),
        deadline: new Date(Date.now() + 1296000000).toISOString(),
        responsible: 'Jonathan',
        notes: 'Fase de design.'
      },
      {
        id: 'p3',
        customer_id: 'c3',
        name: 'Automação Glow',
        service_type: 'automação',
        status: 'briefing',
        start_date: new Date().toISOString(),
        deadline: new Date(Date.now() + 648000000).toISOString(),
        responsible: 'Richard',
        notes: 'Chatbot WhatsApp.'
      },
      {
        id: 'p4',
        customer_id: 'c5',
        name: 'Social Media Santuário',
        service_type: 'social media',
        status: 'ativo',
        start_date: new Date().toISOString(),
        deadline: new Date(Date.now() + 2592000000).toISOString(),
        responsible: 'Vitor',
        notes: '12 posts mensais.'
      }
    ];

    const opportunities: Opportunity[] = [
      {
        id: 'o1',
        customer_name: 'Marcos Paulo',
        company: 'Auto Center MP',
        email: 'marcos@mp.com',
        phone: '(11) 91111-2222',
        origin: 'WhatsApp',
        service_interest: 'Tráfego Pago',
        stage: 'novo lead',
        estimated_value: 2500,
        next_follow_up: new Date().toISOString(),
        notes: 'Interesse imediato.',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'o2',
        customer_name: 'Julia Lima',
        company: 'Advocacia Lima',
        email: 'julia@lima.com',
        phone: '(11) 92222-3333',
        origin: 'Instagram',
        service_interest: 'Landing Page',
        stage: 'contato feito',
        estimated_value: 1800,
        next_follow_up: new Date(Date.now() + 86400000).toISOString(),
        notes: 'Enviando referências.',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'o3',
        customer_name: 'Roberto Ferro',
        company: 'Academia Force',
        email: 'roberto@force.com',
        phone: '(11) 93333-4444',
        origin: 'evento',
        service_interest: 'Consultoria',
        stage: 'reunião marcada',
        estimated_value: 5000,
        next_follow_up: new Date(Date.now() + 172800000).toISOString(),
        notes: 'Reunião presencial.',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
    // Add 3 more opportunities for total of 6
    for(let i=4; i<=6; i++) {
        opportunities.push({
            id: `o${i}`,
            customer_name: `Lead Extra ${i}`,
            company: `Empresa Extra ${i}`,
            email: `lead${i}@extra.com`,
            phone: `(11) 9${i}000-0000`,
            origin: 'tráfego pago',
            service_interest: 'Social Media',
            stage: i % 2 === 0 ? 'proposta enviada' : 'negociação',
            estimated_value: 1500 * i,
            next_follow_up: new Date(Date.now() + i * 86400000).toISOString(),
            notes: 'Notas extras.',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        });
    }

    const subscriptions: Subscription[] = [
      {
        id: 's1',
        customer_id: 'c1',
        service_name: 'Gestão Tráfego Mensal',
        monthly_value: 1200,
        start_date: new Date(Date.now() - 2592000000).toISOString(),
        next_billing: new Date(Date.now() - 86400000).toISOString(), // Vencida
        status: 'vencida',
        payment_method: 'Boleto',
        notes: 'Aguardando comprovante.'
      },
      {
        id: 's2',
        customer_id: 'c3',
        service_name: 'Social Media Pro',
        monthly_value: 800,
        start_date: new Date(Date.now() - 1296000000).toISOString(),
        next_billing: new Date(Date.now() + 1296000000).toISOString(),
        status: 'ativa',
        payment_method: 'Pix',
        notes: 'Tudo ok.'
      },
      {
        id: 's3',
        customer_id: 'c5',
        service_name: 'Combo Full Digital',
        monthly_value: 3500,
        start_date: new Date().toISOString(),
        next_billing: new Date(Date.now() + 2592000000).toISOString(),
        status: 'ativa',
        payment_method: 'Cartão',
        notes: 'Fatura automática.'
      },
      {
        id: 's4',
        customer_id: 'c1',
        service_name: 'Mentoria Business',
        monthly_value: 1500,
        start_date: new Date().toISOString(),
        next_billing: new Date(Date.now() + 2592000000).toISOString(),
        status: 'pausada',
        payment_method: 'Pix',
        notes: 'Retomada em Junho.'
      }
    ];

    const payments: Payment[] = [
      {
        id: 'pay1',
        customer_id: 'c1',
        subscription_id: 's1',
        amount: 1200,
        paid_at: null,
        due_date: new Date(Date.now() - 86400000).toISOString(),
        payment_method: 'Boleto',
        description: 'Ref. Mensalidade Abril',
        status: 'atrasado'
      },
      {
        id: 'pay2',
        customer_id: 'c3',
        subscription_id: 's2',
        amount: 800,
        paid_at: new Date().toISOString(),
        due_date: new Date().toISOString(),
        payment_method: 'Pix',
        description: 'Ref. Mensalidade Maio',
        status: 'pago'
      }
    ];
    // Add 3 more for total of 5
    for(let i=3; i<=5; i++) {
        payments.push({
            id: `pay${i}`,
            customer_id: 'c5',
            subscription_id: 's3',
            amount: 3500,
            paid_at: i % 2 === 0 ? new Date().toISOString() : null,
            due_date: new Date(Date.now() + i * 86400000).toISOString(),
            payment_method: 'Cartão',
            description: `Parcela ${i} de Marketing`,
            status: i % 2 === 0 ? 'pago' : 'pendente'
        });
    }

    saveToStorage(STORAGE_KEYS.CUSTOMERS, customers);
    saveToStorage(STORAGE_KEYS.TASKS, tasks);
    saveToStorage(STORAGE_KEYS.PROJECTS, projects);
    saveToStorage(STORAGE_KEYS.OPPORTUNITIES, opportunities);
    saveToStorage(STORAGE_KEYS.SUBSCRIPTIONS, subscriptions);
    saveToStorage(STORAGE_KEYS.PAYMENTS, payments);
  },

  reset: async (): Promise<void> => {
    await delay(500);
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
  }
};
