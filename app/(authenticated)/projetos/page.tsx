'use client';

import { useState, useEffect } from 'react';
import { mockService as service } from '@/services/mockService';
import { Project, Customer } from '@/services/interface/types';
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
import { Briefcase, Plus, Search, Edit2, Trash2, Calendar, User } from 'lucide-react';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const [formData, setFormData] = useState(() => ({
    customer_id: '',
    name: '',
    service_type: 'tráfego pago',
    status: 'briefing',
    start_date: new Date().toISOString().split('T')[0],
    deadline: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
    responsible: 'Vitor',
    notes: ''
  }));

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadData = async () => {
    const [p, c] = await Promise.all([service.getProjects(), service.getCustomers()]);
    setProjects(p);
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
      name: '',
      service_type: 'tráfego pago',
      status: 'briefing',
      start_date: new Date().toISOString().split('T')[0],
      deadline: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
      responsible: 'Vitor',
      notes: ''
    });
    setCurrentProject(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (project: Project) => {
    setFormData({
      customer_id: project.customer_id,
      name: project.name,
      service_type: project.service_type,
      status: project.status,
      start_date: project.start_date.split('T')[0],
      deadline: project.deadline.split('T')[0],
      responsible: project.responsible,
      notes: project.notes
    });
    setCurrentProject(project);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      if (currentProject) {
        await service.updateProject(currentProject.id, formData as any);
        showToast('Projeto atualizado!');
      } else {
        await service.createProject(formData as any);
        showToast('Projeto criado!');
      }
      setIsModalOpen(false);
      loadData();
    } catch (error) {
      showToast('Erro ao salvar projeto', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!currentProject) return;
    setFormLoading(true);
    try {
      await service.deleteProject(currentProject.id);
      showToast('Projeto excluído!');
      setIsConfirmOpen(false);
      loadData();
    } catch (error) {
      showToast('Erro ao excluir projeto', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const filteredProjects = projects.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
       <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-black tracking-tight">Projetos</h2>
          <p className="text-zinc-500">Gestão de entregáveis e serviços ativos.</p>
        </div>
        <Button onClick={handleOpenCreate} className="h-12 px-6">
          <Plus size={20} />
          Novo Projeto
        </Button>
      </header>

      <Card className="p-4 bg-zinc-900/30">
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Buscar projeto..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </Card>

      {loading ? (
        <div className="flex justify-center p-20"><LoadingSpinner size="lg" /></div>
      ) : filteredProjects.length === 0 ? (
        <EmptyState icon={Briefcase} title="Nenhum projeto" description="Inicie um novo projeto para gerenciar suas entregas." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map(project => {
            const customer = customers.find(c => c.id === project.customer_id);
            return (
              <Card key={project.id} className="group hover:border-cyan-500/20 transition-all">
                <div className="p-6 space-y-4">
                   <div className="flex items-start justify-between">
                      <Badge variant={project.status === 'ativo' ? 'green' : project.status === 'briefing' ? 'cyan' : 'gray'}>
                        {project.status}
                      </Badge>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                         <button onClick={() => handleOpenEdit(project)} className="p-1.5 text-zinc-500 hover:text-cyan-500"><Edit2 size={16} /></button>
                         <button onClick={() => { setCurrentProject(project); setIsConfirmOpen(true); }} className="p-1.5 text-zinc-500 hover:text-rose-500"><Trash2 size={16} /></button>
                      </div>
                   </div>
                   <div className="space-y-1">
                      <h3 className="text-lg font-bold text-zinc-100">{project.name}</h3>
                      <p className="text-xs text-zinc-500 uppercase font-black tracking-tight">{customer?.name || 'Cliente Desconhecido'}</p>
                   </div>
                   <div className="grid grid-cols-2 gap-4 py-2">
                      <div className="space-y-1">
                         <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">Início</p>
                         <p className="text-xs text-zinc-300 font-medium">{new Date(project.start_date).toLocaleDateString()}</p>
                      </div>
                      <div className="space-y-1">
                         <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">Prazo</p>
                         <p className="text-xs font-medium text-amber-500">{new Date(project.deadline).toLocaleDateString()}</p>
                      </div>
                   </div>
                </div>
                <div className="px-6 py-4 bg-zinc-900/40 border-t border-zinc-800 flex items-center justify-between text-xs font-bold uppercase tracking-tighter text-zinc-500">
                   <span className="flex items-center gap-2"><User size={12} className="text-cyan-500" /> {project.responsible}</span>
                   <span className="text-zinc-600">{project.service_type}</span>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Gerenciar Projeto">
        <form onSubmit={handleSubmit} className="space-y-4">
           <Input label="Título do Projeto" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
           <Select 
            label="Cliente" 
            required 
            value={formData.customer_id} 
            onChange={e => setFormData({...formData, customer_id: e.target.value})}
            options={customers.map(c => ({ label: c.name, value: c.id }))}
          />
           <div className="grid grid-cols-2 gap-4">
             <Select 
              label="Tipo de Serviço" 
              value={formData.service_type} 
              onChange={e => setFormData({...formData, service_type: e.target.value as any})}
              options={[
                { label: 'Tráfego Pago', value: 'tráfego pago' },
                { label: 'Site', value: 'site' },
                { label: 'Landing Page', value: 'landing page' },
                { label: 'Sociedade Médica', value: 'sociedade médica' },
                { label: 'Automação', value: 'automação' },
                { label: 'Social Media', value: 'social media' },
                { label: 'Consultoria', value: 'consultoria' },
                { label: 'Outro', value: 'outro' },
              ]}
            />
             <Select 
              label="Status" 
              value={formData.status} 
              onChange={e => setFormData({...formData, status: e.target.value as any})}
              options={[
                { label: 'Briefing', value: 'briefing' },
                { label: 'Em Produção', value: 'em produção' },
                { label: 'Aguardando Cliente', value: 'aguardando cliente' },
                { label: 'Ativo', value: 'ativo' },
                { label: 'Pausado', value: 'pausado' },
                { label: 'Finalizado', value: 'finalizado' },
              ]}
            />
           </div>
           <div className="grid grid-cols-2 gap-4">
              <Input label="Início" type="date" required value={formData.start_date} onChange={e => setFormData({...formData, start_date: e.target.value})} />
              <Input label="Deadline" type="date" required value={formData.deadline} onChange={e => setFormData({...formData, deadline: e.target.value})} />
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
          <Textarea label="Notas do Projeto" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
            <Button type="submit" className="flex-1" loading={formLoading}>Salvar</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={isConfirmOpen} onClose={() => setIsConfirmOpen(false)} onConfirm={handleDelete} title="Excluir Projeto" message="Isto removerá o projeto permanentemente." loading={formLoading} />
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
