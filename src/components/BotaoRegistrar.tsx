/**
 * Componente BotaoRegistrar — Ponto Ligeirinho
 *
 * Botão principal "Registrar Chegada" com estilo amarelo destacado.
 * Inclui ícone, animação hover e efeito de brilho.
 */

import { UserPlus } from 'lucide-react';

interface BotaoRegistrarProps {
  onClick: () => void;
}

export default function BotaoRegistrar({ onClick }: BotaoRegistrarProps) {
  return (
    <div className="flex justify-center mb-8">
      <button
        onClick={onClick}
        className="group relative flex items-center gap-3 px-8 py-4 bg-yellow-400 text-neutral-900 
                   font-bold text-lg rounded-2xl shadow-lg
                   hover:bg-yellow-300 hover:shadow-yellow-400/25 hover:shadow-2xl
                   active:scale-[0.98] active:bg-yellow-500
                   transition-all duration-200 ease-out
                   glow-yellow hover:glow-yellow-strong"
      >
        {/* Ícone com animação */}
        <UserPlus className="w-6 h-6 transition-transform duration-200 group-hover:scale-110" />
        <span>Registrar Chegada</span>

        {/* Indicador de ação (pulsante) */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-300 opacity-75" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-yellow-400 border-2 border-neutral-900" />
        </span>
      </button>
    </div>
  );
}
