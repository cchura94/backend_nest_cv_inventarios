import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateRoleUserTable1797387683533 implements MigrationInterface {
    name = 'CreateRoleUserTable1797387683533'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "role_user" ("user_id" uuid NOT NULL, "role_id" integer NOT NULL, CONSTRAINT "PK_0d02ac0493a7a8193048bbc7da5" PRIMARY KEY ("user_id", "role_id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_5261e26da61ccaf8aeda8bca8e" ON "role_user"  ("user_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_78ee37f2db349d230d502b1c7e" ON "role_user"  ("role_id") `);
        await queryRunner.query(`ALTER TABLE "role_user" ADD CONSTRAINT "FK_5261e26da61ccaf8aeda8bca8ea" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "role_user" ADD CONSTRAINT "FK_78ee37f2db349d230d502b1c7ea" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "role_user" DROP CONSTRAINT "FK_78ee37f2db349d230d502b1c7ea"`);
        await queryRunner.query(`ALTER TABLE "role_user" DROP CONSTRAINT "FK_5261e26da61ccaf8aeda8bca8ea"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_78ee37f2db349d230d502b1c7e"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_5261e26da61ccaf8aeda8bca8e"`);
        await queryRunner.query(`DROP TABLE "role_user"`);
    }

}
