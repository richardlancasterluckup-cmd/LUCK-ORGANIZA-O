'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button, Input, Card } from '@/components/ui/core';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Mock login accept everything
      await login(email || 'admin@luckup.com', 'Admin Luck Up');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/10 via-zinc-950 to-zinc-950">
      <div className="w-full max-w-sm space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">
            Luck Up
          </h1>
          <p className="text-zinc-500 text-sm font-medium uppercase tracking-widest">
            Organização & Gestão
          </p>
        </div>

        <Card className="p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-zinc-100">Bem-vindo</h2>
            <p className="text-zinc-500 text-sm">Acesse sua conta para gerenciar sua agência.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input 
              label="Email" 
              type="email" 
              placeholder="seu@email.com" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input 
              label="Senha" 
              type="password" 
              placeholder="••••••••" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button type="submit" className="w-full" size="lg" loading={isLoading}>
              Entrar no Sistema
            </Button>
          </form>

          <p className="text-[10px] text-zinc-600 text-center uppercase tracking-tight">
            © 2024 Luck Up - Todos os direitos reservados
          </p>
        </Card>
      </div>
    </div>
  );
}
