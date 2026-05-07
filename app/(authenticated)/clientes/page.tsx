'use client';

import { useState, useEffect } from 'react';
import { mockService as service } from '@/services/mockService';
import { Customer, Project, Task, Payment } from '@/services/interface/types';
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
import { Users, Plus, Search, Edit2, Trash2, ExternalLink, Mail, Phone, Briefcase, CheckSquare, TrendingUp } from 'lucide-react';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  
  const [currentCustomer, setCurrentCustomer] = useState<Customer | null>(null);
  const [selectedDetails, setSelectedDetails] = useState<{
    projects: Project[];
    tasks: Task[];
    payments: Payment[];
  } | null>(null);

  const [formLoading, setFormLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    document: '',
    status: 'lead',
    source: 'Instagram',
    responsible: 'Vitor',
    notes: ''
  });

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadCustomers = async () => {
    const data = await service.getCustomers();
    setCustomers(data);
    setLoading(false);
  };

  useEffect(() => {
    loadCustomers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOpenCreate = () => {
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      document: '',
      status: 'lead',
      source: 'Instagram',
      responsible: 'Vitor',
      notes: ''
    });
    setCurrentCustomer(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (customer: Customer) => {
    setFormData({
      name: customer.name,
      company: customer.company,
      email: customer.email,
      phone: customer.phone,
      document: customer.document,
      status: customer.status,
      source: customer.source,
      responsible: customer.responsible,
      notes: customer.notes
    });
    setCurrentCustomer(customer);
    setIsModalOpen(true);
  };

  const handleOpenView = async (customer: Customer) => {
    setLoading(true);
    const [projects, tasks, payments] = await Promise.all([
      service.getProjects().then(res => res.filter(p => p.customer_id === customer.id)),
      service.getTasks().then(res => res.filter(t => t.customer_id === customer.id)),
      service.getPayments().then(res => res.filter(p => p.customer_id === customer.id))
    ]);
    setSelectedDetails({ projects, tasks, payments });
    setCurrentCustomer(customer);
    setIsViewModalOpen(true);
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      if (currentCustomer) {
        await service.updateCustomer(currentCustomer.id, formData as any);
        showToast('Cliente atualizado com sucesso!');
      } else {
        await service.createCustomer(formData as any);
        showToast('Cliente cadastrado com sucesso!');
      }
      setIsModalOpen(false);
      loadCustomers();
    } catch (error) {
      showToast('Erro ao salvar cliente', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!currentCustomer) return;
    setFormLoading(true);
    try {
      await service.deleteCustomer(currentCustomer.id);
      showToast('Cliente removido com sucesso!');
      setIsConfirmOpen(false);
      loadCustomers();
    } catch (error) {
      showToast('Erro ao excluir cliente', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const filteredCustomers = customers.filter(c => {
    const matchesSearch = 
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search);
    
    const matchesStatus = filterStatus === 'all' || c.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-black tracking-tight">Clientes</h2>
          <p className="text-zinc-500">Gerencie a base de contatos e parceiros da Luck Up.</p>
        </div>
        <Button onClick={handleOpenCreate} className="h-12 px-6">
          <Plus size={20} />
          Novo Cliente
        </Button>
      </header>

      {/* Filtros e Busca */}
      <Card className="p-4 flex flex-col sm:flex-row gap-4 items-center bg-zinc-900/30">
        <div className="relative flex-1 w-full">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Buscar por nome, empresa or contato..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full sm:w-40"
            options={[
              { label: 'Todos Status', value: 'all' },
              { label: 'Ativos', value: 'ativo' },
              { label: 'Inativos', value: 'inativo' },
              { label: 'Leads', value: 'lead' },
              { label: 'Prospects', value: 'prospect' },
            ]}
          />
        </div>
      </Card>

      {loading ? (
        <div className="flex justify-center p-20"><LoadingSpinner size="lg" /></div>
      ) : filteredCustomers.length === 0 ? (
        <EmptyState 
          icon={Users} 
          title="Nenhum cliente encontrado" 
          description="Ajuste os filtros ou cadastre um novo cliente para começar." 
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCustomers.map(customer => (
            <Card key={customer.id} className="group hover:border-cyan-500/30 transition-all duration-300">
               {/* Badge de Status */}
               <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <Badge variant={customer.status === 'ativo' ? 'green' : customer.status === 'lead' ? 'cyan' : 'gray'}>
                      {customer.status}
                    </Badge>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleOpenEdit(customer)} className="p-2 text-zinc-500 hover:text-cyan-500 hover:bg-cyan-500/10 rounded-lg transition-all">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => { setCurrentCustomer(customer); setIsConfirmOpen(true); }} className="p-2 text-zinc-500 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div onClick={() => handleOpenView(customer)} className="cursor-pointer space-y-1">
                    <h3 className="text-xl font-bold text-zinc-100 group-hover:text-cyan-400 transition-colors">{customer.name}</h3>
                    <p className="text-sm text-zinc-500 font-medium">{customer.company}</p>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <Mail size={12} />
                      <span className="truncate">{customer.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <Phone size={12} />
                      <span>{customer.phone}</span>
                    </div>
                  </div>
               </div>

               <div className="px-6 py-4 border-t border-zinc-800/50 flex items-center justify-between bg-zinc-900/20">
                  <span className="text-[10px] uppercase font-bold text-zinc-600">Origem: {customer.source}</span>
                  <button onClick={() => handleOpenView(customer)} className="text-xs font-bold text-cyan-500 flex items-center gap-1 hover:underline">
                    Ver Detalhes
                    <ExternalLink size={12} />
                  </button>
               </div>
            </Card>
          ))}
        </div>
      )}

      {/* Modal Cadastro/Edição */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={currentCustomer ? 'Editar Cliente' : 'Novo Cliente'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Nome Completo" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            <Input label="Empresa" required value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Email" type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            <Input label="Telefone" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
          </div>
          <Input label="CPF/CNPJ" value={formData.document} onChange={e => setFormData({...formData, document: e.target.value})} />
          
          <div className="grid grid-cols-2 gap-4">
            <Select 
              label="Status" 
              value={formData.status} 
              onChange={e => setFormData({...formData, status: e.target.value as any})}
              options={[
                { label: 'Ativo', value: 'ativo' },
                { label: 'Inativo', value: 'inativo' },
                { label: 'Lead', value: 'lead' },
                { label: 'Prospect', value: 'prospect' },
              ]}
            />
             <Select 
              label="Origem" 
              value={formData.source} 
              onChange={e => setFormData({...formData, source: e.target.value as any})}
              options={[
                { label: 'Instagram', value: 'Instagram' },
                { label: 'WhatsApp', value: 'WhatsApp' },
                { label: 'Tráfego Pago', value: 'tráfego pago' },
                { label: 'Indicação', value: 'indicação' },
                { label: 'Evento', value: 'evento' },
                { label: 'Outro', value: 'outro' },
              ]}
            />
          </div>

          <Select 
            label="Responsável" 
            value={formData.responsible} 
            onChange={e => setFormData({...formData, responsible: e.target.value})}
            options={[
              { label: 'Vitor', value: 'Vitor' },
              { label: 'Jonathan', value: 'Jonathan' },
              { label: 'Richard', value: 'Richard' },
              { label: 'Carlos', value: 'Carlos' },
            ]}
          />

          <Textarea label="Observações" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
            <Button type="submit" className="flex-1" loading={formLoading}>Salvar Cliente</Button>
          </div>
        </form>
      </Modal>

      {/* Modal Visualização Detalhada */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title={`Detalhes: ${currentCustomer?.name}`}
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6 bg-zinc-900/50 p-4 rounded-xl">
             <div>
               <p className="text-[10px] uppercase font-bold text-zinc-500 mb-1">Contato</p>
               <p className="text-sm font-medium">{currentCustomer?.email}</p>
               <p className="text-sm font-medium">{currentCustomer?.phone}</p>
             </div>
             <div>
               <p className="text-[10px] uppercase font-bold text-zinc-500 mb-1">Empresa</p>
               <p className="text-sm font-medium">{currentCustomer?.company}</p>
               <p className="text-sm font-medium">{currentCustomer?.document || 'Sem documento'}</p>
             </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
              <Briefcase size={16} className="text-cyan-500" />
              <h4 className="text-sm font-bold uppercase tracking-wider">Projetos ({selectedDetails?.projects.length})</h4>
            </div>
            <div className="space-y-2">
              {selectedDetails?.projects.length === 0 && <p className="text-xs text-zinc-500 py-2">Nenhum projeto vinculado.</p>}
              {selectedDetails?.projects.map(p => (
                <div key={p.id} className="p-3 rounded-lg bg-zinc-900/30 border border-zinc-800 flex justify-between items-center">
                  <span className="text-xs font-medium">{p.name}</span>
                  <Badge variant={p.status === 'ativo' ? 'green' : 'gray'}>{p.status}</Badge>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
              <CheckSquare size={16} className="text-amber-500" />
              <h4 className="text-sm font-bold uppercase tracking-wider">Tarefas ({selectedDetails?.tasks.length})</h4>
            </div>
            <div className="space-y-2">
              {selectedDetails?.tasks.length === 0 && <p className="text-xs text-zinc-500 py-2">Nenhuma tarefa vinculada.</p>}
              {selectedDetails?.tasks.map(t => (
                <div key={t.id} className="p-3 rounded-lg bg-zinc-900/30 border border-zinc-800 flex justify-between items-center">
                  <span className="text-xs font-medium">{t.title}</span>
                  <Badge variant={t.status === 'concluída' ? 'green' : 'gray'}>{t.status}</Badge>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
              <TrendingUp size={16} className="text-emerald-500" />
              <h4 className="text-sm font-bold uppercase tracking-wider">Pagamentos ({selectedDetails?.payments.length})</h4>
            </div>
            <div className="space-y-2">
              {selectedDetails?.payments.length === 0 && <p className="text-xs text-zinc-500 py-2">Nenhum pagamento registrado.</p>}
              {selectedDetails?.payments.map(pay => (
                <div key={pay.id} className="p-3 rounded-lg bg-zinc-900/30 border border-zinc-800 flex justify-between items-center">
                  <span className="text-xs font-medium">R$ {pay.amount.toLocaleString('pt-BR')}</span>
                  <Badge variant={pay.status === 'pago' ? 'green' : 'red'}>{pay.status}</Badge>
                </div>
              ))}
            </div>
          </div>

          {currentCustomer?.notes && (
            <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-900">
               <p className="text-[10px] uppercase font-bold text-zinc-600 mb-2">Notas Internas</p>
               <p className="text-xs text-zinc-400 italic line-height-relaxed">{currentCustomer.notes}</p>
            </div>
          )}

          <Button variant="outline" className="w-full mt-4" onClick={() => setIsViewModalOpen(false)}>Fechar Detalhes</Button>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleDelete}
        title="Excluir Cliente"
        message="Tem certeza que deseja remover este cliente? Todos os vínculos serão mantidos, mas o cliente será inacessível."
        loading={formLoading}
      />

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
