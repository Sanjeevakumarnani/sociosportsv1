import express from 'express';
import { createProfile, searchProfiles, getProfileById } from '../controllers/sportsProfileController';
import { submitReview, moderateReview } from '../controllers/reviewController';

const router = express.Router();

router.post('/', createProfile);
router.get('/search', searchProfiles);
router.get('/:id', getProfileById);

// Reviews & Endorsements
router.post('/:profileId/reviews', submitReview);
router.patch('/reviews/:id', moderateReview);

export default router;
