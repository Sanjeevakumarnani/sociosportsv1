import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function exportData() {
    console.log('--- Starting Data Export from SQLite ---');
    const data: any = {};

    try {
        // Fetch all data from all models
        console.log('Fetching Users...');
        data.users = await prisma.user.findMany();

        console.log('Fetching Events...');
        data.events = await prisma.event.findMany();

        console.log('Fetching Bookings...');
        data.bookings = await prisma.booking.findMany();

        console.log('Fetching Posts...');
        data.posts = await prisma.post.findMany();

        console.log('Fetching PageContent...');
        data.pageContent = await prisma.pageContent.findMany();

        console.log('Fetching Jobs...');
        data.jobs = await prisma.job.findMany();

        console.log('Fetching Vendors...');
        data.vendors = await prisma.vendor.findMany();

        console.log('Fetching Products...');
        data.products = await prisma.product.findMany();

        console.log('Fetching AthleteProfiles...');
        data.athleteProfiles = await prisma.athleteProfile.findMany();

        console.log('Fetching TrainerProfiles...');
        data.trainerProfiles = await prisma.trainerProfile.findMany();

        console.log('Fetching Inquiries...');
        data.inquiries = await prisma.inquiry.findMany();

        console.log('Fetching OTP Verifications...');
        data.otpVerifications = await prisma.otpVerification.findMany();

        console.log('Fetching Institutions...');
        data.institutions = await prisma.institution.findMany();

        console.log('Fetching TeamMembers...');
        data.teamMembers = await prisma.teamMember.findMany();

        console.log('Fetching SportsProfiles...');
        data.sportsProfiles = await prisma.sportsProfile.findMany();

        console.log('Fetching SportsAchievements...');
        data.sportsAchievements = await prisma.sportsAchievement.findMany();

        console.log('Fetching SportsQualifications...');
        data.sportsQualifications = await prisma.sportsQualification.findMany();

        console.log('Fetching TrainingHistory...');
        data.trainingHistory = await prisma.trainingHistory.findMany();

        console.log('Fetching RecruitmentStatus...');
        data.recruitmentStatus = await prisma.recruitmentStatus.findMany();

        console.log('Fetching SportsReviews...');
        data.sportsReviews = await prisma.sportsReview.findMany();

        console.log('Fetching EmployerVerifications...');
        data.employerVerifications = await prisma.employerVerification.findMany();

        console.log('Fetching Notifications...');
        data.notifications = await prisma.notification.findMany();

        const backupPath = path.join(__dirname, '..', 'prisma', 'db-backup.json');
        fs.writeFileSync(backupPath, JSON.stringify(data, null, 2));

        console.log(`\n✅ Data export complete! Saved to: ${backupPath}`);

        // Final count check
        const modelNames = Object.keys(data);
        modelNames.forEach(model => {
            console.log(`- ${model}: ${data[model].length} records`);
        });

    } catch (error) {
        console.error('❌ Export failed:', error);
    } finally {
        await prisma.$disconnect();
    }
}

exportData();
