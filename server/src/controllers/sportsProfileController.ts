import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createProfile = async (req: Request, res: Response) => {
    try {
        const { sportsId, name, email, phone, role, sport, profession, location, image, age, height, weight, qualifications, certificates } = req.body;

        // Check if profile already exists with this Sports ID
        const existingProfile = await prisma.sportsProfile.findUnique({
            where: { sportsId }
        });

        if (existingProfile) {
            // Update existing if found (idempotency for re-submissions)
            const updated = await prisma.sportsProfile.update({
                where: { sportsId },
                data: { name, email, phone, role, sport, profession, location, image, age: age ? parseInt(age) : undefined, height, weight, qualifications, certificates }
            });
            res.json(updated);
            return;
        }

        const profile = await prisma.sportsProfile.create({
            data: {
                sportsId,
                name,
                email,
                phone,
                role,
                sport,
                profession,
                location,
                image,
                age: age ? parseInt(age) : undefined,
                height,
                weight,
                qualifications,
                certificates
            }
        });
        res.status(201).json(profile);
    } catch (error) {
        console.error('Create Profile Error:', error);
        res.status(500).json({ error: 'Failed to create profile' });
    }
};

export const getProfileById = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        const profile = await prisma.sportsProfile.findUnique({
            where: { id },
            include: {
                achievements: {
                    orderBy: { year: 'desc' }
                },
                qualificationsList: {
                    orderBy: { createdAt: 'desc' }
                },
                trainingHistory: {
                    orderBy: { createdAt: 'desc' }
                },
                recruitmentStatus: true,
                reviews: {
                    orderBy: { createdAt: 'desc' }
                }
            }
        });

        if (!profile) {
            res.status(404).json({ error: 'Profile not found' });
            return;
        }

        res.json(profile);
    } catch (error) {
        console.error('Get Profile Error:', error);
        res.status(500).json({ error: 'Failed to fetch profile' });
    }
};

export const searchProfiles = async (req: Request, res: Response) => {
    try {
        const query = req.query.query as string;

        if (!query || query.trim() === '') {
            const profiles = await prisma.sportsProfile.findMany({
                take: 20,
                orderBy: { createdAt: 'desc' }
            });
            res.json(profiles);
            return;
        }

        const searchTerm = query.trim();

        const profiles = await prisma.sportsProfile.findMany({
            where: {
                OR: [
                    { sportsId: { equals: searchTerm } },
                    { name: { contains: searchTerm } }
                ]
            },
            take: 20,
            orderBy: { createdAt: 'desc' }
        });

        res.json(profiles);
    } catch (error) {
        console.error('Search Profile Error:', error);
        res.status(500).json({ error: 'Failed to search profiles' });
    }
};
