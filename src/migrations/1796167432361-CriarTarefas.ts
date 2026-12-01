import type { MigrationInterface, QueryRunner } from "typeorm";

export class CriarTarefas1796167432361 implements MigrationInterface {
    name = 'CriarTarefas1796167432361'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tarefas" DROP CONSTRAINT "tarefas_usuario_id_fkey"`);
        await queryRunner.query(`ALTER TABLE "tarefas" DROP COLUMN "usuario_id"`);
        await queryRunner.query(`ALTER TABLE "tarefas" ALTER COLUMN "concluida" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "tarefas" ALTER COLUMN "criada_em" SET NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tarefas" ALTER COLUMN "criada_em" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "tarefas" ALTER COLUMN "concluida" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "tarefas" ADD "usuario_id" integer`);
        await queryRunner.query(`ALTER TABLE "tarefas" ADD CONSTRAINT "tarefas_usuario_id_fkey" FOREIGN KEY ("usuario_id") REFERENCES "usuarios"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
