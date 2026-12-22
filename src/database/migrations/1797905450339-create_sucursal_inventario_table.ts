import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateSucursalInventarioTable1797905450339 implements MigrationInterface {
    name = 'CreateSucursalInventarioTable1797905450339'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "inventarios" ("id" SERIAL NOT NULL, "cantidad_actual" integer NOT NULL, "fecha_actualizacion" date NOT NULL, "almacenId" integer, "productoId" integer, CONSTRAINT "PK_95497c8cd6a8604110c7a7cbf34" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "inventarios" ADD CONSTRAINT "FK_cd23ba49bc2504bf9bd872e1036" FOREIGN KEY ("almacenId") REFERENCES "almacen"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "inventarios" ADD CONSTRAINT "FK_76148d776a8b2da531f95321e89" FOREIGN KEY ("productoId") REFERENCES "productos"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "inventarios" DROP CONSTRAINT "FK_76148d776a8b2da531f95321e89"`);
        await queryRunner.query(`ALTER TABLE "inventarios" DROP CONSTRAINT "FK_cd23ba49bc2504bf9bd872e1036"`);
        await queryRunner.query(`DROP TABLE "inventarios"`);
    }

}
