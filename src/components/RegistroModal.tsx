/**
 * Componente RegistroModal — Ponto Ligeirinho
 *
 * Modal para registrar a chegada de um funcionário.
 * Campos: funcionário (dropdown), horário, data, trouxe comida (checkbox).
 * Pré-preenche horário e data com o momento do clique.
 */

import { useState, useEffect } from 'react';
import { X, Save, Loader2, UtensilsCrossed } from 'lucide-react';
import type { Funcionario, NovoRegistro } from '../types';

interface RegistroModalProps {
  aberto: boolean;
  funcionarios: Funcionario[];
  carregandoFuncionarios: boolean;
  onFechar: () => void;
  onSalvar: (dados: NovoRegistro) => Promise<void>;
}

export default function RegistroModal({
  aberto,
  funcionarios,
  carregandoFuncionarios,
  onFechar,
  onSalvar,
}: RegistroModalProps) {
  // Estado do formulário
  const [funcionarioId, setFuncionarioId] = useState('');
  const [horario, setHorario] = useState('');
  const [data, setData] = useState('');
  const [trouxeComida, setTrouxeComida] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  // Pré-preenche horário e data ao abrir o modal
  useEffect(() => {
    if (aberto) {
      const agora = new Date();
      const hh = String(agora.getHours()).padStart(2, '0');
      const mm = String(agora.getMinutes()).padStart(2, '0');
      setHorario(`${hh}:${mm}`);

      const yyyy = agora.getFullYear();
      const mes = String(agora.getMonth() + 1).padStart(2, '0');
      const dia = String(agora.getDate()).padStart(2, '0');
      setData(`${yyyy}-${mes}-${dia}`);

      // Reseta campos
      setFuncionarioId('');
      setTrouxeComida(false);
      setErro('');
      setSalvando(false);
    }
  }, [aberto]);

  // Fecha com ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && aberto) onFechar();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [aberto, onFechar]);

  // Formata data para exibição (input type=date usa YYYY-MM-DD)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');

    // Validação
    if (!funcionarioId) {
      setErro('Selecione um funcionário.');
      return;
    }
    if (!horario) {
      setErro('Informe o horário.');
      return;
    }
    if (!data) {
      setErro('Informe a data.');
      return;
    }

    // Busca o nome do funcionário selecionado
    const funcionario = funcionarios.find((f) => f.id === funcionarioId);
    if (!funcionario) {
      setErro('Funcionário não encontrado.');
      return;
    }

    const novoRegistro: NovoRegistro = {
      funcionarioId,
      funcionarioNome: funcionario.nome,
      data,
      horario,
      trouxeComida,
    };

    try {
      setSalvando(true);
      await onSalvar(novoRegistro);
      onFechar();
    } catch {
      setErro('Erro ao salvar registro. Tente novamente.');
    } finally {
      setSalvando(false);
    }
  };

  if (!aberto) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Overlay escuro */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onFechar}
      />

      {/* Card do modal */}
      <div className="relative w-full max-w-md bg-neutral-900 border border-neutral-700 rounded-2xl shadow-2xl animate-scale-in">
        {/* Gradiente decorativo no topo */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 rounded-t-2xl" />

        {/* Cabeçalho */}
        <div className="flex items-center justify-between p-6 pb-4">
          <h2 className="text-xl font-bold text-white">
            Registrar Chegada
          </h2>
          <button
            onClick={onFechar}
            className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
            title="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-5">
          {/* Seleção de Funcionário */}
          <div>
            <label
              htmlFor="funcionario-select"
              className="block text-sm font-medium text-neutral-300 mb-2"
            >
              Funcionário
            </label>
            {carregandoFuncionarios ? (
              <div className="flex items-center gap-2 text-neutral-400 text-sm py-3">
                <Loader2 className="w-4 h-4 animate-spin text-yellow-400" />
                Carregando funcionários...
              </div>
            ) : (
              <select
                id="funcionario-select"
                value={funcionarioId}
                onChange={(e) => setFuncionarioId(e.target.value)}
                className="w-full px-4 py-3 bg-neutral-800 border border-neutral-600 rounded-xl 
                           text-white focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/50 
                           outline-none transition-colors appearance-none cursor-pointer"
              >
                <option value="">Selecione um funcionário...</option>
                {funcionarios.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.nome}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Horário e Data lado a lado */}
          <div className="grid grid-cols-2 gap-4">
            {/* Horário */}
            <div>
              <label
                htmlFor="horario-input"
                className="block text-sm font-medium text-neutral-300 mb-2"
              >
                Horário
              </label>
              <input
                id="horario-input"
                type="time"
                value={horario}
                onChange={(e) => setHorario(e.target.value)}
                className="w-full px-4 py-3 bg-neutral-800 border border-neutral-600 rounded-xl 
                           text-white focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/50 
                           outline-none transition-colors"
              />
            </div>

            {/* Data */}
            <div>
              <label
                htmlFor="data-input"
                className="block text-sm font-medium text-neutral-300 mb-2"
              >
                Data
              </label>
              <input
                id="data-input"
                type="date"
                value={data}
                onChange={(e) => setData(e.target.value)}
                className="w-full px-4 py-3 bg-neutral-800 border border-neutral-600 rounded-xl 
                           text-white focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/50 
                           outline-none transition-colors"
              />
            </div>
          </div>

          {/* Checkbox Trouxe Comida */}
          <div
            className="flex items-center gap-3 p-4 bg-neutral-800/50 rounded-xl border border-neutral-700/50 
                        cursor-pointer hover:bg-neutral-800 transition-colors"
            onClick={() => setTrouxeComida(!trouxeComida)}
          >
            <div
              className={`flex items-center justify-center w-6 h-6 rounded-md border-2 transition-all duration-200
                ${
                  trouxeComida
                    ? 'bg-yellow-400 border-yellow-400'
                    : 'border-neutral-500 hover:border-yellow-400/50'
                }`}
            >
              {trouxeComida && (
                <svg
                  className="w-4 h-4 text-neutral-900"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
            </div>
            <UtensilsCrossed
              className={`w-5 h-5 transition-colors ${
                trouxeComida ? 'text-yellow-400' : 'text-neutral-500'
              }`}
            />
            <span
              className={`text-sm font-medium transition-colors ${
                trouxeComida ? 'text-white' : 'text-neutral-400'
              }`}
            >
              Trouxe Comida?
            </span>
          </div>

          {/* Mensagem de erro */}
          {erro && (
            <div className="p-3 bg-red-900/30 border border-red-500/30 rounded-xl text-red-400 text-sm animate-fade-in">
              {erro}
            </div>
          )}

          {/* Botões de ação */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onFechar}
              disabled={salvando}
              className="flex-1 px-4 py-3 bg-neutral-800 border border-neutral-600 text-neutral-300 
                         rounded-xl font-medium hover:bg-neutral-700 hover:text-white 
                         transition-colors disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={salvando}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 
                         bg-yellow-400 text-neutral-900 rounded-xl font-bold
                         hover:bg-yellow-300 active:bg-yellow-500 
                         transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {salvando ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Salvando...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Salvar
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
