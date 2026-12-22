import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateSucursalAlmacenTable1797904611527 implements MigrationInterface {
    name = 'CreateSucursalAlmacenTable1797904611527'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "sucursales" ("id" SERIAL NOT NULL, "nombre" character varying(100) NOT NULL, "direccion" character varying(255) NOT NULL, "telefono" character varying(22) NOT NULL, "ciudad" character varying(255) NOT NULL, CONSTRAINT "PK_c2232960c9e458db5b18d35eeba" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "almacen" ("id" SERIAL NOT NULL, "nombre" character varying(100) NOT NULL, "codigo" character varying(100), "descripcion" text, "sucursalId" integer, CONSTRAINT "PK_78a1ec4675cb911ff041d485b3b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "almacen" ADD CONSTRAINT "FK_e314656bc172380d00921109fa4" FOREIGN KEY ("sucursalId") REFERENCES "sucursales"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "almacen" DROP CONSTRAINT "FK_e314656bc172380d00921109fa4"`);
        await queryRunner.query(`DROP TABLE "almacen"`);
        await queryRunner.query(`DROP TABLE "sucursales"`);
    }

}
