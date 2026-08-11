/**
 * Serviços Firestore — Ponto Ligeirinho
 *
 * Funções para interagir com as coleções 'funcionarios' e 'registros'.
 * Inclui seed automático de funcionários fictícios para teste.
 */

import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import { db } from '../firebase';
import type { Funcionario, Registro, NovoRegistro } from '../types';

// Referências das coleções
const funcionariosRef = collection(db, 'funcionarios');
const registrosRef = collection(db, 'registros');

// Funcionários fictícios para seed inicial
const FUNCIONARIOS_SEED: string[] = [
  'Ana Silva',
  'Carlos Souza',
  'Beatriz Santos',
  'João Oliveira',
];

/**
 * Verifica se a coleção de funcionários está vazia.
 * Se estiver, cria os funcionários fictícios de teste.
 */
export async function seedFuncionarios(): Promise<void> {
  try {
    const snapshot = await getDocs(funcionariosRef);

    if (snapshot.empty) {
      console.log('[Ponto] Coleção de funcionários vazia. Criando seed...');
      const promises = FUNCIONARIOS_SEED.map((nome) =>
        addDoc(funcionariosRef, { nome })
      );
      await Promise.all(promises);
      console.log('[Ponto] Seed de funcionários criado com sucesso!');
    }
  } catch (error) {
    console.error('[Ponto] Erro ao fazer seed de funcionários:', error);
    throw error;
  }
}

/**
 * Busca todos os funcionários cadastrados no Firestore.
 * @returns Lista de funcionários ordenada por nome
 */
export async function getFuncionarios(): Promise<Funcionario[]> {
  try {
    const snapshot = await getDocs(funcionariosRef);
    const funcionarios: Funcionario[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      nome: doc.data().nome as string,
    }));

    // Ordena por nome localmente (Firestore não garante ordem sem orderBy)
    return funcionarios.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  } catch (error) {
    console.error('[Ponto] Erro ao buscar funcionários:', error);
    throw error;
  }
}

/**
 * Cria um novo registro de ponto no Firestore.
 * @param dados - Dados do novo registro (sem id e timestamp)
 */
export async function criarRegistro(dados: NovoRegistro): Promise<void> {
  try {
    await addDoc(registrosRef, {
      funcionarioId: dados.funcionarioId,
      funcionarioNome: dados.funcionarioNome,
      data: dados.data,
      horario: dados.horario,
      trouxeComida: dados.trouxeComida,
      timestamp: serverTimestamp(),
    });
    console.log('[Ponto] Registro criado com sucesso!');
  } catch (error) {
    console.error('[Ponto] Erro ao criar registro:', error);
    throw error;
  }
}

/**
 * Busca registros de ponto de uma data específica (consulta única).
 * @param data - Data no formato YYYY-MM-DD
 * @returns Lista de registros do dia
 */
export async function getRegistrosPorData(data: string): Promise<Registro[]> {
  try {
    const q = query(
      registrosRef,
      where('data', '==', data),
      orderBy('horario', 'asc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Registro[];
  } catch (error) {
    console.error('[Ponto] Erro ao buscar registros:', error);
    throw error;
  }
}

/**
 * Escuta registros de ponto de uma data específica em tempo real.
 * Usa onSnapshot para sincronização automática com o Firestore.
 *
 * @param data - Data no formato YYYY-MM-DD
 * @param callback - Função chamada quando os dados mudam
 * @returns Função para cancelar a escuta (unsubscribe)
 */
export function escutarRegistrosPorData(
  data: string,
  callback: (registros: Registro[]) => void
): Unsubscribe {
  const q = query(
    registrosRef,
    where('data', '==', data),
    orderBy('horario', 'asc')
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const registros: Registro[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Registro[];
      callback(registros);
    },
    (error) => {
      console.error('[Ponto] Erro na escuta em tempo real:', error);
    }
  );
}

/**
 * Busca todas as datas que possuem registros em um mês específico.
 * Útil para destacar dias com registros no calendário.
 *
 * @param ano - Ano (ex: 2026)
 * @param mes - Mês (1-12)
 * @returns Set de datas (YYYY-MM-DD) que possuem registros
 */
export async function getDatasComRegistro(
  ano: number,
  mes: number
): Promise<Set<string>> {
  try {
    // Cria range de datas para o mês
    const mesStr = String(mes).padStart(2, '0');
    const dataInicio = `${ano}-${mesStr}-01`;
    const dataFim = `${ano}-${mesStr}-31`;

    const q = query(
      registrosRef,
      where('data', '>=', dataInicio),
      where('data', '<=', dataFim)
    );

    const snapshot = await getDocs(q);
    const datas = new Set<string>();
    snapshot.docs.forEach((doc) => {
      datas.add(doc.data().data as string);
    });

    return datas;
  } catch (error) {
    console.error('[Ponto] Erro ao buscar datas com registro:', error);
    return new Set();
  }
}
