/**
 * Componente Calendario — Ponto Ligeirinho
 *
 * Grid de calendário mensal interativo com navegação entre meses.
 * Dias clicáveis com destaque em amarelo para o dia selecionado
 * e indicadores para dias que possuem registros.
 */

import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarioProps {
  ano: number;
  mes: number; // 0-11 (padrão JS Date)
  diaSelecionado: string | null; // formato YYYY-MM-DD
  diasComRegistro: Set<string>;
  onSelecionarDia: (data: string) => void;
  onMesAnterior: () => void;
  onProximoMes: () => void;
}

// Nomes dos dias da semana abreviados em pt-BR
const DIAS_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

// Nomes dos meses em pt-BR
const NOMES_MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

/**
 * Gera a grade de dias do calendário para um mês específico.
 * Inclui dias vazios no início para alinhar com o dia da semana correto.
 */
function gerarDiasDoMes(ano: number, mes: number): (number | null)[] {
  const primeiroDia = new Date(ano, mes, 1).getDay(); // 0=dom, 6=sab
  const totalDias = new Date(ano, mes + 1, 0).getDate();

  const dias: (number | null)[] = [];

  // Espaços vazios antes do primeiro dia
  for (let i = 0; i < primeiroDia; i++) {
    dias.push(null);
  }

  // Dias do mês
  for (let d = 1; d <= totalDias; d++) {
    dias.push(d);
  }

  return dias;
}

/**
 * Formata um dia em string YYYY-MM-DD para comparação.
 */
function formatarData(ano: number, mes: number, dia: number): string {
  const m = String(mes + 1).padStart(2, '0');
  const d = String(dia).padStart(2, '0');
  return `${ano}-${m}-${d}`;
}

export default function Calendario({
  ano,
  mes,
  diaSelecionado,
  diasComRegistro,
  onSelecionarDia,
  onMesAnterior,
  onProximoMes,
}: CalendarioProps) {
  const dias = gerarDiasDoMes(ano, mes);
  const hoje = new Date();
  const hojeStr = formatarData(
    hoje.getFullYear(),
    hoje.getMonth(),
    hoje.getDate()
  );

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 animate-slide-up">
      {/* Cabeçalho de navegação do mês */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onMesAnterior}
          className="p-2 rounded-xl text-neutral-400 hover:text-yellow-400 hover:bg-neutral-800 transition-all"
          title="Mês anterior"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <h3 className="text-lg font-bold text-white">
          {NOMES_MESES[mes]}{' '}
          <span className="text-yellow-400">{ano}</span>
        </h3>

        <button
          onClick={onProximoMes}
          className="p-2 rounded-xl text-neutral-400 hover:text-yellow-400 hover:bg-neutral-800 transition-all"
          title="Próximo mês"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Cabeçalho dos dias da semana */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DIAS_SEMANA.map((dia) => (
          <div
            key={dia}
            className="text-center text-xs font-semibold text-neutral-500 uppercase tracking-wider py-2"
          >
            {dia}
          </div>
        ))}
      </div>

      {/* Grid de dias */}
      <div className="grid grid-cols-7 gap-1">
        {dias.map((dia, index) => {
          if (dia === null) {
            return <div key={`vazio-${index}`} className="p-2" />;
          }

          const dataStr = formatarData(ano, mes, dia);
          const selecionado = dataStr === diaSelecionado;
          const ehHoje = dataStr === hojeStr;
          const temRegistro = diasComRegistro.has(dataStr);

          return (
            <button
              key={dataStr}
              onClick={() => onSelecionarDia(dataStr)}
              className={`
                relative flex flex-col items-center justify-center p-2 rounded-xl
                text-sm font-medium transition-all duration-200
                ${
                  selecionado
                    ? 'bg-yellow-400 text-neutral-900 font-bold shadow-lg glow-yellow-strong'
                    : ehHoje
                    ? 'bg-yellow-400/10 text-yellow-400 border border-yellow-400/30 hover:bg-yellow-400/20'
                    : 'text-neutral-300 hover:bg-neutral-800 hover:text-yellow-400'
                }
              `}
              title={`${dia} de ${NOMES_MESES[mes]}`}
            >
              <span>{dia}</span>

              {/* Indicador de registros neste dia */}
              {temRegistro && (
                <span
                  className={`absolute bottom-1 w-1.5 h-1.5 rounded-full ${
                    selecionado ? 'bg-neutral-900' : 'bg-yellow-400'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
