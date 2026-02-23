import { History, Users, User, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import type { TrainingHistory } from '../../types/SportsProfile';
import CollapsibleSection from './CollapsibleSection';

interface TrainingHistorySectionProps {
    history?: TrainingHistory[];
    role: string;
}

const TrainingHistorySection: React.FC<TrainingHistorySectionProps> = ({ history = [], role }) => {
    return (
        <CollapsibleSection
            title={role === 'ATHLETE' ? "Training History" : "Coaching & Engagement History"}
            icon={<History className="w-5 h-5" />}
        >
            {history.length === 0 ? (
                <p className="text-sm text-white/20 italic py-4">No historical records available.</p>
            ) : (
                <div className="space-y-4 py-4">
                    {history.map((item) => (
                        <div key={item.id} className="relative p-5 rounded-2xl bg-white/[0.03] border border-white/5 overflow-hidden">
                            {item.isCurrent && (
                                <div className="absolute top-0 right-0 bg-[var(--accent-orange)] px-3 py-1 rounded-bl-xl flex items-center gap-1.5 shadow-lg">
                                    <CheckCircle2 className="w-3 h-3 text-white" />
                                    <span className="text-[9px] font-black text-white uppercase tracking-widest">Current</span>
                                </div>
                            )}

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-[var(--accent-orange)]/10 border border-[var(--accent-orange)]/20 flex items-center justify-center flex-shrink-0">
                                    {role === 'ATHLETE' ? <User className="w-6 h-6 text-[var(--accent-orange)]" /> : <Users className="w-6 h-6 text-[var(--accent-orange)]" />}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <h4 className="text-base font-bold text-white mb-0.5">{item.entityName}</h4>
                                    <p className="text-xs text-white/40 mb-3 flex items-center gap-1.5 italic">
                                        {item.role || (role === 'ATHLETE' ? 'Head Coach' : 'Lead Trainer')}
                                    </p>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6">
                                        {item.organization && (
                                            <div className="flex items-center gap-2 text-[11px] text-white/60">
                                                <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                                                <span className="font-bold text-white/30 uppercase text-[9px] min-w-[70px]">Organization:</span>
                                                <span className="truncate">{item.organization}</span>
                                            </div>
                                        )}
                                        {item.period && (
                                            <div className="flex items-center gap-2 text-[11px] text-white/60">
                                                <Calendar className="w-3.5 h-3.5 text-white/20" />
                                                <span className="font-bold text-white/30 uppercase text-[9px] min-w-[70px]">Period:</span>
                                                <span>{item.period}</span>
                                            </div>
                                        )}
                                        {item.location && (
                                            <div className="flex items-center gap-2 text-[11px] text-white/60">
                                                <MapPin className="w-3.5 h-3.5 text-white/20" />
                                                <span className="font-bold text-white/30 uppercase text-[9px] min-w-[70px]">Location:</span>
                                                <span>{item.location}</span>
                                            </div>
                                        )}
                                        {item.specialization && (
                                            <div className="flex items-center gap-2 text-[11px] text-white/60">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-orange)]/40" />
                                                <span className="font-bold text-white/30 uppercase text-[9px] min-w-[70px]">Focus:</span>
                                                <span className="text-[var(--accent-orange)]/80 font-semibold">{item.specialization}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </CollapsibleSection>
    );
};

export default TrainingHistorySection;
