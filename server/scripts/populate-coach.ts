import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Starting coach profile population...');

    // Sandeep Patil - Football Coach
    const sandeep = await prisma.sportsProfile.upsert({
        where: { sportsId: 'CO786473' },
        update: {},
        create: {
            sportsId: 'CO786473',
            name: 'Sandeep Patil',
            email: 'sandeep.patil.coach@gmail.com',
            phone: '+91 9XXXXXXXXX',
            role: 'TRAINER',
            sport: 'Football',
            profession: 'Midfield Development & Tactical Training',
            location: 'Bengaluru, Karnataka',
            // Using a professional coach placeholder image
            image: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?auto=format&fit=crop&q=80&w=800',
            qualifications: 'AFC-licensed football coach with 10+ years of experience in youth development and semi-professional club environments. Coaching Philosophy: Emphasis on game intelligence, positional discipline, and long-term athlete development over short-term results.',
            certificates: JSON.stringify(['AFC ‘B’ License', 'FIFA Grassroots Coaching Certificate', 'Sports Psychology for Coaches - NIS Patiala']),
            achievements: {
                create: [
                    {
                        title: 'South Zone Youth League Champions (U-18)',
                        competitionLevel: 'ZONAL',
                        eventName: 'South Zone Youth League',
                        year: 2023,
                        result: 'WINNER'
                    },
                    {
                        title: 'State Inter-Club Championship Runner-up',
                        competitionLevel: 'STATE',
                        eventName: 'State Inter-Club Championship',
                        year: 2022,
                        result: 'RUNNER-UP'
                    }
                ]
            },
            trainingHistory: {
                create: [
                    {
                        entityName: 'Kickstart FC Youth Program',
                        organization: 'Kickstart FC',
                        location: 'Bengaluru',
                        period: '2020 - Present',
                        role: 'Head Coach',
                        isCurrent: true
                    },
                    {
                        entityName: 'Bengaluru FC Academy',
                        organization: 'Bengaluru FC',
                        period: '2017 - 2020',
                        role: 'Assistant Coach'
                    },
                    {
                        entityName: 'District Football Association',
                        organization: 'DFA Mandya',
                        location: 'Mandya',
                        period: '2014 - 2017',
                        role: 'Technical Trainer'
                    }
                ]
            },
            reviews: {
                create: [
                    {
                        reviewerName: 'R. Karthik',
                        reviewerRole: 'Technical Director',
                        eventContext: 'Kickstart FC',
                        feedback: 'Sandeep’s training structure and attention to tactical detail have significantly improved our team’s midfield control and game intelligence.',
                        status: 'APPROVED',
                        reviewerVerified: true
                    },
                    {
                        reviewerName: 'Anil Kumar',
                        reviewerRole: 'DFA Official',
                        eventContext: 'District Football Association',
                        feedback: 'Strong mentor for young players. His sessions balance discipline with player-centric development.',
                        status: 'APPROVED',
                        reviewerVerified: true
                    }
                ]
            },
            recruitmentStatus: {
                create: {
                    isOpenToHiring: true,
                    isOpenToContracts: true,
                    isOpenToAcademies: true,
                    isRelocationWilling: true,
                    preferredRegions: 'South India'
                }
            }
        }
    });

    console.log('Successfully populated coach profile:');
    console.log(`- ${sandeep.name} (${sandeep.sportsId})`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
