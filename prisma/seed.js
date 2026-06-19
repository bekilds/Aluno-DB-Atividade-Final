import pg from 'pg';
import 'dotenv/config';
import pkg from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const { PrismaClient } = pkg;
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Resetando tabela aluno...');

    console.log('📦 Inserindo novos registros...');

    await prisma.aluno.createMany({
        data: [
            { nome: 'Yasmin', turma: '3B', materia: 'historia' },
            { nome: 'Nicolly', turma: '3B', materia: 'ingles' },
            { nome: 'Rebeca', turma: '3A', materia: 'ingles'},
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });