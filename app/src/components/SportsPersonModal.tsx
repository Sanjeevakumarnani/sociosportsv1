import React, { useRef, useEffect, useState } from 'react';
import {
  X, User, Mail, Phone, MapPin, Award, ChevronDown,
  CheckCircle, Loader2, ArrowRight, ArrowLeft, Camera, Download,
  Briefcase, Globe, ShieldCheck, Trophy, Sparkles
} from 'lucide-react';
import { generateIdCard } from '../utils/generateIdCard';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';
import { toast } from 'react-hot-toast';
import { useGoogleLogin } from '@react-oauth/google';

interface SportsPersonModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultIdentity?: Identity;
}

const sports = [
  'Cricket', 'Football', 'Badminton', 'Basketball', 'Athletics',
  'Tennis', 'Hockey', 'Kabaddi', 'Swimming', 'Boxing',
  'Wrestling', 'Table Tennis', 'Volleyball', 'Archery', 'Other'
];

type RegistrationStep = 'METHOD' | 'PHONE' | 'OTP' | 'EMAIL_REG' | 'EMAIL_OTP' | 'IDENTITY' | 'DETAILS' | 'PROFILE' | 'WELCOME' | 'WELCOME_APP';
type Identity = 'GENERAL' | 'TRAINER' | 'ATHLETE' | null;

const SportsPersonModal: React.FC<SportsPersonModalProps> = ({ isOpen, onClose, defaultIdentity = null }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  useFocusTrap(modalRef, isOpen, onClose);

  const [step, setStep] = useState<RegistrationStep>('METHOD');
  const [identity, setIdentity] = useState<Identity>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [sportsId, setSportsId] = useState('');
  const [otpSource, setOtpSource] = useState<'phone' | 'email'>('phone');

  const [formData, setFormData] = useState({
    phone: '',
    otp: '',
    fullName: '',
    email: '',
    profession: '',
    location: '',
    sport: '',
    experience: '',
    age: '',
    height: '',
    weight: '',
    qualifications: '',
    certificates: '',
  });

  const [isSportDropdownOpen, setIsSportDropdownOpen] = useState(false);

  const otpInputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Generate ID logic moved to identity selection for correct prefix
      if (defaultIdentity) {
        setIdentity(defaultIdentity);
      }
    } else {
      document.body.style.overflow = '';
      setTimeout(() => setStep('METHOD'), 300);
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Update ID when identity changes
  useEffect(() => {
    if (!identity && !defaultIdentity) return;

    const currentIdentity = identity || defaultIdentity;
    let prefix = 'SS';

    if (currentIdentity === 'ATHLETE') prefix = 'AT';
    else if (currentIdentity === 'TRAINER') prefix = 'CO';

    const randomNum = Math.floor(100000 + Math.random() * 900000);
    setSportsId(`${prefix}${randomNum}`);
  }, [identity, defaultIdentity]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSendOTP = async () => {
    if (!formData.phone || formData.phone.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }
    setIsLoading(true);
    try {
      await api.otp.sendPhone(formData.phone, 'athlete_identity');
      toast.success('Code sent! Please check your phone.');
      setOtpSource('phone');
      setFormData(prev => ({ ...prev, otp: '' }));
      setStep('OTP');
    } catch (error: any) {
      toast.error(error.message || 'Failed to send code');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendEmailOTP = async () => {
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    setIsLoading(true);
    try {
      await api.otp.send(formData.email, 'athlete_identity');
      toast.success('Verification code sent to your email!');
      setOtpSource('email');
      setFormData(prev => ({ ...prev, otp: '' }));
      setStep('EMAIL_OTP');
    } catch (error: any) {
      if (error instanceof TypeError) {
        toast.error('Could not reach server. Please check if the backend is running.');
      } else {
        toast.error(error.message || 'Failed to send verification code');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setIsLoading(true);
      try {
        // In a real scenario, we might need to fetch user info if the credential is not enough
        // but often the tokenResponse contains what we need or the backend handles it.
        // For @react-oauth/google, we usually get an access token.
        // However, the backend expects a 'credential' (ID Token).
        // Let's assume we use the implicit flow or fetch user info.
        // Actually, many popular setups use the 'credential' from the GoogleLogin component
        // but useGoogleLogin hook gives an access_token.
        // Let's stick to the simplest workable way: fetch user info from google api
        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });
        const googleUser = await res.json();

        // Now "login" to our backend with these details
        const response = await api.googleAuth({ access_token: tokenResponse.access_token });
        if (response.token) {
          localStorage.setItem('token', response.token);
          localStorage.setItem('user', JSON.stringify(response.user));
        }

        // Skip directly to IDENTITY since Google already verified the user
        setFormData(prev => ({
          ...prev,
          email: googleUser.email,
          fullName: googleUser.name,
        }));
        setProfileImage(googleUser.picture);
        setStep('IDENTITY');
        toast.success(`Welcome ${googleUser.name}! Let's set up your profile.`);
      } catch (error) {
        toast.error('Google login failed');
      } finally {
        setIsLoading(false);
      }
    },
    onError: () => toast.error('Google Login Failed'),
  });

  const handleVerifyOTP = async () => {
    if (formData.otp.length < 6) {
      toast.error('Please enter the 6-digit code');
      return;
    }
    setIsLoading(true);
    try {
      const identifier = otpSource === 'email' ? formData.email : formData.phone;
      const res = await api.otp.verify(identifier, formData.otp, 'athlete_identity', otpSource);
      if (res.success) {
        toast.success('Verified successfully!');
        setStep('IDENTITY');
      } else {
        toast.error('Invalid or expired code');
      }
    } catch (error) {
      toast.error('Verification failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be under 5MB');
      return;
    }

    setIsLoading(true);
    try {
      const res = await api.uploadProfile(file);
      setProfileImage(res.url);
      toast.success('Photo uploaded!');
    } catch (error) {
      toast.error('Upload failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinish = async () => {
    if (!formData.fullName || !formData.email) {
      toast.error('Please fill in your name and email');
      return;
    }
    setIsLoading(true);
    try {

      // First, create the formal inquiry entry
      await api.createInquiry({
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        subject: `New ${identity} Registration`,
        message: `Identity: ${identity} | Sport: ${formData.sport} | Location: ${formData.location} | ID: ${sportsId}`
      });

      // Then, trigger the welcome/ID email
      await api.finishRegistration({
        email: formData.email,
        name: formData.fullName,
        sportsId,
        role: identity
      });

      // Save public profile for search
      try {
        await api.sportsProfiles.create({
          sportsId,
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          role: identity,
          sport: identity === 'ATHLETE' ? formData.sport : undefined,
          profession: identity === 'TRAINER' ? formData.profession : undefined,
          location: formData.location,
          image: profileImage,
          age: formData.age || undefined,
          height: formData.height || undefined,
          weight: formData.weight || undefined,
        });
      } catch (err) {
        console.error('Failed to save public profile:', err);
        // Don't block success flow if this fails, they still got the email
      }

      setStep('WELCOME');
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || 'Failed to complete registration');
    } finally {
      setIsLoading(false);
    }
  };

  const resetAndClose = () => {
    setFormData({
      phone: '', otp: '', fullName: '', email: '',
      profession: '', location: '', sport: '', experience: '',
      age: '', height: '', weight: '', qualifications: '', certificates: ''
    });
    setStep('METHOD');
    setIdentity(null);
    setProfileImage(null);
    setOtpSource('phone');
    onClose();
  };

  const renderStep = () => {
    switch (step) {
      case 'METHOD':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-black text-white mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Join the Movement</h2>
              <p className="text-[var(--text-secondary)]">Choose your preferred registration method</p>
            </div>

            <div className="grid gap-4">
              <button
                onClick={() => loginWithGoogle()}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-white text-black font-bold hover:bg-gray-100 transition-all border border-white/10 disabled:opacity-50"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <>
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
                    Continue with Google
                  </>
                )}
              </button>

              <div className="flex items-center gap-4 my-2">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-white/30 text-xs font-bold uppercase tracking-wider">or</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              <button
                onClick={() => setStep('PHONE')}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-white/5 text-white font-bold hover:bg-white/10 transition-all border border-white/10 group"
              >
                <Phone className="w-5 h-5 text-[var(--accent-orange)] group-hover:scale-110 transition-transform" />
                Continue with Phone
              </button>

              <button
                onClick={() => setStep('EMAIL_REG')}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-white/5 text-white font-bold hover:bg-white/10 transition-all border border-white/10 group"
              >
                <Mail className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                Continue with Email
              </button>
            </div>
          </motion.div>
        );

      case 'EMAIL_REG':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <button onClick={() => setStep('METHOD')} className="flex items-center gap-1 text-[var(--accent-orange)] text-sm font-medium mb-4">
              <ArrowLeft className="w-4 h-4" /> Back to methods
            </button>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-black text-white mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Email Verification</h2>
              <p className="text-[var(--text-secondary)]">We'll send a verification code to your email</p>
            </div>

            <div>
              <label className="text-xs font-bold text-white/50 uppercase tracking-wider ml-1 mb-1.5 block">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[var(--accent-orange)] focus:outline-none transition-all"
                aria-label="Email address"
              />
            </div>

            <button
              onClick={handleSendEmailOTP}
              disabled={isLoading}
              className="w-full btn-primary py-4 text-lg font-bold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Verify'} <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        );

      case 'EMAIL_OTP':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <button onClick={() => setStep('EMAIL_REG')} className="flex items-center gap-1 text-[var(--accent-orange)] text-sm font-medium mb-4">
              <ArrowLeft className="w-4 h-4" /> Change Email
            </button>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-black text-white mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Verify OTP</h2>
              <p className="text-[var(--text-secondary)]">Enter the code sent to {formData.email}</p>
              <p className="text-[10px] text-white/20 mt-1 uppercase tracking-widest">(Check your inbox or spam folder)</p>
            </div>
            <div className="grid grid-cols-6 gap-3">
              {[...Array(6)].map((_, i) => (
                <input
                  key={i}
                  ref={el => { otpInputs.current[i] = el; }}
                  type="text"
                  maxLength={1}
                  aria-label={`OTP digit ${i + 1}`}
                  className="w-full aspect-square text-center text-xl font-bold rounded-xl bg-white/5 border border-white/10 text-white focus:border-[var(--accent-orange)] focus:ring-1 focus:ring-[var(--accent-orange)]"
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val && i < 5) otpInputs.current[i + 1]?.focus();
                    const newOtp = Array.from({ length: 6 }, (_, idx) => formData.otp[idx] || '');
                    newOtp[i] = val;
                    setFormData(prev => ({ ...prev, otp: newOtp.join('') }));
                  }}
                />
              ))}
            </div>
            <button
              onClick={handleVerifyOTP}
              disabled={isLoading}
              className="w-full btn-primary py-4 text-lg font-bold disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Verify & Continue'}
            </button>
          </motion.div>
        );

      case 'PHONE':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-black text-white mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Registration</h2>
              <p className="text-[var(--text-secondary)]">Enter your mobile number to get started</p>
            </div>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 border-r border-white/10 pr-3">
                <span className="text-white font-bold">🇮🇳 +91</span>
              </div>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full pl-24 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-white text-lg focus:outline-none focus:border-[var(--accent-orange)] transition-all"
              />
            </div>
            <button
              onClick={handleSendOTP}
              disabled={isLoading}
              className="w-full btn-primary py-4 text-lg font-bold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send OTP'} <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        );

      case 'OTP':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <button onClick={() => setStep('PHONE')} className="flex items-center gap-1 text-[var(--accent-orange)] text-sm font-medium mb-4">
              <ArrowLeft className="w-4 h-4" /> Change Number

            </button>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-black text-white mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Verify OTP</h2>
              <p className="text-[var(--text-secondary)]">Enter the code sent to {formData.phone}</p>
              <p className="text-[10px] text-white/20 mt-1 uppercase tracking-widest">(Logged to server console)</p>
            </div>
            <div className="grid grid-cols-6 gap-3">
              {[...Array(6)].map((_, i) => (
                <input
                  key={i}
                  ref={el => { otpInputs.current[i] = el; }}
                  type="text"
                  maxLength={1}
                  className="w-full aspect-square text-center text-xl font-bold rounded-xl bg-white/5 border border-white/10 text-white focus:border-[var(--accent-orange)] focus:ring-1 focus:ring-[var(--accent-orange)]"
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val && i < 5) otpInputs.current[i + 1]?.focus();
                    const newOtp = Array.from({ length: 6 }, (_, idx) => formData.otp[idx] || '');
                    newOtp[i] = val;
                    setFormData(prev => ({ ...prev, otp: newOtp.join('') }));
                  }}
                />
              ))}
            </div>
            <button
              onClick={handleVerifyOTP}
              disabled={isLoading}
              className="w-full btn-primary py-4 text-lg font-bold disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Verify & Continue'}
            </button>
          </motion.div>
        );

      case 'IDENTITY':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h2 className="text-2xl font-black text-white mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Choose Your Identity</h2>
              <p className="text-[var(--text-secondary)]">How would you like to use SocioSports?</p>
            </div>
            <div className="grid gap-4">
              {[
                {
                  id: 'GENERAL',
                  label: 'General Citizen',
                  icon: User,
                  desc: 'Follow sports and join communities',
                  gradient: 'from-blue-500/20 to-cyan-500/20',
                  accent: 'blue'
                },
                {
                  id: 'ATHLETE',
                  label: 'Sportsman / Athlete',
                  icon: Trophy,
                  desc: 'Compete, track performance and grow',
                  gradient: 'from-orange-500/20 to-red-500/20',
                  accent: 'orange'
                },
                {
                  id: 'TRAINER',
                  label: 'Trainer / Coach',
                  icon: Award,
                  desc: 'Manage athletes and grow your brand',
                  gradient: 'from-purple-500/20 to-pink-500/20',
                  accent: 'purple'
                },
              ].map((role) => (
                <button
                  key={role.id}
                  onClick={() => setIdentity(role.id as Identity)}
                  className={`flex items-center gap-5 p-5 rounded-3xl border transition-all duration-300 relative overflow-hidden group ${identity === role.id
                    ? `bg-gradient-to-r ${role.gradient} border-[var(--accent-orange)] shadow-[0_0_30px_rgba(249,115,22,0.15)]`
                    : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/[0.07]'
                    }`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${identity === role.id ? 'bg-[var(--accent-orange)] text-white' : 'bg-white/10 text-white/50'
                    }`}>
                    <role.icon className="w-7 h-7" />
                  </div>
                  <div className="text-left flex-1">
                    <h3 className="text-white text-lg font-black tracking-tight">{role.label}</h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{role.desc}</p>
                  </div>

                  {identity === role.id && (
                    <div className="absolute top-4 right-4 animate-pulse">
                      <div className="w-2 h-2 rounded-full bg-[var(--accent-orange)] shadow-[0_0_10px_var(--accent-orange)]" />
                    </div>
                  )}
                </button>
              ))}
            </div>
            <button
              disabled={!identity}
              onClick={() => setStep('DETAILS')}
              className="w-full btn-primary py-4 text-lg font-bold disabled:opacity-50"
            >
              Continue
            </button>
          </motion.div>
        );

      case 'DETAILS':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-5"
          >
            <div className="text-center mb-4">
              <h2 className="text-2xl font-black text-white mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {identity === 'TRAINER' ? 'Trainer Registration' : 'Basic Details'}
              </h2>
              <p className="text-[var(--text-secondary)]">A few more things to set up your profile</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-white/50 uppercase tracking-wider ml-1 mb-1.5 block">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[var(--accent-orange)] focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-white/50 uppercase tracking-wider ml-1 mb-1.5 block">Email Address (For ID Delivery)</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[var(--accent-orange)] focus:outline-none transition-all"
                />
              </div>

              {identity === 'TRAINER' ? (
                <div>
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wider ml-1 mb-1.5 block">Profession Title</label>
                  <input
                    type="text"
                    name="profession"
                    value={formData.profession}
                    onChange={handleChange}
                    placeholder="e.g. Senior Cricket Coach"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[var(--accent-orange)] focus:outline-none transition-all"
                  />
                </div>
              ) : (
                <div>
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wider ml-1 mb-1.5 block">Interests / Sports</label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsSportDropdownOpen(!isSportDropdownOpen)}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white focus:border-[var(--accent-orange)] focus:outline-none cursor-pointer flex items-center justify-between transition-all hover:bg-white/15"
                    >
                      <span className={formData.sport ? "text-white" : "text-white/30"}>
                        {formData.sport || "Select a sport"}
                      </span>
                      <ChevronDown className={`w-4 h-4 text-white/40 transition-transform duration-300 ${isSportDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {isSportDropdownOpen && (
                        <>
                          <div
                            className="fixed inset-0 z-40"
                            onClick={() => setIsSportDropdownOpen(false)}
                          />
                          <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="absolute left-0 right-0 top-full mt-2 z-50 py-2 rounded-2xl bg-[#1a1a2e] border border-white/10 shadow-2xl max-h-60 overflow-y-auto scrollbar-hide"
                            style={{ backdropFilter: 'blur(20px)' }}
                          >
                            {sports.map(s => (
                              <button
                                key={s}
                                type="button"
                                onClick={() => {
                                  setFormData(prev => ({ ...prev, sport: s }));
                                  setIsSportDropdownOpen(false);
                                }}
                                className={`w-full px-5 py-3 text-left transition-colors flex items-center justify-between group ${formData.sport === s ? 'bg-[var(--accent-orange)] text-white' : 'text-white/70 hover:bg-white/5 hover:text-white'
                                  }`}
                              >
                                <span className="font-medium">{s}</span>
                                {formData.sport === s && (
                                  <CheckCircle className="w-4 h-4 text-white" />
                                )}
                              </button>
                            ))}
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs font-bold text-white/50 uppercase tracking-wider ml-1 mb-1.5 block">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City, State"
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[var(--accent-orange)] focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wider ml-1 mb-1.5 block">Age</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="24"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[var(--accent-orange)] focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wider ml-1 mb-1.5 block">Height</label>
                  <input
                    type="text"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                    placeholder={"5'11\""}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[var(--accent-orange)] focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wider ml-1 mb-1.5 block">Weight</label>
                  <input
                    type="text"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    placeholder="75kg"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[var(--accent-orange)] focus:outline-none transition-all"
                  />
                </div>
              </div>

            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setStep('IDENTITY')}
                className="w-1/3 py-4 rounded-xl bg-white/5 text-white font-bold border border-white/10 hover:bg-white/10 transition-all"
              >
                Back
              </button>
              <button
                onClick={() => setStep('PROFILE')}
                className="flex-1 btn-primary py-4 text-lg font-bold"
              >
                Continue
              </button>
            </div>
          </motion.div>
        );

      case 'PROFILE':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6 text-center"
          >
            <div className="text-center mb-4">
              <h2 className="text-2xl font-black text-white mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Upload Your Profile</h2>
              <p className="text-[var(--text-secondary)]">PNG/JPEG below 5MB</p>
            </div>

            <div className="flex flex-col items-center gap-6">
              <div className="relative group">
                <input
                  type="file"
                  ref={fileInputRef}
                  hidden
                  accept="image/*"
                  onChange={handleFileUpload}
                />
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="w-32 h-32 rounded-3xl bg-white/5 border-2 border-dashed border-white/20 flex items-center justify-center overflow-hidden transition-all hover:border-[var(--accent-orange)]/50 cursor-pointer"
                >
                  {profileImage ? (
                    <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <Camera className="w-8 h-8 text-white/20" />
                  )}
                  {isLoading && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Loader2 className="w-6 h-6 text-white animate-spin" />
                    </div>
                  )}
                </div>
                <button
                  className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-[var(--accent-orange)] text-white flex items-center justify-center shadow-lg transform transition-transform active:scale-90"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera className="w-5 h-5" />
                </button>
              </div>

              <div className="w-full space-y-3">
                <button
                  onClick={handleFinish}
                  disabled={isLoading}
                  className="w-full btn-primary py-4 text-lg font-bold flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Finish & Go Live'}
                </button>
                <button onClick={() => setStep('DETAILS')} className="text-white/40 text-sm font-medium hover:text-white transition-colors">
                  Go Back
                </button>
              </div>
            </div>
          </motion.div>
        );

      case 'WELCOME':
        const handleDownloadCard = async () => {
          setIsLoading(true);
          try {
            const dataUrl = await generateIdCard({
              name: formData.fullName,
              role: identity || 'ATHLETE',
              sportsId,
              location: formData.location,
              profileImage: profileImage || null,
            });

            const link = document.createElement('a');
            link.download = `SocioSports_National_Sports_ID_${sportsId}.png`;
            link.href = dataUrl;
            link.click();
            toast.success('ID Card downloaded!');

            setTimeout(() => setStep('WELCOME_APP'), 1000);
          } catch (error: any) {
            console.error('Download Error:', error);
            toast.error(`Download failed: ${error?.message || 'Unknown error'}`);
          } finally {
            setIsLoading(false);
          }
        };

        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center py-2"
          >
            <div
              id="sports-id-card"
              className="relative w-[320px] h-[540px] mb-10 rounded-[2.5rem] border border-white/20 overflow-hidden bg-[#0a0d14] shadow-[0_40px_80px_rgba(0,0,0,0.8)] flex flex-col"
            >
              {/* Background Texture & Effects */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.05]"
                style={{
                  backgroundImage: `
                    linear-gradient(45deg, #111 25%, transparent 25%), 
                    linear-gradient(-45deg, #111 25%, transparent 25%), 
                    linear-gradient(45deg, transparent 75%, #111 75%), 
                    linear-gradient(-45deg, transparent 75%, #111 75%)
                  `,
                  backgroundSize: '4px 4px'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-transparent to-orange-500/10 pointer-events-none" />
              <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

              {/* Card Header */}
              <div className="relative z-10 w-full px-8 pt-8 flex justify-between items-start">
                <div className="flex flex-col gap-1">
                  <div className="w-10 h-7 bg-gradient-to-br from-yellow-400 via-yellow-200 to-yellow-600 rounded-md border border-black/20 shadow-inner flex items-center justify-center overflow-hidden">
                    <div className="w-full h-full relative opacity-40">
                      <div className="absolute inset-x-0 top-1/2 h-[1px] bg-black/40" />
                      <div className="absolute inset-y-0 left-1/3 w-[1px] bg-black/40" />
                      <div className="absolute inset-y-0 right-1/3 w-[1px] bg-black/40" />
                    </div>
                  </div>
                  <span className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em]">Smart ID Core</span>
                </div>
                <div className="text-right">
                  <h4 className="text-[10px] font-black text-white/40 tracking-[0.2em] uppercase leading-none mb-1">National</h4>
                  <h4 className="text-[10px] font-black text-white/40 tracking-[0.2em] uppercase leading-none">Sports Identity</h4>
                </div>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center -mt-4">
                {/* Profile Image Section */}
                <div className="relative mb-6">
                  <div className="relative w-40 h-40 rounded-[2rem] p-1.5 bg-gradient-to-br from-white/20 to-transparent shadow-2xl">
                    <div className="w-full h-full rounded-[1.8rem] overflow-hidden border border-white/10">
                      <img
                        src={profileImage || 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=256'}
                        alt="Profile"
                        className="w-full h-full object-cover grayscale-[0.2] contrast-[1.1]"
                        crossOrigin="anonymous"
                      />
                    </div>
                    {/* Holographic Seal */}
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-gradient-to-tr from-blue-400 via-purple-400 to-orange-400 opacity-80 blur-[1px] flex items-center justify-center border border-white/40 shadow-xl">
                      <ShieldCheck className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>

                {/* User Identity */}
                <div className="px-8 text-center mb-6">
                  <h3 className="text-3xl font-black text-white mb-2 uppercase tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {formData.fullName}
                  </h3>
                  <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-black text-white/60 uppercase tracking-[0.3em]">{identity}</span>
                  </div>
                </div>

                {/* ID Number Section */}
                <div className="w-full px-8 flex flex-col items-center">
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-5" />
                  <p className="text-[9px] uppercase text-white/30 font-bold tracking-[0.5em] mb-2 pl-[0.5em]">Member Sports ID</p>
                  <p className="text-2xl font-black text-[var(--accent-orange)] tracking-[0.15em]" style={{ letterSpacing: '6px', filter: 'drop-shadow(0 0 10px rgba(249,115,22,0.2))' }}>
                    {sportsId}
                  </p>
                </div>
              </div>

              {/* Footer Details */}
              <div className="relative z-10 w-full px-8 pb-8 mt-auto flex justify-between items-end">
                <div className="text-left">
                  <p className="text-[8px] uppercase text-white/30 font-bold tracking-widest mb-1">Region / Hub</p>
                  <p className="text-[11px] font-black text-white uppercase tracking-wider">{formData.location || 'Pan India'}</p>
                </div>

                {/* Barcode simulation */}
                <div className="flex flex-col items-end gap-1 px-3 py-2 bg-white/5 rounded-lg border border-white/5">
                  <div className="flex gap-[2px] h-6 items-end">
                    {[1, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1].map((w, i) => {
                      const heights = [80, 65, 90, 72, 95, 68, 85, 75, 88, 60, 78, 92];
                      return (
                        <div key={i} className="bg-white/40" style={{ width: `${w}px`, height: `${heights[i]}%` }} />
                      );
                    })}
                  </div>
                  <span className="text-[7px] font-mono text-white/30">SS-V0.1-2024</span>
                </div>
              </div>

              {/* Glass Glint Overlay */}
              <div className="absolute -inset-full bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent rotate-45 pointer-events-none" />
            </div>

            {/* Custom CTA Button below ID card */}
            <div className="w-full max-w-sm space-y-4 flex flex-col items-center">
              <button
                onClick={handleDownloadCard}
                disabled={isLoading}
                className="w-full group relative overflow-hidden bg-[var(--accent-orange)] text-white py-5 rounded-2xl font-black transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3 shadow-[0_20px_40px_rgba(249,115,22,0.3)]"
              >
                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                  <>
                    <Download className="w-6 h-6 group-hover:bounce transition-transform" />
                    <span className="text-xl uppercase italic tracking-widest">Download ID Card</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setStep('WELCOME_APP')}
                className="text-white/30 text-xs font-black uppercase tracking-[0.3em] hover:text-white/60 transition-all py-2"
              >
                Proceed to Dashboard
              </button>
            </div>
          </motion.div>
        );

      case 'WELCOME_APP':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="text-center py-12 flex flex-col items-center"
          >
            <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center mb-10 relative">
              <CheckCircle className="w-14 h-14 text-green-500" />
              <div className="absolute -top-1 -right-1 bg-yellow-400 p-2 rounded-full shadow-lg">
                <Sparkles className="w-5 h-5 text-black" />
              </div>
            </div>

            <h2 className="text-5xl font-black text-white uppercase italic mb-6 leading-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Welcome <br /> Champion!
            </h2>

            <div className="max-w-xs space-y-4 mb-14">
              <p className="text-xl font-bold text-white/90 leading-snug">
                Complete your profile on the SocioSports app
              </p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-medium">
                Get the full experience! Manage your stats, join tournaments, and connect with the elite community.
              </p>
            </div>

            <div className="flex flex-col gap-4 w-full max-w-sm px-4">
              <a
                href="https://play.google.com/store/apps/details?id=com.sociobeats&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden bg-white text-black py-5 rounded-2xl font-black transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-4 shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-orange-400/0 via-orange-400/15 to-orange-400/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <span className="text-2xl italic uppercase tracking-wider">Download App</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </a>

              <button
                onClick={resetAndClose}
                className="w-full py-4 rounded-2xl bg-white/5 text-white/30 font-bold border border-white/10 hover:bg-white/10 hover:text-white transition-all active:scale-95 uppercase tracking-[0.2em] text-[10px]"
              >
                Continue to Website
              </button>
            </div>
          </motion.div>
        );
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={resetAndClose}
      />

      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-lg rounded-[2.5rem] overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(20, 27, 42, 0.9) 0%, rgba(11, 15, 23, 0.95) 100%)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 25px 80px rgba(0, 0, 0, 0.8)',
        }}
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-white/5 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[var(--accent-orange)] to-green-500"
            initial={{ width: '0%' }}
            animate={{
              width: step === 'METHOD' ? '12%' :
                step === 'PHONE' || step === 'EMAIL_REG' ? '25%' :
                  step === 'OTP' || step === 'EMAIL_OTP' ? '37%' :
                    step === 'IDENTITY' ? '50%' :
                      step === 'DETAILS' ? '62%' :
                        step === 'PROFILE' ? '75%' : '100%'
            }}
          />
        </div>

        <button
          onClick={resetAndClose}
          className="absolute top-6 right-6 z-10 w-10 h-10 flex items-center justify-center rounded-2xl bg-white/5 hover:bg-white/10 transition-all border border-white/5"
        >
          <X className="w-5 h-5 text-white/70" />
        </button>

        <div className="px-8 py-10">
          <AnimatePresence mode="wait">
            {renderStep()}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default SportsPersonModal;
