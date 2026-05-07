'use client';

import { useState, useEffect } from 'react';
import { mockService as service } from '@/services/mockService';
import { Payment, Customer } from '@/services/interface/types';
import { 
  Card, 
  Button, 
  Badge, 
  LoadingSpinner, 
  EmptyState, 
  Select,
  Input,
  Toast
} from '@/components/ui/core';
import { TrendingUp, Search, Calendar, Filter, FileText } from 'lucide-react';

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [search, setSearch] = useState('');

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const loadData = async () => {
    const [p, c] = await Promise.all([service.getPayments(), service.getCustomers()]);
    setPayments(p.sort((a, b) => new Date(b.due_date).getTime() - new Date(a.due_date).getTime()));
    setCustomers(c);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredPayments = payments.filter(p => {
    const customerName = customers.find(c => c.id === p.customer_id)?.name || '';
    const matchesSearch = customerName.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === 'all' || p.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const totalThisMonth = payments
    .filter(p => p.status === 'pago' && p.paid_at && new Date(p.paid_at).getMonth() === new Date().getMonth())
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalPending = payments
    .filter(p => p.status !== 'pago')
    .reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-black tracking-tight">Financeiro</h2>
          <p className="text-zinc-500">Histórico de pagamentos e fluxo de caixa.</p>
        </div>
      </header>

      {/* Resumo Financeiro */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
         <Card className="p-6 bg-emerald-500/5 border-emerald-500/10 flex items-center justify-between">
            <div className="space-y-1">
               <p className="text-[10px] font-black uppercase text-emerald-500 tracking-widest">Recebido (Mês Atual)</p>
               <p className="text-3xl font-black text-white">R$ {totalThisMonth.toLocaleString('pt-BR')}</p>
            </div>
            <div className="p-3 bg-emerald-500/10 rounded-full text-emerald-500">
               <TrendingUp size={24} />
            </div>
         </Card>
         <Card className="p-6 bg-rose-500/5 border-rose-500/10 flex items-center justify-between">
            <div className="space-y-1">
               <p className="text-[10px] font-black uppercase text-rose-500 tracking-widest">Contas a Receber (Total)</p>
               <p className="text-3xl font-black text-white">R$ {totalPending.toLocaleString('pt-BR')}</p>
            </div>
            <div className="p-3 bg-rose-500/10 rounded-full text-rose-500">
               <Calendar size={24} />
            </div>
         </Card>
      </div>

       {/* Busca e Filtros */}
       <Card className="p-4 flex flex-col sm:flex-row gap-4 items-center bg-zinc-900/30">
        <div className="relative flex-1 w-full">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Buscar por cliente ou descrição..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select 
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="w-full sm:w-48"
          options={[
            { label: 'Todos Status', value: 'all' },
            { label: 'Pago', value: 'pago' },
            { label: 'Pendente', value: 'pendente' },
            { label: 'Atrasado', value: 'atrasado' },
          ]}
        />
      </Card>

      {loading ? (
        <div className="flex justify-center p-20"><LoadingSpinner size="lg" /></div>
      ) : filteredPayments.length === 0 ? (
        <EmptyState icon={FileText} title="Nenhum registro" description="Não encontramos pagamentos com estes critérios." />
      ) : (
        <div className="grid gap-4">
           {filteredPayments.map(pay => {
             const customer = customers.find(c => c.id === pay.customer_id);
             return (
               <Card key={pay.id} className="p-5 flex flex-col sm:flex-row items-center justify-between gap-4 hover:bg-zinc-900/40 transition-colors">
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                     <div className={cn('p-3 rounded-xl flex items-center justify-center', pay.status === 'pago' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500')}>
                        <DollarSignIcon size={20} />
                     </div>
                     <div className="space-y-1">
                        <p className="font-bold text-zinc-100 text-sm">{customer?.name || 'Cliente'}</p>
                        <p className="text-xs text-zinc-500">{pay.description}</p>
                     </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-none pt-4 sm:pt-0">
                     <div className="text-right flex flex-col items-end gap-0.5">
                        <p className="text-sm font-black text-zinc-100 italic">R$ {pay.amount.toLocaleString('pt-BR')}</p>
                        <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-tighter">
                          Venc.: {new Date(pay.due_date).toLocaleDateString()}
                        </p>
                     </div>
                     <Badge variant={pay.status === 'pago' ? 'green' : pay.status === 'atrasado' ? 'red' : 'yellow'}>
                       {pay.status}
                     </Badge>
                  </div>
               </Card>
             );
           })}
        </div>
      )}
    </div>
  );
}

function DollarSignIcon(props: any) {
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
        <line x1="12" x2="12" y1="2" y2="22" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    )
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(' ');
}
