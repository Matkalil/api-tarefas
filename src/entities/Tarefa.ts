import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('tarefas')
export class Tarefa {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 120 })
  titulo!: string;

  @Column({ type: 'boolean', default: false })
  concluida!: boolean;

  @CreateDateColumn({ name: 'criada_em' })
  criadaEm!: Date;
}