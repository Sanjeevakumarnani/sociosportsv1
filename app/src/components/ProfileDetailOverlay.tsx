import { useEffect, useRef, useState } from 'react';
import { X, MapPin, Trophy, Award, BadgeCheck, Ruler, Weight, CalendarDays, GraduationCap, ShieldCheck, Download, Loader2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SportsProfile } from '../types/SportsProfile';
import { profileExportService } from '../services/profileExportService';
import { toast } from 'react-hot-toast';

// Modular Sections
import AchievementsSection from './profile-insights/AchievementsSection';
import QualificationsSection from './profile-insights/QualificationsSection';
import TrainingHistorySection from './profile-insights/TrainingHistorySection';
import OpportunitiesSection from './profile-insights/OpportunitiesSection';
import EndorsementSection from './profile-insights/EndorsementSection';
import { SportsResumeTemplate } from './profile-insights/SportsResumeTemplate';

interface ProfileDetailOverlayProps {
    profile: SportsProfile;
    isOpen: boolean;
    onClose: () => void;
}

const ProfileDetailOverlay: React.FC<ProfileDetailOverlayProps> = ({ profile: initialProfile, isOpen, onClose }) => {
    const overlayRef = useRef<HTMLDivElement>(null);
    const [isExporting, setIsExporting] = useState(false);

    // Ultimate Realism Mock Data fallbacks
    const profile = {
        ...initialProfile,
        age: initialProfile.age || 24,
        height: initialProfile.height || "188 cm (6'2\")",
        weight: initialProfile.weight || "82 kg",
        location: initialProfile.location || "Hyderabad, Telangana",
        sport: initialProfile.sport || "Professional Volleyball",
        qualifications: initialProfile.qualifications || "A professional athlete with over 8 years of competitive experience in national leagues. Known for high vertical reach and exception leadership on court. Certified by SAI and FIVB with a focus on high-performance training systems.",
        achievements: initialProfile.achievements?.length ? initialProfile.achievements : [
            { id: '1', title: 'National Gold medalist', competitionLevel: 'NATIONAL', eventName: 'Federation Cup Volleyball', year: 2023, result: 'WINNER' },
            { id: '2', title: 'Inter-State MVP', competitionLevel: 'STATE', eventName: 'Prime Volleyball League (PVL)', year: 2022, result: 'BEST OFFENSIVE PLAYER' },
            { id: '3', title: 'District Captain', competitionLevel: 'DISTRICT', eventName: 'Hyderabad Open', year: 2021, result: 'WINNER' }
        ],
        qualificationsList: initialProfile.qualificationsList?.length ? initialProfile.qualificationsList : [
            { id: '1', type: 'EDUCATION' as const, title: 'B.A. (Sports Management)', institution: 'TNPESU', status: 'COMPLETED' },
            { id: '2', type: 'CERTIFICATION' as const, title: 'FIVB Level 1 Coaching LICENSE', institution: 'FIVB Development Center', licenseLevel: 'International Elite' }
        ],
        trainingHistory: initialProfile.trainingHistory?.length ? initialProfile.trainingHistory : [
            { id: '1', entityName: 'National Center of Excellence', organization: 'SAI', location: 'Bangalore', period: '2021 - Present', isCurrent: true, role: 'Lead Outside Hitter' },
            { id: '2', entityName: 'Hyderabad Black Hawks', organization: 'PVL', location: 'Hyderabad', period: '2022 - 2023', isCurrent: false, role: 'Starting Lineup' }
        ],
        recruitmentStatus: initialProfile.recruitmentStatus || {
            id: '1',
            isOpenToTrials: true,
            isOpenToScholarships: false,
            isOpenToClubs: true,
            isOpenToSponsorships: true,
            isOpenToHiring: false,
            isOpenToContracts: true,
            isOpenToAcademies: false,
            isOpenToCamps: true,
            isRelocationWilling: true,
            preferredRegions: 'India, Europe, Middle East',
            preferredRoles: 'Outside Hitter / Attack'
        },
        reviews: initialProfile.reviews?.length ? initialProfile.reviews : [
            { id: '1', reviewerName: 'Arjun Reddy', reviewerRole: 'Chief Scout - PVL', feedback: 'Rohith possesses one of the most explosive vertical jumps I have seen in the domestic circuit. His work ethic is commendable.', status: 'APPROVED' as const, reviewerVerified: true, createdAt: new Date().toISOString() },
            { id: '2', reviewerName: 'Dr. Neha Sharma', reviewerRole: 'Sports Scientist', feedback: 'Physically elite. His recovery metrics and agility are in the top 5% of tested athletes this season.', status: 'APPROVED' as const, reviewerVerified: true, createdAt: new Date().toISOString() }
        ]
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose]);

    const handleDownload = async () => {
        setIsExporting(true);
        try {
            await profileExportService.exportToPDF(profile, 'sports-resume-pdf-template');
            toast.success('Resume exported successfully');
        } catch (error) {
            toast.error('Failed to export profile');
            console.error(error);
        } finally {
            setIsExporting(false);
        }
    };

    if (!isOpen) return null;

    const isAthlete = profile.role === 'ATHLETE';

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                {/* Dimmed backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    onClick={onClose}
                />

                {/* Overlay Content */}
                <motion.div
                    ref={overlayRef}
                    id="profile-overlay-content"
                    initial={{ opacity: 0, scale: 0.92, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92, y: 30 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    className="relative w-full max-w-5xl h-[85vh] max-h-[800px] bg-gradient-to-br from-[#0c1220] to-[#080c14] rounded-[40px] border border-white/10 shadow-3xl overflow-hidden flex flex-col md:flex-row"
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Profile of ${profile.name}`}
                >
                    {/* Header Controls (Hidden in PDF) */}
                    <div className="absolute top-6 right-6 z-20 flex gap-3 pdf-hide">
                        <button
                            onClick={handleDownload}
                            disabled={isExporting}
                            className="bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 text-[10px] font-black uppercase tracking-[0.2em] text-white flex items-center gap-2 transition-all hover:scale-105"
                        >
                            {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                            Export Profile
                        </button>
                        <button
                            onClick={onClose}
                            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all hover:rotate-90 duration-300 border border-white/10"
                            aria-label="Close profile"
                        >
                            <X className="w-5 h-5 text-white" />
                        </button>
                    </div>

                    {/* LEFT: Profile Image & Identity */}
                    <div className="md:w-[42%] w-full flex-shrink-0 relative bg-[#0a0f1d] flex flex-col items-center justify-center p-8 md:p-12 border-b md:border-b-0 md:border-r border-white/5">
                        {/* Subtle background glow */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-[var(--accent-orange)]/5 to-transparent pointer-events-none opacity-50" />

                        {/* Profile image - Refined border */}
                        <div className="relative z-10 mb-8">
                            <div className="w-48 h-48 md:w-64 md:h-64 rounded-[40px] p-1 bg-gradient-to-br from-[var(--accent-orange)]/30 via-white/5 to-white/10 shadow-2xl shadow-orange-500/5 transition-transform hover:scale-[1.01] duration-500">
                                <div className="w-full h-full rounded-[38px] overflow-hidden bg-[#0c1220] border-[4px] border-[#0a0f1d]">
                                    <img
                                        crossOrigin="anonymous"
                                        src={profile.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=1a1a2e&color=fff&bold=true&size=512`}
                                        alt={profile.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Name & Role */}
                        <div className="text-center z-10">
                            <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight leading-tight mb-2">
                                {profile.name}
                            </h1>

                            <div className="flex items-center justify-center gap-2 mb-4 bg-green-500/10 px-4 py-1.5 rounded-full border border-green-500/20">
                                <ShieldCheck className="w-4 h-4 text-green-500" />
                                <span className="text-xs font-bold text-green-500 uppercase tracking-widest">Verified Member</span>
                            </div>

                            <span className={`inline-block px-5 py-2 rounded-xl text-[11px] font-black uppercase tracking-[0.2em] border shadow-lg ${isAthlete
                                ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                }`}>
                                {profile.role}
                            </span>
                        </div>

                        {/* Sports ID - Frameless Style */}
                        <div className="mt-8 text-center bg-white/[0.03] p-6 rounded-3xl border border-white/5 w-full">
                            <p className="text-[10px] uppercase text-white/30 tracking-[0.3em] font-bold mb-2">National Sports ID</p>
                            <div className="flex items-center gap-2.5 justify-center">
                                <BadgeCheck className="w-5 h-5 text-[var(--accent-orange)]" />
                                <p className="text-2xl font-mono font-black text-[var(--accent-orange)] tracking-widest">{profile.sportsId}</p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: Details & Modular Insights */}
                    <div className="md:w-[58%] w-full flex-1 overflow-y-auto p-8 md:p-12 custom-scrollbar">
                        <div className="flex items-center justify-between mb-10">
                            <h2 className="text-xl font-bold text-white uppercase tracking-widest border-l-4 border-[var(--accent-orange)] pl-4">Profile Insights</h2>
                        </div>

                        {/* Core Stats */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10 mb-12">
                            <InfoField label="Born" value={profile.age ? `${profile.age} years old` : undefined} />
                            <InfoField label={isAthlete ? 'Discipline' : 'Expertise'} value={profile.sport || profile.profession} />
                            <InfoField label="Height" value={profile.height} />
                            <InfoField label="Weight" value={profile.weight} />
                            <InfoField label="Base Location" value={profile.location} fullWidth />
                        </div>

                        {/* Modular Expansion Sections */}
                        <div className="space-y-4">
                            <AchievementsSection achievements={profile.achievements} />
                            <QualificationsSection qualifications={profile.qualificationsList} role={profile.role} />
                            <TrainingHistorySection history={profile.trainingHistory} role={profile.role} />
                            <OpportunitiesSection status={profile.recruitmentStatus} role={profile.role} />
                            <EndorsementSection reviews={profile.reviews} />
                        </div>

                        {/* Story / Biography */}
                        {profile.qualifications && (
                            <div className="mt-10 p-8 rounded-[32px] bg-white/[0.02] border border-white/5 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <Sparkles className="w-12 h-12 text-white" />
                                </div>
                                <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-orange)]" />
                                    The Athlete Story
                                </h3>
                                <p className="text-white/70 text-sm md:text-base leading-relaxed italic pr-12">
                                    "{profile.qualifications}"
                                </p>
                            </div>
                        )}

                        <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between text-[10px] uppercase tracking-widest font-black text-white/10">
                            <span>SocioSports Alpha System</span>
                            <span>Network Node: {profile.id.slice(0, 8)}</span>
                        </div>
                    </div>
                </motion.div>

                {/* Hidden Resume Template for PDF Export */}
                <div style={{ position: 'absolute', left: '-9999px', top: 0 }}>
                    <SportsResumeTemplate profile={profile} id="sports-resume-pdf-template" />
                </div>
            </div >
        </AnimatePresence >
    );
};

const InfoField = ({ label, value, fullWidth }: { label: string; value?: string; fullWidth?: boolean }) => (
    <div className={`${fullWidth ? 'sm:col-span-2' : ''}`}>
        <p className="text-[11px] uppercase text-white/30 tracking-[0.2em] font-bold mb-1">{label}</p>
        <p className={`text-lg font-bold ${value ? 'text-white' : 'text-white/20 italic font-medium'}`}>
            {value || 'Information pending'}
        </p>
    </div>
);

export default ProfileDetailOverlay;
