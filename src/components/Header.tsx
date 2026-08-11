/**
 * Componente Header — Ponto Ligeirinho
 *
 * Cabeçalho do sistema com título em amarelo vibrante
 * e relógio em tempo real (data + hora atualizados a cada segundo).
 */

import { useState, useEffect } from 'react';
import { Clock, Zap } from 'lucide-react';

export default function Header() {
  const [agora, setAgora] = useState(new Date());

  // Atualiza o relógio a cada segundo
  useEffect(() => {
    const intervalo = setInterval(() => {
      setAgora(new Date());
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  // Formata a data em pt-BR
  const dataFormatada = agora.toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Formata o horário com segundos
  const horaFormatada = agora.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  return (
    <header className="relative overflow-hidden rounded-2xl bg-neutral-900 border border-neutral-800 p-6 mb-8">
      {/* Efeito de gradiente decorativo */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Logo e título */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-yellow-400/10 border border-yellow-400/20">
            <Zap className="w-6 h-6 text-yellow-400" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-yellow-400 text-glow-yellow tracking-tight">
              Ponto Ligeirinho
            </h1>
            <p className="text-sm text-neutral-400 mt-0.5">
              Sistema de Registro de Entrada
            </p>
          </div>
        </div>

        {/* Relógio em tempo real */}
        <div className="flex items-center gap-3 bg-neutral-800/60 rounded-xl px-5 py-3 border border-neutral-700/50">
          <Clock className="w-5 h-5 text-yellow-400 animate-pulse-slow" />
          <div className="text-right">
            <p className="text-xl font-mono font-bold text-white tracking-wider">
              {horaFormatada}
            </p>
            <p className="text-xs text-neutral-400 capitalize">
              {dataFormatada}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
