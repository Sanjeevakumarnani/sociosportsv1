import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function importData() {
    console.log('--- Starting Data Restoration to PostgreSQL ---');
    const backupPath = path.join(__dirname, '..', 'prisma', 'db-backup.json');

    if (!fs.existsSync(backupPath)) {
        console.error('❌ Backup file not found!');
        return;
    }

    const data = JSON.parse(fs.readFileSync(backupPath, 'utf-8'));

    try {
        // Clear existing data in reverse order (to avoid FK issues)
        console.log('Cleaning up existing tables...');
        // Skipping cleanup for now as this should be a fresh DB. 
        // If needed: await prisma.sportsReview.deleteMany(); etc.

        // 1. Primary Entities
        console.log('Restoring Users...');
        for (const item of data.users) {
            await prisma.user.create({ data: item });
        }

        console.log('Restoring PageContent...');
        for (const item of data.pageContent) {
            await prisma.pageContent.create({ data: item });
        }

        console.log('Restoring Institutions...');
        for (const item of data.institutions) {
            await prisma.institution.create({ data: item });
        }

        console.log('Restoring TeamMembers...');
        for (const item of data.teamMembers) {
            await prisma.teamMember.create({ data: item });
        }

        console.log('Restoring Inquiries...');
        for (const item of data.inquiries) {
            await prisma.inquiry.create({ data: item });
        }

        console.log('Restoring OTP Verifications...');
        for (const item of data.otpVerifications) {
            await prisma.otpVerification.create({ data: item });
        }

        console.log('Restoring SportsProfiles...');
        for (const item of data.sportsProfiles) {
            await prisma.sportsProfile.create({ data: item });
        }

        // 2. Dependent Entities (Level 1)
        console.log('Restoring Events...');
        for (const item of data.events) {
            await prisma.event.create({ data: item });
        }

        console.log('Restoring Jobs...');
        for (const item of data.jobs) {
            await prisma.job.create({ data: item });
        }

        console.log('Restoring Vendors...');
        for (const item of data.vendors) {
            await prisma.vendor.create({ data: item });
        }

        console.log('Restoring AthleteProfiles...');
        for (const item of data.athleteProfiles) {
            await prisma.athleteProfile.create({ data: item });
        }

        console.log('Restoring TrainerProfiles...');
        for (const item of data.trainerProfiles) {
            await prisma.trainerProfile.create({ data: item });
        }

        console.log('Restoring Notifications...');
        for (const item of data.notifications) {
            await prisma.notification.create({ data: item });
        }

        console.log('Restoring SportsAchievements...');
        for (const item of data.sportsAchievements) {
            await prisma.sportsAchievement.create({ data: item });
        }

        console.log('Restoring SportsQualifications...');
        for (const item of data.sportsQualifications) {
            await prisma.sportsQualification.create({ data: item });
        }

        console.log('Restoring TrainingHistory...');
        for (const item of data.trainingHistory) {
            await prisma.trainingHistory.create({ data: item });
        }

        console.log('Restoring RecruitmentStatus...');
        for (const item of data.recruitmentStatus) {
            await prisma.recruitmentStatus.create({ data: item });
        }

        console.log('Restoring SportsReviews...');
        for (const item of data.sportsReviews) {
            await prisma.sportsReview.create({ data: item });
        }

        console.log('Restoring EmployerVerifications...');
        for (const item of data.employerVerifications) {
            await prisma.employerVerification.create({ data: item });
        }

        // 3. Dependent Entities (Level 2)
        console.log('Restoring Bookings...');
        for (const item of data.bookings) {
            await prisma.booking.create({ data: item });
        }

        console.log('Restoring Posts...');
        for (const item of data.posts) {
            await prisma.post.create({ data: item });
        }

        console.log('Restoring Products...');
        for (const item of data.products) {
            await prisma.product.create({ data: item });
        }

        console.log('\n✅ Data restoration complete!');

    } catch (error) {
        console.error('❌ Restoration failed:', error);
    } finally {
        await prisma.$disconnect();
    }
}

importData();
