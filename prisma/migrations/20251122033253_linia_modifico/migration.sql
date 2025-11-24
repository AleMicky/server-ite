/*
  Warnings:

  - A unique constraint covering the columns `[codigo]` on the table `Linea` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `actualizadoEn` to the `Linea` table without a default value. This is not possible if the table is not empty.
  - Added the required column `codigo` to the `Linea` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Linea" ADD COLUMN     "activo" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "actualizadoEn" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "codigo" TEXT NOT NULL,
ADD COLUMN     "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateIndex
CREATE UNIQUE INDEX "Linea_codigo_key" ON "Linea"("codigo");
