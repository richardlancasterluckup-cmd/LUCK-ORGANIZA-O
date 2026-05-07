'use client';

import { useState, useEffect } from 'react';
import { mockService as service } from '@/services/mockService';
import { Task, Customer } from '@/services/interface/types';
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
import { CheckSquare, Plus, Search, Edit2, Trash2, LayoutGrid, List, AlertCircle, Clock } from 'lucide-react';

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('kanban');
  
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    customer_id: '',
    assigned_to: 'Vitor',
    priority: 'média',
    status: 'pendente',
    due_date: new Date().toISOString().split('T')[0]
  });

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadData = async () => {
    const [t, c] = await Promise.all([service.getTasks(), service.getCustomers()]);
    setTasks(t);
    setCustomers(c);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOpenCreate = () => {
    setFormData({
      title: '',
      description: '',
      customer_id: '',
      assigned_to: 'Vitor',
      priority: 'média',
      status: 'pendente',
      due_date: new Date().toISOString().split('T')[0]
    });
    setCurrentTask(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (task: Task) => {
    setFormData({
      title: task.title,
      description: task.description,
      customer_id: task.customer_id || '',
      assigned_to: task.assigned_to,
      priority: task.priority,
      status: task.status,
      due_date: task.due_date.split('T')[0]
    });
    setCurrentTask(task);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      if (currentTask) {
        await service.updateTask(currentTask.id, formData as any);
        showToast('Tarefa atualizada!');
      } else {
        await service.createTask(formData as any);
        showToast('Tarefa criada!');
      }
      setIsModalOpen(false);
      loadData();
    } catch (error) {
      showToast('Erro ao salvar tarefa', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!currentTask) return;
    setFormLoading(true);
    try {
      await service.deleteTask(currentTask.id);
      showToast('Tarefa excluída!');
      setIsConfirmOpen(false);
      loadData();
    } catch (error) {
      showToast('Erro ao excluir tarefa', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdateStatus = async (id: string, newStatus: any) => {
     try {
       await service.updateTask(id, { status: newStatus });
       loadData();
     } catch (err) {
       showToast('Erro ao atualizar status', 'error');
     }
  };

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || 
                         t.description.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === 'all' || t.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || t.priority === filterPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const columns = [
    { label: 'Pendente', id: 'pendente', color: 'border-zinc-800' },
    { label: 'Andamento', id: 'em andamento', color: 'border-cyan-500/50' },
    { label: 'Aguardando', id: 'aguardando cliente', color: 'border-amber-500/50' },
    { label: 'Concluída', id: 'concluída', color: 'border-emerald-500/50' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-black tracking-tight">Tarefas</h2>
          <p className="text-zinc-500">Fluxo operacional e produtividade da agência.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="flex p-1 bg-zinc-900 rounded-xl border border-zinc-800">
              <button 
                onClick={() => setViewMode('list')}
                className={cn('p-2 rounded-lg transition-all', viewMode === 'list' ? 'bg-zinc-800 text-cyan-500 shadow-lg' : 'text-zinc-500 hover:text-zinc-300')}
              >
                <List size={18} />
              </button>
              <button 
                onClick={() => setViewMode('kanban')}
                className={cn('p-2 rounded-lg transition-all', viewMode === 'kanban' ? 'bg-zinc-800 text-cyan-500 shadow-lg' : 'text-zinc-500 hover:text-zinc-300')}
              >
                <LayoutGrid size={18} />
              </button>
           </div>
           <Button onClick={handleOpenCreate} className="h-10">
            <Plus size={18} />
            Nova Tarefa
          </Button>
        </div>
      </header>

      {/* Busca e Filtros */}
       <Card className="p-4 flex flex-col sm:flex-row gap-4 items-center bg-zinc-900/30">
        <div className="relative flex-1 w-full">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Buscar tarefa..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full sm:w-36 h-9"
            options={[
              { label: 'Todos Status', value: 'all' },
              { label: 'Pendente', value: 'pendente' },
              { label: 'Andamento', value: 'em andamento' },
              { label: 'Aguardando', value: 'aguardando cliente' },
              { label: 'Concluída', value: 'concluída' },
            ]}
          />
          <Select 
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="w-full sm:w-36 h-9"
            options={[
              { label: 'Prioridades', value: 'all' },
              { label: 'Urgente', value: 'urgente' },
              { label: 'Alta', value: 'alta' },
              { label: 'Média', value: 'média' },
              { label: 'Baixa', value: 'baixa' },
            ]}
          />
        </div>
      </Card>

      {loading ? (
        <div className="flex justify-center p-20"><LoadingSpinner size="lg" /></div>
      ) : filteredTasks.length === 0 ? (
        <EmptyState icon={CheckSquare} title="Sem tarefas" description="Tudo em dia por aqui (ou tente mudar os filtros)." />
      ) : viewMode === 'list' ? (
        <div className="space-y-3">
          {filteredTasks.map(task => (
             <TaskCard key={task.id} task={task} customers={customers} onEdit={handleOpenEdit} onDelete={(t) => { setCurrentTask(t); setIsConfirmOpen(true); }} onStatusChange={handleUpdateStatus} />
          ))}
        </div>
      ) : (
        <div className="flex gap-6 overflow-x-auto pb-6 -mx-4 px-4 sm:mx-0 sm:px-0">
          {columns.map(col => (
            <div key={col.id} className="min-w-[300px] flex-1 flex flex-col gap-4">
               <div className={cn('flex items-center justify-between border-b-2 pb-2 px-1', col.color)}>
                  <h4 className="text-sm font-black uppercase text-zinc-300 tracking-tight">{col.label}</h4>
                  <Badge variant="gray">{filteredTasks.filter(t => t.status === col.id).length}</Badge>
               </div>
               <div className="flex flex-col gap-3 min-h-[500px]">
                  {filteredTasks.filter(t => t.status === col.id).map(task => (
                    <TaskCard key={task.id} task={task} customers={customers} isKanban onEdit={handleOpenEdit} onDelete={(t) => { setCurrentTask(t); setIsConfirmOpen(true); }} onStatusChange={handleUpdateStatus} />
                  ))}
               </div>
            </div>
          ))}
        </div>
      )}

       {/* Modal CRUD */}
       <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={currentTask ? 'Editar Tarefa' : 'Nova Tarefa'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Título da Tarefa" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
          <Textarea label="Descrição" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
          
          <div className="grid grid-cols-2 gap-4">
            <Select 
              label="Cliente (Opcional)" 
              value={formData.customer_id} 
              onChange={e => setFormData({...formData, customer_id: e.target.value})}
              options={[
                { label: 'Sem cliente vinculado', value: '' },
                ...customers.map(c => ({ label: c.name, value: c.id }))
              ]}
            />
            <Input 
              label="Prazo Final" 
              type="date" 
              required 
              value={formData.due_date} 
              onChange={e => setFormData({...formData, due_date: e.target.value})} 
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Select 
              label="Prioridade" 
              value={formData.priority} 
              onChange={e => setFormData({...formData, priority: e.target.value as any})}
              options={[
                { label: 'Baixa', value: 'baixa' },
                { label: 'Média', value: 'média' },
                { label: 'Alta', value: 'alta' },
                { label: 'Urgente', value: 'urgente' },
              ]}
            />
             <Select 
              label="Responsável" 
              value={formData.assigned_to} 
              onChange={e => setFormData({...formData, assigned_to: e.target.value})}
              options={[
                { label: 'Vitor', value: 'Vitor' },
                { label: 'Jonathan', value: 'Jonathan' },
                { label: 'Richard', value: 'Richard' },
                { label: 'Carlos', value: 'Carlos' },
              ]}
            />
          </div>

           <Select 
            label="Status Atual" 
            value={formData.status} 
            onChange={e => setFormData({...formData, status: e.target.value as any})}
            options={[
              { label: 'Pendente', value: 'pendente' },
              { label: 'Em Andamento', value: 'em andamento' },
              { label: 'Aguardando Cliente', value: 'aguardando cliente' },
              { label: 'Concluída', value: 'concluída' },
              { label: 'Cancelada', value: 'cancelada' },
            ]}
          />

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
            <Button type="submit" className="flex-1" loading={formLoading}>Salvar Tarefa</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleDelete}
        title="Excluir Tarefa"
        message="Tem certeza que deseja remover esta tarefa? Esta ação não pode ser desfeita."
        loading={formLoading}
      />

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}

function TaskCard({ task, customers, isKanban, onEdit, onDelete, onStatusChange }: { task: Task; customers: Customer[]; isKanban?: boolean; onEdit: (t: Task) => void; onDelete: (t: Task) => void; onStatusChange: (id: string, s: any) => void }) {
  const customer = customers.find(c => c.id === task.customer_id);
  const isOverdue = new Date(task.due_date) < new Date() && task.status !== 'concluída';

  return (
    <Card className={cn(
      'p-4 transition-all hover:scale-[1.01] hover:shadow-xl group',
      isOverdue ? 'border-rose-500/30' : 'border-zinc-800/50'
    )}>
       <div className="flex items-start justify-between gap-4">
          <div className="space-y-1 flex-1">
            <div className="flex items-center gap-2">
              <Badge variant={task.priority === 'urgente' ? 'red' : task.priority === 'alta' ? 'yellow' : 'gray'}>
                {task.priority}
              </Badge>
              {isOverdue && <span className="flex items-center gap-1 text-[10px] font-black text-rose-500 uppercase"><AlertCircle size={10} /> Atrasada</span>}
            </div>
            <h5 className="font-bold text-zinc-100 text-sm">{task.title}</h5>
            <p className="text-xs text-zinc-500 line-clamp-2">{task.description}</p>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
             <button onClick={() => onEdit(task)} className="p-1.5 text-zinc-500 hover:text-cyan-500"><Edit2 size={14} /></button>
             <button onClick={() => onDelete(task)} className="p-1.5 text-zinc-500 hover:text-rose-500"><Trash2 size={14} /></button>
          </div>
       </div>

       <div className="mt-4 pt-4 border-t border-zinc-800 flex items-center justify-between">
          <div className="flex flex-col gap-0.5">
            {customer && <p className="text-[10px] items-center gap-1 font-bold text-cyan-500 uppercase truncate max-w-[120px]">{customer.name}</p>}
            <p className="text-[10px] text-zinc-600 font-medium flex items-center gap-1">
              <Clock size={10} /> {new Date(task.due_date).toLocaleDateString()}
            </p>
          </div>
          
          <select 
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value)}
            className="bg-zinc-800/50 text-[10px] font-bold uppercase rounded-full px-2 py-1 outline-none border-none text-zinc-400 hover:text-zinc-200 cursor-pointer"
          >
            <option value="pendente">Pendente</option>
            <option value="em andamento">Andamento</option>
            <option value="aguardando cliente">Aguardando</option>
            <option value="concluída">Concluída</option>
          </select>
       </div>
    </Card>
  );
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(' ');
}
