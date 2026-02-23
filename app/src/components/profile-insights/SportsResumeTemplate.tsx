import React from 'react';
import type { SportsProfile } from '../../types/SportsProfile';

interface SportsResumeTemplateProps {
    profile: SportsProfile;
    id: string;
}

export const SportsResumeTemplate: React.FC<SportsResumeTemplateProps> = ({ profile, id }) => {
    return (
        <div
            id={id}
            style={{
                width: '794px', // A4 Width at 96 DPI
                padding: '40px',
                backgroundColor: '#ffffff',
                color: '#1a1a1a',
                fontFamily: "'Inter', system-ui, sans-serif",
                lineHeight: '1.5',
                position: 'relative',
                boxSizing: 'border-box'
            }}
        >
            {/* Header: Brand Logo */}
            <div style={{ marginBottom: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '20px' }}>
                <img
                    src="https://storage.googleapis.com/cloud-worker-storage/5fb7bd0b-fed9-45e0-9bc7-512a14918e97.png"
                    alt="SocioSports Logo"
                    style={{ height: '50px', objectFit: 'contain', marginBottom: '15px' }}
                />
                <div style={{ display: 'flex', gap: '25px', fontSize: '12px', color: '#64748b', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span style={{ color: '#94a3b8' }}>EMAIL:</span> {profile.email}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span style={{ color: '#94a3b8' }}>PHONE:</span> {profile.phone}
                    </div>
                </div>
            </div>

            {/* Profile Header Section */}
            <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <h1 style={{ fontSize: '36px', fontWeight: '900', margin: '0 0 5px 0', color: '#0f172a', letterSpacing: '-0.02em', textTransform: 'uppercase' }}>{profile.name}</h1>
                    <div style={{ display: 'flex', gap: '15px', fontSize: '16px', color: '#f97316', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        <span>{profile.role}</span>
                        <span style={{ color: '#e2e8f0' }}>|</span>
                        <span>{profile.sport || profile.profession}</span>
                        <span style={{ color: '#e2e8f0' }}>|</span>
                        <span style={{ color: '#64748b', fontWeight: '500' }}>{profile.location}</span>
                    </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                    <div style={{ backgroundColor: '#fff7ed', padding: '12px 20px', borderRadius: '12px', border: '1px solid #ffedd5' }}>
                        <div style={{ fontSize: '10px', fontWeight: '800', color: '#c2410c', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '2px' }}>National Sports ID</div>
                        <div style={{ fontSize: '22px', fontWeight: '900', color: '#ea580c', letterSpacing: '0.05em' }}>{profile.sportsId}</div>
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '40px' }}>
                {/* Left Column: Stats & Skills */}
                <div style={{ width: '220px', flexShrink: 0 }}>
                    {/* Athlete Profile Picture */}
                    <div style={{ marginBottom: '30px' }}>
                        <div style={{ width: '220px', height: '220px', borderRadius: '24px', overflow: 'hidden', border: '4px solid #f8fafc', backgroundColor: '#f1f5f9', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}>
                            <img
                                src={profile.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=1a1a2e&color=fff&bold=true&size=512`}
                                alt={profile.name}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                    </div>

                    {/* Athlete Stats */}
                    <div style={{ marginBottom: '30px', backgroundColor: '#f8fafc', padding: '20px', borderRadius: '20px', border: '1px solid #f1f5f9' }}>
                        <h3 style={{ fontSize: '11px', fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', marginBottom: '15px' }}>Physical Vitals</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                                <span style={{ color: '#64748b', fontWeight: '500' }}>Age</span>
                                <span style={{ fontWeight: '700', color: '#0f172a' }}>{profile.age || '24'} yrs</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                                <span style={{ color: '#64748b', fontWeight: '500' }}>Height</span>
                                <span style={{ fontWeight: '700', color: '#0f172a' }}>{profile.height || '188 cm'}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                                <span style={{ color: '#64748b', fontWeight: '500' }}>Weight</span>
                                <span style={{ fontWeight: '700', color: '#0f172a' }}>{profile.weight || '82 kg'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Certifications (Brief) */}
                    {profile.certificates && (
                        <div style={{ marginBottom: '25px' }}>
                            <h3 style={{ fontSize: '12px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', borderBottom: '1px solid #f1f5f9', paddingBottom: '5px', marginBottom: '12px' }}>Certifications</h3>
                            <ul style={{ padding: '0 0 0 15px', margin: '0', fontSize: '12px', color: '#475569' }}>
                                {JSON.parse(profile.certificates).map((cert: string, idx: number) => (
                                    <li key={idx} style={{ marginBottom: '5px' }}>{cert}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Branding Watermark */}
                    <div style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #f1f5f9' }}>
                        <img
                            src="https://storage.googleapis.com/cloud-worker-storage/d7e1ea71-7002-4fd5-87bd-87c669e2624a.png"
                            alt="SocioSports Logo"
                            style={{ height: '35px', objectFit: 'contain', marginBottom: '8px' }}
                        />
                        <div style={{ fontSize: '10px', color: '#cbd5e1', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Verified Digital Sports Resume</div>
                    </div>
                </div>

                {/* Right Column: Experience & Details */}
                <div style={{ flex: 1 }}>
                    {/* Athlete Story / Bio */}
                    <div style={{ marginBottom: '25px' }}>
                        <h3 style={{ fontSize: '12px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', borderBottom: '1px solid #f1f5f9', paddingBottom: '5px', marginBottom: '10px' }}>The Athlete Story</h3>
                        <p style={{ fontSize: '13px', color: '#334155', margin: '0', textAlign: 'justify' }}>
                            {profile.qualifications || "A professional athlete dedicated to excellence in their sport. Known for strong leadership, technical proficiency, and a consistent track record of performance in competitive environments."}
                        </p>
                    </div>

                    {/* Achievements */}
                    {profile.achievements && profile.achievements.length > 0 && (
                        <div style={{ marginBottom: '25px' }}>
                            <h3 style={{ fontSize: '12px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', borderBottom: '1px solid #f1f5f9', paddingBottom: '5px', marginBottom: '10px' }}>Key achievements</h3>
                            {profile.achievements.map((ach, idx) => (
                                <div key={idx} style={{ marginBottom: '12px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ fontWeight: '700', fontSize: '14px', color: '#0f172a' }}>{ach.title}</div>
                                        <div style={{ fontSize: '12px', color: '#f97316', fontWeight: '700' }}>{ach.result}</div>
                                    </div>
                                    <div style={{ fontSize: '12px', color: '#64748b' }}>{ach.eventName} ({ach.year}) • {ach.competitionLevel}</div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Training History */}
                    {profile.trainingHistory && profile.trainingHistory.length > 0 && (
                        <div style={{ marginBottom: '25px' }}>
                            <h3 style={{ fontSize: '12px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', borderBottom: '1px solid #f1f5f9', paddingBottom: '5px', marginBottom: '10px' }}>Training & Affiliations</h3>
                            {profile.trainingHistory.map((history, idx) => (
                                <div key={idx} style={{ marginBottom: '8px', fontSize: '13px' }}>
                                    <strong>{history.entityName}</strong> <span style={{ color: '#94a3b8' }}>at</span> {history.organization}
                                    <span style={{ float: 'right', fontSize: '11px', color: '#64748b' }}>{history.period}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Reviews / Feedback */}
                    {profile.reviews && profile.reviews.length > 0 && (
                        <div style={{ marginBottom: '25px' }}>
                            <h3 style={{ fontSize: '12px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', borderBottom: '1px solid #f1f5f9', paddingBottom: '5px', marginBottom: '10px' }}>Verified Feedback</h3>
                            {profile.reviews.slice(0, 2).map((rev, idx) => (
                                <div key={idx} style={{ backgroundColor: '#f8fafc', padding: '10px', borderRadius: '6px', marginBottom: '10px', fontSize: '12px', fontStyle: 'italic', borderLeft: '3px solid #f97316', color: '#475569' }}>
                                    "{rev.feedback}"
                                    <div style={{ marginTop: '5px', fontStyle: 'normal', fontSize: '10px', fontWeight: '700', color: '#64748b' }}>
                                        — {rev.reviewerName}, {rev.reviewerRole}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Footer Information */}
            <div style={{ position: 'absolute', bottom: '20px', left: '40px', right: '40px', fontSize: '9px', color: '#94a3b8', textAlign: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
                This is a verified SocioSports Digital Resume generated on {new Date().toLocaleDateString()}. To verify the authenticity of this profile, scan the QR code on the live digital profile or contact SocioSports Support.
            </div>
        </div>
    );
};
