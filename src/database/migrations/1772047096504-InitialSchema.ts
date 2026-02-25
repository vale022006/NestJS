import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1772047096504 implements MigrationInterface {
    name = 'InitialSchema1772047096504'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "user" ("id" SERIAL NOT NULL, "name" character varying(255) NOT NULL, "lastName" character varying(255) NOT NULL, "docType" character varying(255) NOT NULL, "docNumber" character varying(255) NOT NULL, "miTest" character varying(55) NOT NULL, "miTest2" character varying(255) NOT NULL, "valentina" character varying(255) NOT NULL, CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "user"`);
    }

}
