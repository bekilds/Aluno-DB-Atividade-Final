/*
  Warnings:

  - You are about to drop the `escola` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "escola";

-- CreateTable
CREATE TABLE "aluno" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "turma" TEXT NOT NULL,
    "materia" TEXT NOT NULL,
    "foto" TEXT,

    CONSTRAINT "aluno_pkey" PRIMARY KEY ("id")
);
