/*
  Warnings:

  - You are about to drop the column `actualizadoEn` on the `Linea` table. All the data in the column will be lost.
  - You are about to drop the column `creadoEn` on the `Linea` table. All the data in the column will be lost.
  - You are about to drop the column `actualizadoEn` on the `Parada` table. All the data in the column will be lost.
  - You are about to drop the column `creadoEn` on the `Parada` table. All the data in the column will be lost.
  - You are about to drop the column `lineaId` on the `Parada` table. All the data in the column will be lost.
  - You are about to drop the column `actualizadoEn` on the `Tren` table. All the data in the column will be lost.
  - You are about to drop the column `creadoEn` on the `Tren` table. All the data in the column will be lost.
  - You are about to drop the column `lineaId` on the `Tren` table. All the data in the column will be lost.
  - You are about to drop the column `traccarDeviceId` on the `Tren` table. All the data in the column will be lost.
  - You are about to drop the column `actualizadoEn` on the `Usuario` table. All the data in the column will be lost.
  - You are about to drop the column `creadoEn` on the `Usuario` table. All the data in the column will be lost.
  - You are about to drop the column `passwordHash` on the `Usuario` table. All the data in the column will be lost.
  - You are about to drop the column `traccarDeviceId` on the `Usuario` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[traccar_device_id]` on the table `Tren` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[traccar_device_id]` on the table `Usuario` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `actualizado_en` to the `Linea` table without a default value. This is not possible if the table is not empty.
  - Added the required column `actualizado_en` to the `Parada` table without a default value. This is not possible if the table is not empty.
  - Added the required column `linea_id` to the `Parada` table without a default value. This is not possible if the table is not empty.
  - Added the required column `actualizado_en` to the `Tren` table without a default value. This is not possible if the table is not empty.
  - Added the required column `actualizado_en` to the `Usuario` table without a default value. This is not possible if the table is not empty.
  - Added the required column `password_hash` to the `Usuario` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Parada" DROP CONSTRAINT "Parada_lineaId_fkey";

-- DropForeignKey
ALTER TABLE "Tren" DROP CONSTRAINT "Tren_lineaId_fkey";

-- DropIndex
DROP INDEX "Tren_traccarDeviceId_key";

-- DropIndex
DROP INDEX "Usuario_traccarDeviceId_key";

-- AlterTable
ALTER TABLE "Linea" DROP COLUMN "actualizadoEn",
DROP COLUMN "creadoEn",
ADD COLUMN     "actualizado_en" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "creado_en" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "Parada" DROP COLUMN "actualizadoEn",
DROP COLUMN "creadoEn",
DROP COLUMN "lineaId",
ADD COLUMN     "actualizado_en" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "creado_en" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "linea_id" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Tren" DROP COLUMN "actualizadoEn",
DROP COLUMN "creadoEn",
DROP COLUMN "lineaId",
DROP COLUMN "traccarDeviceId",
ADD COLUMN     "actualizado_en" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "creado_en" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "linea_id" INTEGER,
ADD COLUMN     "traccar_device_id" INTEGER;

-- AlterTable
ALTER TABLE "Usuario" DROP COLUMN "actualizadoEn",
DROP COLUMN "creadoEn",
DROP COLUMN "passwordHash",
DROP COLUMN "traccarDeviceId",
ADD COLUMN     "actualizado_en" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "creado_en" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "password_hash" TEXT NOT NULL,
ADD COLUMN     "traccar_device_id" INTEGER;

-- CreateIndex
CREATE UNIQUE INDEX "Tren_traccar_device_id_key" ON "Tren"("traccar_device_id");

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_traccar_device_id_key" ON "Usuario"("traccar_device_id");

-- AddForeignKey
ALTER TABLE "Parada" ADD CONSTRAINT "Parada_linea_id_fkey" FOREIGN KEY ("linea_id") REFERENCES "Linea"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Tren" ADD CONSTRAINT "Tren_linea_id_fkey" FOREIGN KEY ("linea_id") REFERENCES "Linea"("id") ON DELETE SET NULL ON UPDATE CASCADE;
