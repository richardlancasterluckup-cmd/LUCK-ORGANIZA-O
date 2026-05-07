'use client';

import { useState, useEffect } from 'react';
import { mockService as service } from '@/services/mockService';
import { Opportunity } from '@/services/interface/types';
import { 
  Card, 
  Button, 
  Input, 
  Badge, 
  Modal, 
  LoadingSpinner, 
  EmptyState, 
  ConfirmDialog,
  Select,
  Textarea,
  Toast
} from '@/components/ui/core';
import { Target, Plus, Edit2, Trash2, DollarSign, Calendar, UserPlus } from 'lucide-react';

export default function CRMPage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [currentOpp, setCurrentOpp] = useState<Opportunity | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const [formData, setFormData] = useState({
    customer_name: '',
    company: '',
    email: '',
    phone: '',
    origin: 'Instagram',
    service_interest: 'Tráfego Pago',
    stage: 'novo lead',
    estimated_value: 0,
    next_follow_up: new Date().toISOString().split('T')[0],
    notes: ''
  });

  const stages = [
    { label: 'Novo Lead', id: 'novo lead' },
    { label: 'Contato Feito', id: 'contato feito' },
    { label: 'Reunião Marcada', id: 'reunião marcada' },
    { label: 'Proposta Enviada', id: 'proposta enviada' },
    { label: 'Negociação', id: 'negociação' },
    { label: 'Ganho', id: 'ganho' },
    { label: 'Perdido', id: 'perdido' },
  ];

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadData = async () => {
    const data = await service.getOpportunities();
    setOpportunities(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOpenCreate = () => {
    setFormData({
      customer_name: '',
      company: '',
      email: '',
      phone: '',
      origin: 'Instagram',
      service_interest: 'Tráfego Pago',
      stage: 'novo lead',
      estimated_value: 0,
      next_follow_up: new Date().toISOString().split('T')[0],
      notes: ''
    });
    setCurrentOpp(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (opp: Opportunity) => {
    setFormData({
      customer_name: opp.customer_name,
      company: opp.company,
      email: opp.email,
      phone: opp.phone,
      origin: opp.origin,
      service_interest: opp.service_interest,
      stage: opp.stage,
      estimated_value: opp.estimated_value,
      next_follow_up: opp.next_follow_up.split('T')[0],
      notes: opp.notes
    });
    setCurrentOpp(opp);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      if (currentOpp) {
        await service.updateOpportunity(currentOpp.id, formData as any);
        showToast('Oportunidade atualizada!');
      } else {
        await service.createOpportunity(formData as any);
        showToast('Nova oportunidade criada!');
      }
      setIsModalOpen(false);
      loadData();
    } catch (error) {
      showToast('Erro ao salvar no CRM', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!currentOpp) return;
    setFormLoading(true);
    try {
      await service.deleteOpportunity(currentOpp.id);
      showToast('Oportunidade removida!');
      setIsConfirmOpen(false);
      loadData();
    } catch (error) {
      showToast('Erro ao excluir', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdateStage = async (id: string, newStage: any) => {
     try {
       await service.updateOpportunity(id, { stage: newStage });
       loadData();
     } catch (err) {
       showToast('Erro ao mover oportunidade', 'error');
     }
  };

  const handleConvert = async (opp: Opportunity) => {
    setFormLoading(true);
    try {
      await service.createCustomer({
        name: opp.customer_name,
        company: opp.company,
        email: opp.email,
        phone: opp.phone,
        document: '',
        status: 'ativo',
        source: opp.origin as any,
        responsible: 'Vitor',
        notes: `Convertido do CRM. Notas originais: ${opp.notes}`
      });
      await service.updateOpportunity(opp.id, { stage: 'ganho' });
      showToast('Cliente criado!');
      loadData();
    } catch (err) {
      showToast('Erro ao converter', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
       <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-black tracking-tight">CRM</h2>
          <p className="text-zinc-500">Funil de vendas e novas oportunidades.</p>
        </div>
        <Button onClick={handleOpenCreate} className="h-10">
          <Plus size={18} />
          Nova Lead
        </Button>
      </header>

      {loading ? (
        <div className="flex justify-center p-20"><LoadingSpinner size="lg" /></div>
      ) : (
        <div className="flex gap-6 overflow-x-auto pb-6 -mx-4 px-4 sm:mx-0 sm:px-0">
          {stages.map(stage => {
            const stageOpps = opportunities.filter(o => o.stage === stage.id);
            const totalValue = stageOpps.reduce((acc, curr) => acc + curr.estimated_value, 0);

            return (
              <div key={stage.id} className="min-w-[280px] flex-1 flex flex-col gap-4">
                <div className="flex flex-col gap-1 border-b border-zinc-800 pb-3 px-1">
                   <div className="flex items-center justify-between">
                     <h4 className="text-xs font-black uppercase text-zinc-300">{stage.label}</h4>
                     <span className="text-[10px] font-bold text-zinc-500">{stageOpps.length}</span>
                   </div>
                   <p className="text-[10px] font-medium text-emerald-500">R$ {totalValue.toLocaleString('pt-BR')}</p>
                </div>
                <div className="flex flex-col gap-3 min-h-[500px]">
                  {stageOpps.length === 0 && <p className="text-[10px] text-zinc-700 text-center py-10 italic">Nenhuma lead aqui</p>}
                  {stageOpps.map(opp => (
                     <Card key={opp.id} className="p-4 space-y-4 hover:border-zinc-500 transition-all group">
                        <div className="space-y-1">
                          <h5 className="text-sm font-bold text-zinc-100">{opp.customer_name}</h5>
                          <p className="text-[10px] text-zinc-500 font-bold uppercase">{opp.company}</p>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-zinc-600 flex items-center gap-1"><DollarSign size={10} /> R$ {opp.estimated_value.toLocaleString('pt-BR')}</span>
                            <span className="text-[10px] text-zinc-600 flex items-center gap-1"><Calendar size={10} /> {new Date(opp.next_follow_up).toLocaleDateString()}</span>
                          </div>
                          <Badge variant="gray" className="w-fit">{opp.origin}</Badge>
                        </div>
                        <div className="pt-3 border-t border-zinc-800/50 flex items-center justify-between">
                           <div className="flex gap-1">
                             <button onClick={() => handleOpenEdit(opp)} className="p-1.5 text-zinc-600 hover:text-cyan-500 transition-all"><Edit2 size={12} /></button>
                             <button onClick={() => { setCurrentOpp(opp); setIsConfirmOpen(true); }} className="p-1.5 text-zinc-600 hover:text-rose-500 transition-all"><Trash2 size={12} /></button>
                           </div>
                           <div className="flex items-center gap-2">
                             {opp.stage !== 'ganho' && opp.stage !== 'perdido' && (
                               <button onClick={() => handleConvert(opp)} className="text-[10px] font-bold text-emerald-500 hover:underline">
                                <UserPlus size={10} className="inline mr-1" /> Ganho
                               </button>
                             )}
                             <select 
                                value={opp.stage}
                                onChange={(e) => handleUpdateStage(opp.id, e.target.value)}
                                className="bg-zinc-800 text-[10px] font-bold rounded-lg px-2 py-1 outline-none text-zinc-500"
                             >
                               {stages.map(s => (
                                 <option key={s.id} value={s.id}>{s.label}</option>
                               ))}
                             </select>
                           </div>
                        </div>
                     </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

       <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={currentOpp ? 'Editar Lead' : 'Nova Lead'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Nome" required value={formData.customer_name} onChange={e => setFormData({...formData, customer_name: e.target.value})} />
          <Input label="Empresa" required value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Email" type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            <Input label="Telefone" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
             <Select label="Origem" value={formData.origin} onChange={e => setFormData({...formData, origin: e.target.value})} options={[{ label: 'Instagram', value: 'Instagram' }, { label: 'WhatsApp', value: 'WhatsApp' }, { label: 'Tráfego Pago', value: 'tráfego pago' }, { label: 'Indicação', value: 'indicação' }, { label: 'Evento', value: 'evento' }, { label: 'Outro', value: 'outro' }]} />
             <Select label="Interesse" value={formData.service_interest} onChange={e => setFormData({...formData, service_interest: e.target.value})} options={[{ label: 'Tráfego Pago', value: 'Tráfego Pago' }, { label: 'Site', value: 'Site' }, { label: 'Landing Page', value: 'Landing Page' }, { label: 'Automação', value: 'Automação' }, { label: 'Social Media', value: 'Social Media' }]} />
          </div>
          <div className="grid grid-cols-2 gap-4">
             <Input label="Valor Estimado" type="number" required value={formData.estimated_value} onChange={e => setFormData({...formData, estimated_value: Number(e.target.value)})} />
             <Input label="Follow-up" type="date" required value={formData.next_follow_up} onChange={e => setFormData({...formData, next_follow_up: e.target.value})} />
          </div>
          <Select label="Etapa" value={formData.stage} onChange={e => setFormData({...formData, stage: e.target.value as any})} options={stages.map(s => ({ label: s.label, value: s.id }))} />
          <Textarea label="Notas" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
            <Button type="submit" className="flex-1" loading={formLoading}>Salvar</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={isConfirmOpen} onClose={() => setIsConfirmOpen(false)} onConfirm={handleDelete} title="Remover Lead" message="Deseja remover esta oportunidade?" loading={formLoading} />
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
