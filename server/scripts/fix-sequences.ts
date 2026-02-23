import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function fixSequences() {
    console.log('Starting sequence fix...');

    const tables = [
        { name: 'OtpVerification', seq: 'OtpVerification_id_seq' },
        // Add other tables if they have Int IDs that might be out of sync
    ];

    for (const table of tables) {
        try {
            const result = await prisma.$queryRawUnsafe(`
                SELECT setval(
                    '\"${table.seq}\"', 
                    COALESCE((SELECT MAX(id) FROM \"${table.name}\"), 0) + 1, 
                    false
                );
            `);
            console.log(`Successfully reset sequence for ${table.name}:`, result);
        } catch (error: any) {
            console.error(`Failed to reset sequence for ${table.name}:`, error.message);
        }
    }
}

fixSequences()
    .catch((e) => {
        console.error('Migration fix failed:', e);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
