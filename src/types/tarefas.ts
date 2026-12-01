import type { Tarefa } from '../entities/Tarefa.js';

export type NovaTarefa = Pick<Tarefa, 'titulo'>;

export type SubstituirTarefa = Pick<Tarefa, 'titulo' | 'concluida'>;

export type AtualizarTarefa = Partial<SubstituirTarefa>;

export interface RespostaPaginada<T> {
    dados: T[];
    meta: {
        pagina: number;
        limite: number;
        total: number;
    };
}
