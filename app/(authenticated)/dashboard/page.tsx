'use client';

import { useState, useEffect } from 'react';
import { Card, Badge, LoadingSpinner } from '@/components/ui/core';
import { mockService as service } from '@/services/mockService';
import { 
  Users, 
  Target, 
  CheckSquare, 
  AlertCircle, 
  Briefcase, 
  DollarSign, 
  Clock,
  Calendar
} from 'lucide-react';
import { Task, Project, Opportunity, Subscription, Payment, Customer } from '@/services/interface/types';

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<{
    customers: Customer[];
    tasks: Task[];
    projects: Project[];
    opportunities: Opportunity[];
    subscriptions: Subscription[];
    payments: Payment[];
  } | null>(null);

  useEffect(() => {
    async function fetchData() {
      // Seed if no data
      const customers = await service.getCustomers();
      if (customers.length === 0) {
        await service.seed();
      }
      
      const [
        allCustomers,
        allTasks,
        allProjects,
        allOpportunities,
        allSubscriptions,
        allPayments
      ] = await Promise.all([
        service.getCustomers(),
        service.getTasks(),
        service.getProjects(),
        service.getOpportunities(),
        service.getSubscriptions(),
        service.getPayments()
      ]);

      setData({
        customers: allCustomers,
        tasks: allTasks,
        projects: allProjects,
        opportunities: allOpportunities,
        subscriptions: allSubscriptions,
        payments: allPayments
      });
      setLoading(false);
    }
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const activeCustomers = data.customers.filter(c => c.status === 'ativo').length;
  const pendingTasks = data.tasks.filter(t => t.status !== 'concluída' && t.status !== 'cancelada').length;
  const overdueTasks = data.tasks.filter(t => {
    if (t.status === 'concluída' || t.status === 'cancelada') return false;
    return new Date(t.due_date) < new Date();
  }).length;
  const activeProjects = data.projects.filter(p => p.status === 'ativo' || p.status === 'em produção').length;
  const mrr = data.subscriptions.filter(s => s.status === 'ativa').reduce((acc, curr) => acc + curr.monthly_value, 0);
  const expiredSubscriptions = data.subscriptions.filter(s => s.status === 'vencida').length;
  const monthEarnings = data.payments
    .filter(p => p.status === 'pago' && p.paid_at && new Date(p.paid_at).getMonth() === new Date().getMonth())
    .reduce((acc, curr) => acc + curr.amount, 0);

  const kpis = [
    { label: 'Clientes Ativos', value: activeCustomers, icon: Users, color: 'text-cyan-500' },
    { label: 'Leads no CRM', value: data.opportunities.length, icon: Target, color: 'text-emerald-500' },
    { label: 'Tarefas Pendentes', value: pendingTasks, icon: CheckSquare, color: 'text-amber-500' },
    { label: 'Tarefas Atrasadas', value: overdueTasks, icon: AlertCircle, color: 'text-rose-500' },
    { label: 'Projetos Ativos', value: activeProjects, icon: Briefcase, color: 'text-purple-500' },
    { label: 'Receita Recorrente', value: `R$ ${mrr.toLocaleString('pt-BR')}`, icon: DollarSign, color: 'text-cyan-400' },
    { label: 'Recorrências Vencidas', value: expiredSubscriptions, icon: Clock, color: 'text-rose-400' },
    { label: 'Recebido (Mês)', value: `R$ ${monthEarnings.toLocaleString('pt-BR')}`, icon: TrendingUpIcon, color: 'text-emerald-400' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col gap-2">
        <h2 className="text-3xl font-black tracking-tight">Dashboard</h2>
        <p className="text-zinc-500">Visão geral da operação da Luck Up hoje.</p>
      </header>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="p-4 lg:p-6 flex flex-col gap-2 border-zinc-800/20 bg-zinc-900/30">
            <div className="flex items-center justify-between">
              <kpi.icon size={20} className={kpi.color} />
              <Badge variant={kpi.label.includes('Atrasadas') || kpi.label.includes('Vencidas') ? 'red' : 'gray'} className="text-[8px]">Houve mudança</Badge>
            </div>
            <div className="mt-2">
              <p className="text-2xl font-black text-zinc-100">{kpi.value}</p>
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{kpi.label}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Tarefas de Hoje/Atrasadas */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Calendar size={20} className="text-cyan-500" />
            <h3 className="font-bold text-zinc-100 uppercase tracking-widest text-sm">Prioridades de Hoje</h3>
          </div>
          <div className="space-y-3">
            {data.tasks
              .filter(t => t.status !== 'concluída')
              .sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime())
              .slice(0, 5)
              .map(task => {
                const isOverdue = new Date(task.due_date) < new Date();
                return (
                  <Card key={task.id} className="p-4 flex items-center justify-between border-l-2 bg-zinc-900/50" style={{ borderLeftColor: task.priority === 'urgente' ? '#f43f5e' : task.priority === 'alta' ? '#f59e0b' : '#3f3f46' }}>
                    <div className="flex flex-col gap-0.5">
                      <p className="text-sm font-bold text-zinc-200">{task.title}</p>
                      <div className="flex items-center gap-2">
                        {isOverdue && <span className="text-[10px] font-bold text-rose-500 uppercase">Atrasada</span>}
                        <span className="text-[10px] text-zinc-500 font-medium">Prazo: {new Date(task.due_date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <Badge variant={task.priority === 'urgente' ? 'red' : task.priority === 'alta' ? 'yellow' : 'gray'}>
                      {task.priority}
                    </Badge>
                  </Card>
                );
              })}
          </div>
        </section>

        {/* CRM Follow-ups / Vencidos */}
        <section className="space-y-4">
           <div className="flex items-center gap-2">
            <Target size={20} className="text-emerald-500" />
            <h3 className="font-bold text-zinc-100 uppercase tracking-widest text-sm">Atividades CRM & Financeiro</h3>
          </div>
          <div className="space-y-3">
            {/* Oportunidades com follow up proximo */}
            {data.opportunities.slice(0, 3).map(opp => (
              <Card key={opp.id} className="p-4 flex items-center justify-between bg-emerald-500/5 border-emerald-500/10">
                 <div className="flex flex-col gap-0.5">
                  <p className="text-sm font-bold text-zinc-200">{opp.customer_name}</p>
                  <p className="text-[10px] text-zinc-500">Próximo follow-up: {new Date(opp.next_follow_up).toLocaleDateString()}</p>
                </div>
                <Badge variant="green">{opp.stage}</Badge>
              </Card>
            ))}

            {/* Assinaturas vencidas */}
            {data.subscriptions.filter(s => s.status === 'vencida').map(sub => (
               <Card key={sub.id} className="p-4 flex items-center justify-between bg-rose-500/5 border-rose-500/10">
               <div className="flex flex-col gap-0.5">
                <p className="text-sm font-bold text-zinc-200">{data.customers.find(c => c.id === sub.customer_id)?.name || 'Cliente'}</p>
                <p className="text-[10px] text-zinc-500">{sub.service_name} • R$ {sub.monthly_value}</p>
              </div>
              <Badge variant="red">Fatura Atrasada</Badge>
            </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function TrendingUpIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  )
}
