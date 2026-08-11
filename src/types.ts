/**
 * Tipos TypeScript — Ponto Ligeirinho
 *
 * Definições de tipos para as entidades do sistema.
 */

/** Representação de um funcionário cadastrado */
export interface Funcionario {
  id: string;
  nome: string;
}

/** Representação de um registro de ponto (entrada) */
export interface Registro {
  id: string;
  funcionarioId: string;
  funcionarioNome: string;
  /** Data no formato YYYY-MM-DD para facilitar filtros */
  data: string;
  /** Horário no formato HH:MM */
  horario: string;
  /** Se o funcionário trouxe comida neste dia */
  trouxeComida: boolean;
  /** Timestamp do servidor Firebase para auditoria */
  timestamp: any;
}

/** Dados do formulário de novo registro (antes de salvar) */
export interface NovoRegistro {
  funcionarioId: string;
  funcionarioNome: string;
  data: string;
  horario: string;
  trouxeComida: boolean;
}
