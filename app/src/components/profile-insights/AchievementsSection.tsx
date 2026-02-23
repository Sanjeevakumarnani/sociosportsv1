import { Trophy, Calendar, MapPin } from 'lucide-react';
import type { SportsAchievement } from '../../types/SportsProfile';
import CollapsibleSection from './CollapsibleSection';

interface AchievementsSectionProps {
    achievements?: SportsAchievement[];
}

const AchievementsSection: React.FC<AchievementsSectionProps> = ({ achievements = [] }) => {
    return (
        <CollapsibleSection title="Achievements & Performance" icon={<Trophy className="w-5 h-5" />} defaultOpen>
            {achievements.length === 0 ? (
                <p className="text-sm text-white/20 italic py-4">No achievements recorded yet.</p>
            ) : (
                <div className="space-y-6 py-4">
                    {achievements.map((item) => (
                        <div key={item.id} className="relative pl-6 border-l border-white/10 group">
                            <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-[var(--accent-orange)] shadow-[0_0_10px_rgba(255,102,0,0.5)] group-hover:scale-125 transition-transform" />

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
                                <h4 className="text-base font-black text-white uppercase tracking-tight">{item.title}</h4>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-widest ${item.competitionLevel === 'INTERNATIONAL' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                                        item.competitionLevel === 'NATIONAL' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' :
                                            'bg-white/5 text-white/40 border-white/10'
                                    }`}>
                                    {item.competitionLevel}
                                </span>
                            </div>

                            <p className="text-sm font-bold text-[var(--accent-orange)] mb-2">{item.result}</p>

                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/40">
                                <div className="flex items-center gap-1.5">
                                    <MapPin className="w-3.5 h-3.5" />
                                    {item.eventName}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Calendar className="w-3.5 h-3.5" />
                                    {item.year}
                                </div>
                                {item.role && (
                                    <div className="flex items-center gap-1.5 italic">
                                        Role: {item.role}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </CollapsibleSection>
    );
};

export default AchievementsSection;
