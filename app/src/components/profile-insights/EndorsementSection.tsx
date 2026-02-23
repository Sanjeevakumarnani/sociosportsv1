import { ShieldCheck, Star, MessageSquareQuote, BadgeCheck, Clock, ShieldAlert } from 'lucide-react';
import type { SportsReview } from '../../types/SportsProfile';
import CollapsibleSection from './CollapsibleSection';

interface EndorsementSectionProps {
    reviews?: SportsReview[];
}

const EndorsementSection: React.FC<EndorsementSectionProps> = ({ reviews = [] }) => {
    // Only show approved reviews for public view, but keep pending for context if needed (or moderation view)
    const approvedReviews = reviews.filter(r => r.status === 'APPROVED');
    const pendingReviews = reviews.filter(r => r.status === 'PENDING');

    return (
        <CollapsibleSection title="Reviews & Endorsements" icon={<MessageSquareQuote className="w-5 h-5" />}>
            <div className="py-4">
                {reviews.length === 0 ? (
                    <div className="text-center py-10 px-6 rounded-3xl bg-white/[0.02] border border-dashed border-white/10">
                        <MessageSquareQuote className="w-10 h-10 text-white/10 mx-auto mb-3" />
                        <p className="text-sm text-white/40 italic">No verified endorsements yet.</p>
                        <p className="text-[10px] text-white/20 uppercase tracking-widest mt-2">Only verified officials can submit reviews</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {approvedReviews.map((item) => (
                            <div key={item.id} className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 relative">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                                            <BadgeCheck className="w-5 h-5 text-blue-400" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-white flex items-center gap-2">
                                                {item.reviewerName}
                                                {item.reviewerVerified && (
                                                    <span className="text-[8px] bg-blue-500 text-white px-1.5 py-0.5 rounded-full uppercase font-black">Verified</span>
                                                )}
                                            </h4>
                                            <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">{item.reviewerRole}</p>
                                        </div>
                                    </div>

                                    {item.rating && (
                                        <div className="flex items-center gap-1 bg-amber-500/10 px-2 py-1 rounded-lg">
                                            <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                                            <span className="text-xs font-bold text-amber-500">{item.rating}/5</span>
                                        </div>
                                    )}
                                </div>

                                <p className="text-white/70 text-sm leading-relaxed mb-4 italic">
                                    "{item.feedback}"
                                </p>

                                <div className="flex items-center gap-4 text-[10px] text-white/20 uppercase tracking-widest font-bold">
                                    {item.eventContext && (
                                        <div className="flex items-center gap-1.5">
                                            <ShieldCheck className="w-3 h-3" />
                                            Observed at: {item.eventContext}
                                        </div>
                                    )}
                                    <div className="flex items-center gap-1.5">
                                        <Clock className="w-3 h-3" />
                                        {new Date(item.createdAt).toLocaleDateString()}
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Display subtle pending count for transparency (if any) */}
                        {pendingReviews.length > 0 && (
                            <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-500/5 border border-amber-500/10 text-[10px] text-amber-500/60 uppercase tracking-widest font-bold">
                                <ShieldAlert className="w-3 h-3" />
                                {pendingReviews.length} endorsement{pendingReviews.length > 1 ? 's' : ''} awaiting moderation
                            </div>
                        )}
                    </div>
                )}
            </div>
        </CollapsibleSection>
    );
};

export default EndorsementSection;
