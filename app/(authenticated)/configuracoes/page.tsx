'use client';

import { useState } from 'react';
import { mockService as service } from '@/services/mockService';
import { 
  Card, 
  Button, 
  Input, 
  Toast,
  ConfirmDialog,
  LoadingSpinner,
  Badge
} from '@/components/ui/core';
import { Settings, Database, RefreshCcw, LogOut, Info, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

export default function ConfigPage() {
  const { logout, session } = useAuth();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [isResetOpen, setIsResetOpen] = useState(false);
  const [isSeedOpen, setIsSeedOpen] = useState(false);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleReset = async () => {
    setLoading(true);
    try {
      await service.reset();
      showToast('Dados limpos com sucesso!');
      setTimeout(() => window.location.reload(), 1000);
    } catch (err) {
      showToast('Erro ao resetar', 'error');
    } finally {
      setLoading(false);
      setIsResetOpen(false);
    }
  };

  const handleSeed = async () => {
    setLoading(true);
    try {
      await service.seed();
      showToast('Dados populados com sucesso!');
      setTimeout(() => window.location.reload(), 1000);
    } catch (err) {
      showToast('Erro ao popular', 'error');
    } finally {
      setLoading(false);
      setIsSeedOpen(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <header className="flex flex-col gap-2">
        <h2 className="text-3xl font-black tracking-tight">Configurações</h2>
        <p className="text-zinc-500">Dados da empresa e gerenciamento do sistema.</p>
      </header>

      <div className="grid gap-6">
        {/* Dados da Empresa */}
        <section className="space-y-4">
           <div className="flex items-center gap-2 px-1">
             <Settings size={18} className="text-cyan-500" />
             <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Perfil da Agência</h3>
           </div>
           <Card className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-zinc-900/30">
              <Input label="Nome da Empresa" defaultValue="Luck Up Organização" readOnly />
              <Input label="Domínio / URL" defaultValue="luckup.com.br" readOnly />
              <Input label="Email Administrativo" defaultValue="contato@luckup.com" readOnly />
              <div className="space-y-1">
                 <label className="text-xs font-medium text-zinc-400">Responsável Atual</label>
                 <div className="p-2.5 bg-zinc-950 border border-zinc-800 rounded-lg text-sm text-zinc-100 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-500 flex items-center justify-center text-[10px] font-black uppercase">
                       {session?.name?.charAt(0)}
                    </div>
                    {session?.name}
                 </div>
              </div>
           </Card>
        </section>

        {/* Equipe MOCK */}
        <section className="space-y-4">
           <div className="flex items-center gap-2 px-1">
             <Info size={18} className="text-amber-500" />
             <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Equipe Operacional (Mock)</h3>
           </div>
           <Card className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 bg-zinc-900/20">
              {['Vitor', 'Jonathan', 'Richard', 'Carlos'].map(name => (
                <div key={name} className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-300">
                     {name.charAt(0)}
                   </div>
                   <span className="text-xs font-bold text-zinc-200">{name}</span>
                </div>
              ))}
           </Card>
        </section>

        {/* Gerenciamento de Dados */}
        <section className="space-y-4">
           <div className="flex items-center gap-2 px-1">
             <Database size={18} className="text-emerald-500" />
             <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Dados Locais (Storage)</h3>
           </div>
           <Card className="p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-rose-500/5 border border-rose-500/10 rounded-xl">
                 <div className="space-y-1">
                    <p className="text-sm font-bold text-zinc-100 flex items-center gap-2">
                       <Database size={16} className="text-rose-500" /> Zerar Registros
                    </p>
                    <p className="text-xs text-zinc-500 max-w-sm">
                      Remove todos os clientes, tarefas e pagamentos salvos neste navegador. Esta ação não pode ser revertida.
                    </p>
                 </div>
                 <Button variant="danger" size="sm" onClick={() => setIsResetOpen(true)}>Limpar Tudo</Button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-xl">
                 <div className="space-y-1">
                    <p className="text-sm font-bold text-zinc-100 flex items-center gap-2">
                       <RefreshCcw size={16} className="text-cyan-500" /> Popular Demonstração
                    </p>
                    <p className="text-xs text-zinc-500 max-w-sm">
                      Carrega a base inicial de testes com clientes reais mockados para demonstrar o potencial do CRM.
                    </p>
                 </div>
                 <Button variant="outline" size="sm" onClick={() => setIsSeedOpen(true)}>Seed Data</Button>
              </div>
           </Card>
        </section>
        
        {/* Conexão Supabase Stub */}
        <section className="space-y-4">
           <div className="flex items-center gap-2 px-1">
             <ShieldCheck size={18} className="text-purple-500" />
             <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Infraestrutura Futura</h3>
           </div>
           <Card className="p-6 flex items-center justify-between opacity-50 grayscale">
              <div className="space-y-1">
                <p className="text-sm font-bold text-zinc-200">Supabase Cloud Sync</p>
                <p className="text-xs text-zinc-500 italic">Arquitetura preparada para sincronização em nuvem.</p>
              </div>
              <Badge variant="purple">Brevemente</Badge>
           </Card>
        </section>

        <Button variant="ghost" className="w-fit text-rose-500 font-bold gap-2 mt-4" onClick={logout}>
          <LogOut size={18} /> Sair do Painel
        </Button>
      </div>

      <ConfirmDialog 
        isOpen={isResetOpen} 
        onClose={() => setIsResetOpen(false)} 
        onConfirm={handleReset} 
        title="Limpar Banco Local" 
        message="Tem certeza que deseja apagar todos os dados mockados no seu localStorage?"
        loading={loading}
      />

       <ConfirmDialog 
        isOpen={isSeedOpen} 
        onClose={() => setIsSeedOpen(false)} 
        onConfirm={handleSeed} 
        title="Popular Demo" 
        message="Isto irá sobrescrever ou adicionar novos dados de exemplo à sua base atual."
        loading={loading}
      />

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
