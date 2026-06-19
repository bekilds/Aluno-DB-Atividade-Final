-- CreateTable
CREATE TABLE "escola" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "turma" TEXT NOT NULL,
    "materia" TEXT NOT NULL,
    "foto" TEXT NOT NULL,

    CONSTRAINT "escola_pkey" PRIMARY KEY ("id")
);
