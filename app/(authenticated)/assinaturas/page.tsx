'use client';

import { useState, useEffect } from 'react';
import { mockService as service } from '@/services/mockService';
import { Subscription, Customer } from '@/services/interface/types';
import { 
  Card, 
  Button, 
  Badge, 
  Modal, 
  LoadingSpinner, 
  EmptyState, 
  ConfirmDialog,
  Select,
  Input,
  Textarea,
  Toast
} from '@/components/ui/core';
import { CreditCard, Plus, Edit2, Trash2, Calendar, AlertTriangle, RefreshCw } from 'lucide-react';

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  
  const [currentSub, setCurrentSub] = useState<Subscription | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const [formData, setFormData] = useState(() => ({
    customer_id: '',
    service_name: '',
    monthly_value: 0,
    start_date: new Date().toISOString().split('T')[0],
    next_billing: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
    status: 'ativa',
    payment_method: 'Pix',
    notes: ''
  }));

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadData = async () => {
    const [s, c] = await Promise.all([service.getSubscriptions(), service.getCustomers()]);
    setSubscriptions(s);
    setCustomers(c);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOpenCreate = () => {
    setFormData({
      customer_id: '',
      service_name: '',
      monthly_value: 0,
      start_date: new Date().toISOString().split('T')[0],
      next_billing: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
      status: 'ativa',
      payment_method: 'Pix',
      notes: ''
    });
    setCurrentSub(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      if (currentSub) {
        await service.updateSubscription(currentSub.id, formData as any);
        showToast('Assinatura atualizada!');
      } else {
        await service.createSubscription(formData as any);
        showToast('Assinatura criada!');
      }
      setIsModalOpen(false);
      loadData();
    } catch (error) {
      showToast('Erro ao salvar', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleRegisterPayment = async (sub: Subscription) => {
    setFormLoading(true);
    try {
      // Create payment
      await service.createPayment({
        subscription_id: sub.id,
        customer_id: sub.customer_id,
        amount: sub.monthly_value,
        status: 'pago',
        paid_at: new Date().toISOString(),
        due_date: sub.next_billing,
        payment_method: sub.payment_method,
        description: `Mensalidade ${sub.service_name}`
      });
      
      showToast('Pagamento registrado! Próximo vencimento atualizado (+30 dias).');
      loadData();
    } catch (err) {
      showToast('Erro ao processar pagamento', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!currentSub) return;
    setFormLoading(true);
    try {
      await service.deleteSubscription(currentSub.id);
      showToast('Cancelado com sucesso!');
      setIsConfirmOpen(false);
      loadData();
    } catch (error) {
      showToast('Erro ao remover', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-black tracking-tight">Assinaturas</h2>
          <p className="text-zinc-500">Gestão de receita recorrente e mensalidades.</p>
        </div>
        <Button onClick={handleOpenCreate} className="h-12">
          <Plus size={20} />
          Nova Recorrência
        </Button>
      </header>

      {loading ? (
        <div className="flex justify-center p-20"><LoadingSpinner size="lg" /></div>
      ) : subscriptions.length === 0 ? (
        <EmptyState icon={CreditCard} title="Sem recorrências" description="Configure as assinaturas dos seus clientes para gerar receita automática." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subscriptions.map(sub => {
            const customer = customers.find(c => c.id === sub.customer_id);
            const isVencida = sub.status === 'vencida';
            return (
              <Card key={sub.id} className={cn('p-6 space-y-6 flex flex-col', isVencida ? 'border-rose-500/40 bg-rose-500/5' : '')}>
                 <div className="flex items-start justify-between">
                    <div className="space-y-1">
                       <h3 className="text-lg font-bold text-zinc-100">{sub.service_name}</h3>
                       <p className="text-xs font-bold text-cyan-500 uppercase tracking-tighter">{customer?.name}</p>
                    </div>
                    <Badge variant={sub.status === 'ativa' ? 'green' : sub.status === 'vencida' ? 'red' : 'gray'}>
                      {sub.status}
                    </Badge>
                 </div>

                 <div className="bg-zinc-950/50 p-4 rounded-xl space-y-3">
                    <div className="flex justify-between items-center text-xs">
                       <span className="text-zinc-500 font-medium">Valor Mensal</span>
                       <span className="text-zinc-100 font-black">R$ {sub.monthly_value.toLocaleString('pt-BR')}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                       <span className="text-zinc-500 font-medium">Próximo Vencimento</span>
                       <span className={cn('font-black', isVencida ? 'text-rose-500' : 'text-zinc-100')}>
                         {new Date(sub.next_billing).toLocaleDateString()}
                       </span>
                    </div>
                 </div>

                 <div className="space-y-3 mt-auto">
                    <Button 
                      onClick={() => handleRegisterPayment(sub)} 
                      loading={formLoading} 
                      className="w-full text-xs font-black uppercase tracking-widest gap-2"
                      variant={isVencida ? 'primary' : 'secondary'}
                    >
                      <RefreshCw size={14} />
                      Registrar Pagamento
                    </Button>
                    <div className="flex gap-2">
                       <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 text-[10px]"
                        onClick={() => {
                          setFormData({
                            customer_id: sub.customer_id,
                            service_name: sub.service_name,
                            monthly_value: sub.monthly_value,
                            start_date: sub.start_date.split('T')[0],
                            next_billing: sub.next_billing.split('T')[0],
                            status: sub.status,
                            payment_method: sub.payment_method,
                            notes: sub.notes
                          });
                          setCurrentSub(sub);
                          setIsModalOpen(true);
                        }}
                       >
                         Alterar
                       </Button>
                       <Button 
                        variant="ghost" 
                        size="sm" 
                        className="flex-1 text-[10px] text-rose-500 hover:text-rose-400"
                        onClick={() => { setCurrentSub(sub); setIsConfirmOpen(true); }}
                       >
                         Cancelar
                       </Button>
                    </div>
                 </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Assinatura Mensal">
         <form onSubmit={handleSubmit} className="space-y-4">
            <Select 
              label="Cliente" 
              required 
              value={formData.customer_id} 
              onChange={e => setFormData({...formData, customer_id: e.target.value})}
              options={customers.map(c => ({ label: c.name, value: c.id }))}
            />
            <Input label="Nome do Serviço" required value={formData.service_name} onChange={e => setFormData({...formData, service_name: e.target.value})} />
            
            <div className="grid grid-cols-2 gap-4">
              <Input label="Valor Mensal (R$)" type="number" required value={formData.monthly_value} onChange={e => setFormData({...formData, monthly_value: Number(e.target.value)})} />
              <Input label="Próxima Cobrança" type="date" required value={formData.next_billing} onChange={e => setFormData({...formData, next_billing: e.target.value})} />
            </div>

            <div className="grid grid-cols-2 gap-4">
               <Select 
                label="Status" 
                value={formData.status} 
                onChange={e => setFormData({...formData, status: e.target.value as any})}
                options={[
                  { label: 'Ativa', value: 'ativa' },
                  { label: 'Pausada', value: 'pausada' },
                  { label: 'Cancelada', value: 'cancelada' },
                ]}
              />
               <Select 
                label="Método Preferencial" 
                value={formData.payment_method} 
                onChange={e => setFormData({...formData, payment_method: e.target.value})}
                options={[
                  { label: 'Pix', value: 'Pix' },
                  { label: 'Boleto', value: 'Boleto' },
                  { label: 'Cartão', value: 'Cartão' },
                  { label: 'Transferência', value: 'Transferência' },
                ]}
              />
            </div>

            <Textarea label="Notas Financeiras" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />

            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>Sair</Button>
              <Button type="submit" className="flex-1" loading={formLoading}>Confirmar Recorrência</Button>
            </div>
         </form>
      </Modal>

      <ConfirmDialog 
        isOpen={isConfirmOpen} 
        onClose={() => setIsConfirmOpen(false)} 
        onConfirm={handleDelete} 
        title="Cancelar Assinatura" 
        message="Tem certeza que deseja interromper esta receita mensal?"
        loading={formLoading} 
      />
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(' ');
}
