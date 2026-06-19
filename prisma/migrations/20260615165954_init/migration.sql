/*
  Warnings:

  - You are about to drop the column `fotoUrl` on the `aluno` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "aluno" DROP COLUMN "fotoUrl",
ADD COLUMN     "foto" TEXT;
