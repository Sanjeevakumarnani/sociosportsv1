import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Starting athlete profile population...');

    // 1. Arjun Verma - Football
    const arjun = await prisma.sportsProfile.upsert({
        where: { sportsId: 'AT892346' },
        update: {},
        create: {
            sportsId: 'AT892346',
            name: 'Arjun Verma',
            email: 'arjun.verma.athlete@gmail.com',
            phone: '+91 8XXXXXXXXX',
            role: 'ATHLETE',
            sport: 'Football',
            location: 'Bengaluru, Karnataka',
            image: '/athletes/arjun.png',
            age: 22,
            height: '175 cm',
            weight: '68 kg',
            qualifications: 'A technically sound central midfielder with 7+ years of competitive football experience across youth leagues, state championships, and semi-professional circuits. Known for high work rate, accurate passing under pressure, and tactical discipline.',
            certificates: JSON.stringify(['BBA (Sports Management) - Jain University']),
            achievements: {
                create: [
                    {
                        title: 'State Inter-Club Football Championship Runner-up',
                        competitionLevel: 'STATE',
                        eventName: 'State Championship',
                        year: 2023,
                        role: 'Starting Midfielder',
                        result: 'RUNNER-UP'
                    },
                    {
                        title: 'South Zone Youth League Best Playmaker Award',
                        competitionLevel: 'ZONAL',
                        eventName: 'South Zone Youth League',
                        year: 2022,
                        role: 'Best Midfielder',
                        result: 'WINNER'
                    },
                    {
                        title: 'Bengaluru District League Champions',
                        competitionLevel: 'DISTRICT',
                        eventName: 'Bengaluru District League',
                        year: 2021,
                        result: 'WINNER'
                    }
                ]
            },
            trainingHistory: {
                create: [
                    {
                        entityName: 'Bengaluru FC Youth Academy',
                        organization: 'Bengaluru FC',
                        period: '2019 - 2022'
                    },
                    {
                        entityName: 'Kickstart FC Performance Program',
                        organization: 'Kickstart FC',
                        period: '2022 - Present',
                        isCurrent: true
                    }
                ]
            },
            reviews: {
                create: [
                    {
                        reviewerName: 'Sandeep Patil',
                        reviewerRole: 'AFC ‘B’ Licensed Coach',
                        feedback: 'Arjun’s positional awareness and ball distribution are mature beyond his age. He controls tempo effectively and shows strong tactical understanding.',
                        status: 'APPROVED',
                        reviewerVerified: true
                    },
                    {
                        reviewerName: 'R. Karthik',
                        reviewerRole: 'Technical Director',
                        feedback: 'High stamina, consistent pressing, and intelligent off-the-ball movement. With further physical development, he can compete at higher league levels.',
                        status: 'APPROVED',
                        reviewerVerified: true
                    }
                ]
            },
            recruitmentStatus: {
                create: {
                    isOpenToTrials: true,
                    isOpenToClubs: true,
                    isOpenToScholarships: true,
                    isRelocationWilling: true,
                    preferredRegions: 'South India'
                }
            }
        }
    });

    // 2. Neha Kulkarni - Badminton
    const neha = await prisma.sportsProfile.upsert({
        where: { sportsId: 'AT630992' },
        update: {},
        create: {
            sportsId: 'AT630992',
            name: 'Neha Kulkarni',
            email: 'neha.kulkarni.player@gmail.com',
            phone: '+91 9XXXXXXXXX',
            role: 'ATHLETE',
            sport: 'Badminton',
            location: 'Pune, Maharashtra',
            image: '/athletes/neha.png',
            age: 20,
            height: '162 cm',
            weight: '55 kg',
            qualifications: 'A disciplined singles badminton player with 6 years of structured training and consistent podium finishes in district and state-level ranking tournaments. Known for strong rally endurance, deceptive net play, and tactical adaptability.',
            certificates: JSON.stringify(['B.Sc. Sports Science - SPPU (Pursuing)']),
            achievements: {
                create: [
                    {
                        title: 'Maharashtra State Ranking Tournament',
                        competitionLevel: 'STATE',
                        eventName: 'State Ranking',
                        year: 2023,
                        result: 'BRONZE'
                    },
                    {
                        title: 'Pune District Open Championship',
                        competitionLevel: 'DISTRICT',
                        eventName: 'District Open',
                        year: 2022,
                        result: 'WINNER'
                    },
                    {
                        title: 'West Zone Junior Circuit',
                        competitionLevel: 'ZONAL',
                        eventName: 'Junior Circuit',
                        year: 2021,
                        result: 'QUARTERFINALIST'
                    }
                ]
            },
            trainingHistory: {
                create: [
                    {
                        entityName: 'PDBA High Performance Center',
                        organization: 'PDBA',
                        period: '2019 - Present',
                        isCurrent: true
                    },
                    {
                        entityName: 'ShuttlePro Elite Academy',
                        organization: 'ShuttlePro',
                        period: '2018 - 2019'
                    }
                ]
            },
            reviews: {
                create: [
                    {
                        reviewerName: 'Ajay Deshmukh',
                        reviewerRole: 'State-Level Coach',
                        feedback: 'Neha’s consistency in long rallies and her ability to change pace mid-point are her key strengths. She shows strong mental resilience during close matches.',
                        status: 'APPROVED',
                        reviewerVerified: true
                    },
                    {
                        reviewerName: 'Ritu Malhotra',
                        reviewerRole: 'Former National Player & Coach',
                        feedback: 'Technically sound footwork and improving smash power. With targeted strength conditioning, she has clear potential for national ranking circuits.',
                        status: 'APPROVED',
                        reviewerVerified: true
                    }
                ]
            },
            recruitmentStatus: {
                create: {
                    isOpenToTrials: true,
                    isOpenToScholarships: true,
                    isRelocationWilling: true,
                    preferredRegions: 'India'
                }
            }
        }
    });

    // 3. Kiran Patel - Athletics
    const kiran = await prisma.sportsProfile.upsert({
        where: { sportsId: 'AT908611' },
        update: {},
        create: {
            sportsId: 'AT908611',
            name: 'Kiran Patel',
            email: 'kiran.patel.runner@gmail.com',
            phone: '+91 7XXXXXXXXX',
            role: 'ATHLETE',
            sport: 'Athletics',
            location: 'Ahmedabad, Gujarat',
            image: '/athletes/kiran.png',
            age: 23,
            height: '178 cm',
            weight: '70 kg',
            qualifications: 'A competitive 400m sprinter with 5+ years of structured training. Known for strong curve running technique, disciplined race strategy, and consistent improvement in personal best timings.',
            certificates: JSON.stringify(['B.Com - Gujarat University']),
            achievements: {
                create: [
                    {
                        title: 'Gujarat State Athletics Meet',
                        competitionLevel: 'STATE',
                        eventName: 'State Meet (400m)',
                        year: 2023,
                        result: 'SILVER'
                    },
                    {
                        title: 'West Zone Inter-University Championship',
                        competitionLevel: 'ZONAL',
                        eventName: 'Inter-University',
                        year: 2022,
                        result: 'FINALIST'
                    },
                    {
                        title: 'District Athletics Championship',
                        competitionLevel: 'DISTRICT',
                        eventName: 'District Championship (400m)',
                        year: 2021,
                        result: 'GOLD'
                    }
                ]
            },
            trainingHistory: {
                create: [
                    {
                        entityName: 'Sardar Patel Sports Complex',
                        organization: 'Sardar Patel Sports',
                        period: '2020 - Present',
                        isCurrent: true
                    },
                    {
                        entityName: 'Gujarat State Athletics Academy',
                        organization: 'GSAA',
                        period: '2019 - 2020'
                    }
                ]
            },
            reviews: {
                create: [
                    {
                        reviewerName: 'Mahesh Trivedi',
                        reviewerRole: 'State Athletics Coach',
                        feedback: 'Kiran has shown significant improvement in speed endurance and race pacing. His discipline in training sets him apart from many peers.',
                        status: 'APPROVED',
                        reviewerVerified: true
                    },
                    {
                        reviewerName: 'Dr. Pooja Mehta',
                        reviewerRole: 'Sports Physiologist',
                        feedback: 'Strong finishing phase in the 400m. With continued strength and lactate tolerance training, he can meet national qualifying standards.',
                        status: 'APPROVED',
                        reviewerVerified: true
                    }
                ]
            },
            recruitmentStatus: {
                create: {
                    isOpenToTrials: true,
                    isOpenToScholarships: true,
                    isRelocationWilling: true,
                    preferredRegions: 'India'
                }
            }
        }
    });

    console.log('Successfully populated athlete profiles:');
    console.log(`- ${arjun.name} (${arjun.sportsId})`);
    console.log(`- ${neha.name} (${neha.sportsId})`);
    console.log(`- ${kiran.name} (${kiran.sportsId})`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
