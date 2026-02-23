import { Briefcase, Check, X, MapPin, Globe } from 'lucide-react';
import type { RecruitmentStatus } from '../../types/SportsProfile';
import CollapsibleSection from './CollapsibleSection';

interface OpportunitiesSectionProps {
    status?: RecruitmentStatus;
    role: string;
}

const OpportunitiesSection: React.FC<OpportunitiesSectionProps> = ({ status, role }) => {
    // Default values if no status record exists
    const s = status || {
        isOpenToTrials: false,
        isOpenToScholarships: false,
        isOpenToClubs: false,
        isOpenToSponsorships: false,
        isOpenToHiring: false,
        isOpenToContracts: false,
        isOpenToAcademies: false,
        isOpenToCamps: false,
        isRelocationWilling: false,
        preferredRegions: 'Not specified',
        preferredRoles: 'As per expertise'
    };

    const StatusBadge = ({ label, active }: { label: string; active: boolean }) => (
        <div className={`flex items-center justify-between p-3 rounded-xl border transition-all ${active ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-white/[0.02] border-white/5 text-white/20'
            }`}>
            <span className="text-xs font-bold uppercase tracking-wider">{label}</span>
            {active ? <Check className="w-4 h-4" /> : <X className="w-4 h-4 opacity-30" />}
        </div>
    );

    return (
        <CollapsibleSection title="Opportunities & Availability" icon={<Briefcase className="w-5 h-5" />}>
            <div className="py-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {role === 'ATHLETE' ? (
                        <>
                            <StatusBadge label="Open to Trials" active={s.isOpenToTrials} />
                            <StatusBadge label="Scholarships" active={s.isOpenToScholarships} />
                            <StatusBadge label="Club Opportunities" active={s.isOpenToClubs} />
                            <StatusBadge label="Sponsorships" active={s.isOpenToSponsorships} />
                        </>
                    ) : (
                        <>
                            <StatusBadge label="Open to Hiring" active={s.isOpenToHiring} />
                            <StatusBadge label="Short-term Contracts" active={s.isOpenToContracts} />
                            <StatusBadge label="Academy Roles" active={s.isOpenToAcademies} />
                            <StatusBadge label="Specialized Camps" active={s.isOpenToCamps} />
                        </>
                    )}
                </div>

                <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                        <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                            <Globe className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                            <p className="text-[10px] uppercase text-white/30 font-black tracking-widest mb-1">Mobility & Relocation</p>
                            <div className="flex items-center gap-2">
                                <span className={`text-sm font-bold ${s.isRelocationWilling ? 'text-emerald-400' : 'text-white/40'}`}>
                                    {s.isRelocationWilling ? 'Willing to relocate' : 'Prefers local engagement'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                            <MapPin className="w-5 h-5 text-amber-400" />
                        </div>
                        <div>
                            <p className="text-[10px] uppercase text-white/30 font-black tracking-widest mb-1">Preferred Regions</p>
                            <p className="text-sm font-bold text-white capitalize">{s.preferredRegions || 'Global'}</p>
                        </div>
                    </div>
                </div>
            </div>
        </CollapsibleSection>
    );
};

export default OpportunitiesSection;
