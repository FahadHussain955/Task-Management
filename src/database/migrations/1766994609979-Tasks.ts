import { MigrationInterface, QueryRunner } from "typeorm";

export class Tasks1766994609979 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
        `);

        await queryRunner.query(`
            CREATE TABLE "task" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "title" varchar NOT NULL,
                "description" varchar,
                "status" varchar NOT NULL DEFAULT 'open',
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "userId" uuid,
                CONSTRAINT "PK_task_id" PRIMARY KEY ("id"),
                CONSTRAINT "FK_task_user" FOREIGN KEY ("userId")
                    REFERENCES "users"("id")
                    ON DELETE SET NULL
            );
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE "task";
        `);
    }

}
