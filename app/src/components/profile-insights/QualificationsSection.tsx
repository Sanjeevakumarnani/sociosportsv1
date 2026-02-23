import { GraduationCap, Award, Building2, Calendar, ShieldCheck } from 'lucide-react';
import type { SportsQualification } from '../../types/SportsProfile';
import CollapsibleSection from './CollapsibleSection';

interface QualificationsSectionProps {
    qualifications?: SportsQualification[];
    role: string;
}

const QualificationsSection: React.FC<QualificationsSectionProps> = ({ qualifications = [], role }) => {
    return (
        <CollapsibleSection
            title={role === 'ATHLETE' ? "Education & academic Quals" : "Professional Qualifications"}
            icon={<GraduationCap className="w-5 h-5" />}
        >
            {qualifications.length === 0 ? (
                <p className="text-sm text-white/20 italic py-4">No qualification records found.</p>
            ) : (
                <div className="grid grid-cols-1 gap-4 py-4">
                    {qualifications.map((item) => (
                        <div key={item.id} className="p-4 rounded-xl bg-white/[0.03] border border-white/5 flex gap-4">
                            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                                {item.type === 'EDUCATION' ? <Building2 className="w-5 h-5 text-blue-400" /> : <Award className="w-5 h-5 text-emerald-400" />}
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="text-sm font-bold text-white leading-tight pr-2">{item.title}</h4>
                                    {item.status && (
                                        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border uppercase ${item.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                                            }`}>
                                            {item.status}
                                        </span>
                                    )}
                                </div>
                                <p className="text-xs text-white/50 mb-2 truncate">{item.institution}</p>

                                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
                                    {item.field && (
                                        <div className="text-white/40 flex items-center gap-1">
                                            <span className="font-bold text-white/30 uppercase text-[9px]">Field:</span> {item.field}
                                        </div>
                                    )}
                                    {item.duration && (
                                        <div className="text-white/40 flex items-center gap-1">
                                            <Calendar className="w-3 h-3" /> {item.duration}
                                        </div>
                                    )}
                                    {item.licenseLevel && (
                                        <div className="text-[var(--accent-orange)] font-bold flex items-center gap-1 uppercase tracking-wider">
                                            <ShieldCheck className="w-3 h-3" /> {item.licenseLevel}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </CollapsibleSection>
    );
};

export default QualificationsSection;
