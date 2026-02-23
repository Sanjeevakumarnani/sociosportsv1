import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const submitReview = async (req: Request, res: Response) => {
    try {
        const profileId = req.params.profileId as string;
        const { reviewerName, reviewerRole, eventContext, rating, feedback } = req.body;

        const review = await prisma.sportsReview.create({
            data: {
                profileId,
                reviewerName,
                reviewerRole,
                eventContext,
                rating: rating ? parseInt(rating) : undefined,
                feedback,
                status: 'PENDING'
            }
        });

        res.status(201).json(review);
    } catch (error) {
        console.error('Submit Review Error:', error);
        res.status(500).json({ error: 'Failed to submit review' });
    }
};

export const moderateReview = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        const { status, reviewerVerified } = req.body;

        if (!['APPROVED', 'REJECTED', 'PENDING'].includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }

        const review = await prisma.sportsReview.update({
            where: { id },
            data: { status, reviewerVerified }
        });

        res.json(review);
    } catch (error) {
        console.error('Moderate Review Error:', error);
        res.status(500).json({ error: 'Failed to moderate review' });
    }
};
