/**
 * Componente ListaRegistros — Ponto Ligeirinho
 *
 * Painel que exibe os registros de ponto de um dia selecionado.
 * Mostra nome do funcionário, horário de chegada e se trouxe comida.
 * Inclui estados de carregamento e vazio com design consistente.
 */

import { Clock, UtensilsCrossed, CalendarDays, Loader2, UserCheck } from 'lucide-react';
import type { Registro } from '../types';

interface ListaRegistrosProps {
  registros: Registro[];
  carregando: boolean;
  diaSelecionado: string | null;
}

/**
 * Formata data YYYY-MM-DD para DD/MM/AAAA (exibição pt-BR).
 */
function formatarDataExibicao(data: string): string {
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano}`;
}

export default function ListaRegistros({
  registros,
  carregando,
  diaSelecionado,
}: ListaRegistrosProps) {
  // Se nenhum dia foi selecionado, mostra instrução
  if (!diaSelecionado) {
    return (
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 text-center animate-slide-up">
        <CalendarDays className="w-12 h-12 text-neutral-600 mx-auto mb-4" />
        <p className="text-neutral-400 text-lg font-medium">
          Selecione um dia no calendário
        </p>
        <p className="text-neutral-500 text-sm mt-1">
          Os registros de ponto do dia escolhido aparecerão aqui
        </p>
      </div>
    );
  }

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 animate-slide-up">
      {/* Cabeçalho */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-yellow-400/10 border border-yellow-400/20">
          <UserCheck className="w-5 h-5 text-yellow-400" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">
            Registros do Dia
          </h3>
          <p className="text-sm text-neutral-400">
            {formatarDataExibicao(diaSelecionado)}
            {!carregando && (
              <span className="ml-2 text-yellow-400 font-semibold">
                ({registros.length} {registros.length === 1 ? 'registro' : 'registros'})
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Estado de carregamento */}
      {carregando && (
        <div className="flex flex-col items-center justify-center py-12 animate-fade-in">
          <Loader2 className="w-8 h-8 text-yellow-400 animate-spin mb-3" />
          <p className="text-neutral-400 text-sm">Buscando registros...</p>
        </div>
      )}

      {/* Estado vazio */}
      {!carregando && registros.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-neutral-800 flex items-center justify-center mb-4">
            <CalendarDays className="w-8 h-8 text-neutral-600" />
          </div>
          <p className="text-neutral-400 font-medium">
            Nenhum registro neste dia
          </p>
          <p className="text-neutral-500 text-sm mt-1">
            Clique em "Registrar Chegada" para adicionar
          </p>
        </div>
      )}

      {/* Lista de registros */}
      {!carregando && registros.length > 0 && (
        <div className="space-y-3">
          {registros.map((registro, index) => (
            <div
              key={registro.id}
              className="flex items-center justify-between p-4 bg-neutral-800/50 border border-neutral-700/50 
                         rounded-xl hover:bg-neutral-800 hover:border-neutral-600 transition-all duration-200
                         animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Informações do funcionário */}
              <div className="flex items-center gap-4">
                {/* Avatar com inicial */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-yellow-400/10 border border-yellow-400/20 shrink-0">
                  <span className="text-yellow-400 font-bold text-sm">
                    {registro.funcionarioNome.charAt(0).toUpperCase()}
                  </span>
                </div>

                <div>
                  <p className="text-white font-semibold text-sm">
                    {registro.funcionarioNome}
                  </p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-neutral-500" />
                    <span className="text-neutral-400 text-xs font-mono">
                      {registro.horario}
                    </span>
                  </div>
                </div>
              </div>

              {/* Indicador de comida */}
              <div
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium
                  ${
                    registro.trouxeComida
                      ? 'bg-yellow-400/10 text-yellow-400 border border-yellow-400/20'
                      : 'bg-neutral-700/50 text-neutral-500 border border-neutral-700'
                  }`}
                title={registro.trouxeComida ? 'Trouxe comida' : 'Não trouxe comida'}
              >
                <UtensilsCrossed className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {registro.trouxeComida ? 'Trouxe' : 'Não trouxe'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
