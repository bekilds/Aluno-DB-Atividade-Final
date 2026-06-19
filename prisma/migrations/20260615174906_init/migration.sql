-- CreateTable
CREATE TABLE "aluno" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "turma" TEXT NOT NULL,
    "materia" TEXT NOT NULL,
    "foto" TEXT,

    CONSTRAINT "aluno_pkey" PRIMARY KEY ("id")
);
