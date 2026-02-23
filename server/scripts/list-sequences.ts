import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function listSequences() {
    try {
        const sequences = await prisma.$queryRawUnsafe("SELECT relname FROM pg_class WHERE relkind = 'S'");
        console.log('Sequences in DB:', sequences);
    } catch (e: any) {
        console.error('Error:', e.message);
    } finally {
        await prisma.$disconnect();
    }
}

listSequences();
