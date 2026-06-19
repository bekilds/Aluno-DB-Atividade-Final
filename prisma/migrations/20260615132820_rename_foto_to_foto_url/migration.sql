/*
  Warnings:

  - You are about to drop the column `foto` on the `aluno` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "aluno" DROP COLUMN "foto",
ADD COLUMN     "fotoUrl" TEXT;
