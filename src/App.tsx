/**
 * App.tsx — Ponto Ligeirinho
 *
 * Componente principal que orquestra todos os módulos do sistema:
 * - Header com relógio em tempo real
 * - Botão de registrar chegada
 * - Modal de registro
 * - Calendário interativo mensal
 * - Lista de registros do dia selecionado
 *
 * Gerencia o estado global da aplicação e a comunicação
 * entre os componentes e o Firebase Firestore.
 */

import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import BotaoRegistrar from './components/BotaoRegistrar';
import RegistroModal from './components/RegistroModal';
import Calendario from './components/Calendario';
import ListaRegistros from './components/ListaRegistros';
import {
  seedFuncionarios,
  getFuncionarios,
  criarRegistro,
  escutarRegistrosPorData,
  getDatasComRegistro,
} from './services/firestore';
import type { Funcionario, Registro, NovoRegistro } from './types';

export default function App() {
  // ==========================================
  // Estado da aplicação
  // ==========================================

  // Modal
  const [modalAberto, setModalAberto] = useState(false);

  // Funcionários
  const [funcionarios, setFuncionarios] = useState<Funcionario[]>([]);
  const [carregandoFuncionarios, setCarregandoFuncionarios] = useState(true);

  // Calendário
  const hoje = new Date();
  const [ano, setAno] = useState(hoje.getFullYear());
  const [mes, setMes] = useState(hoje.getMonth()); // 0-11
  const [diaSelecionado, setDiaSelecionado] = useState<string | null>(null);
  const [diasComRegistro, setDiasComRegistro] = useState<Set<string>>(new Set());

  // Registros do dia
  const [registros, setRegistros] = useState<Registro[]>([]);
  const [carregandoRegistros, setCarregandoRegistros] = useState(false);

  // Erro global
  const [erroGlobal, setErroGlobal] = useState('');

  // ==========================================
  // Inicialização: seed e busca de funcionários
  // ==========================================
  useEffect(() => {
    async function inicializar() {
      try {
        setCarregandoFuncionarios(true);
        // Faz seed se a coleção estiver vazia
        await seedFuncionarios();
        // Busca todos os funcionários
        const lista = await getFuncionarios();
        setFuncionarios(lista);
      } catch (error) {
        console.error('[App] Erro na inicialização:', error);
        setErroGlobal(
          'Erro ao conectar com o banco de dados. Verifique sua configuração Firebase.'
        );
      } finally {
        setCarregandoFuncionarios(false);
      }
    }

    inicializar();
  }, []);

  // ==========================================
  // Busca dias com registro quando o mês muda
  // ==========================================
  useEffect(() => {
    async function buscarDiasComRegistro() {
      const datas = await getDatasComRegistro(ano, mes + 1);
      setDiasComRegistro(datas);
    }

    buscarDiasComRegistro();
  }, [ano, mes]);

  // ==========================================
  // Escuta registros em tempo real do dia selecionado
  // ==========================================
  useEffect(() => {
    if (!diaSelecionado) {
      setRegistros([]);
      return;
    }

    setCarregandoRegistros(true);

    // onSnapshot retorna uma função de unsubscribe
    const unsubscribe = escutarRegistrosPorData(
      diaSelecionado,
      (registrosAtualizados) => {
        setRegistros(registrosAtualizados);
        setCarregandoRegistros(false);

        // Atualiza indicadores do calendário
        setDiasComRegistro((prev) => {
          const novoSet = new Set(prev);
          if (registrosAtualizados.length > 0) {
            novoSet.add(diaSelecionado);
          } else {
            novoSet.delete(diaSelecionado);
          }
          return novoSet;
        });
      }
    );

    return () => unsubscribe();
  }, [diaSelecionado]);

  // ==========================================
  // Navegação entre meses
  // ==========================================
  const irParaMesAnterior = useCallback(() => {
    setMes((prev) => {
      if (prev === 0) {
        setAno((a) => a - 1);
        return 11;
      }
      return prev - 1;
    });
    setDiaSelecionado(null);
  }, []);

  const irParaProximoMes = useCallback(() => {
    setMes((prev) => {
      if (prev === 11) {
        setAno((a) => a + 1);
        return 0;
      }
      return prev + 1;
    });
    setDiaSelecionado(null);
  }, []);

  // ==========================================
  // Salvar novo registro
  // ==========================================
  const handleSalvarRegistro = async (dados: NovoRegistro) => {
    await criarRegistro(dados);

    // Atualiza indicadores do calendário
    setDiasComRegistro((prev) => {
      const novoSet = new Set(prev);
      novoSet.add(dados.data);
      return novoSet;
    });
  };

  // ==========================================
  // Renderização
  // ==========================================
  return (
    <div className="min-h-screen bg-neutral-950 px-4 py-6 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Cabeçalho */}
        <Header />

        {/* Erro global */}
        {erroGlobal && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-500/30 rounded-xl text-red-400 text-sm animate-fade-in">
            <p className="font-semibold mb-1">Erro de Conexão</p>
            <p>{erroGlobal}</p>
          </div>
        )}

        {/* Botão principal de registrar */}
        <BotaoRegistrar onClick={() => setModalAberto(true)} />

        {/* Layout em grid: Calendário + Lista de registros */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Calendário */}
          <Calendario
            ano={ano}
            mes={mes}
            diaSelecionado={diaSelecionado}
            diasComRegistro={diasComRegistro}
            onSelecionarDia={setDiaSelecionado}
            onMesAnterior={irParaMesAnterior}
            onProximoMes={irParaProximoMes}
          />

          {/* Registros do dia */}
          <ListaRegistros
            registros={registros}
            carregando={carregandoRegistros}
            diaSelecionado={diaSelecionado}
          />
        </div>

        {/* Rodapé discreto */}
        <footer className="mt-12 text-center text-neutral-600 text-xs">
          <p>Ponto Ligeirinho &copy; {new Date().getFullYear()}</p>
        </footer>
      </div>

      {/* Modal de registro */}
      <RegistroModal
        aberto={modalAberto}
        funcionarios={funcionarios}
        carregandoFuncionarios={carregandoFuncionarios}
        onFechar={() => setModalAberto(false)}
        onSalvar={handleSalvarRegistro}
      />
    </div>
  );
}
