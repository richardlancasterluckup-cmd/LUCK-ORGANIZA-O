'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/components/ui/core';
import { 
  LayoutDashboard, 
  Users, 
  CheckSquare, 
  Briefcase, 
  Target, 
  CreditCard, 
  TrendingUp, 
  Settings, 
  LogOut 
} from 'lucide-react';

const MENU_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Clientes', href: '/clientes', icon: Users },
  { label: 'Tarefas', href: '/tarefas', icon: CheckSquare },
  { label: 'Projetos', href: '/projetos', icon: Briefcase },
  { label: 'CRM', href: '/crm', icon: Target },
  { label: 'Assinaturas', href: '/assinaturas', icon: CreditCard },
  { label: 'Pagamentos', href: '/pagamentos', icon: TrendingUp },
  { label: 'Ajustes', href: '/configuracoes', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { logout, session } = useAuth();

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-zinc-950 border-r border-zinc-900 min-h-screen fixed left-0 top-0 z-40">
      <div className="p-6">
        <h1 className="text-xl font-black text-cyan-500 tracking-tighter uppercase italic">
          Luck Up
        </h1>
        <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">
          Organização
        </p>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group',
                isActive 
                  ? 'bg-cyan-500/10 text-cyan-500' 
                  : 'text-zinc-500 hover:text-zinc-200 hover:bg-zinc-900'
              )}
            >
              <Icon size={20} className={cn('transition-transform', isActive && 'scale-110')} />
              {item.label}
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-900 mt-auto">
        <div className="bg-zinc-900/50 rounded-2xl p-4 mb-4">
          <p className="text-xs font-medium text-zinc-400">Logado como</p>
          <p className="text-sm font-bold text-zinc-100 truncate">{session?.name}</p>
          <p className="text-[10px] text-zinc-500 truncate">{session?.email}</p>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-rose-500 hover:bg-rose-500/10 transition-all"
        >
          <LogOut size={20} />
          Sair do Sistema
        </button>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-1 left-1 right-1 bg-zinc-950/80 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-2 flex items-center justify-around z-40">
      {MENU_ITEMS.slice(0, 5).map((item) => {
        const Icon = item.icon;
        const isActive = pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] font-bold transition-all min-w-[56px]',
              isActive ? 'text-cyan-500' : 'text-zinc-500'
            )}
          >
            <Icon size={20} className={cn(isActive && 'scale-110 drop-shadow-[0_0_4px_rgba(6,182,212,0.3)]')} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
