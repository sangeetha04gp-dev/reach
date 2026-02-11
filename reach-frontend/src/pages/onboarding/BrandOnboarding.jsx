import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { PageAtmosphere } from '../../components/layout/PageAtmosphere';
import { ReachInput } from '../../components/ui/Input';
import { ReachButton } from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Globe, Instagram, Users, Target, ChevronDown, Building2 } from 'lucide-react';

const BrandOnboarding = () => {
    const { user, setAuth } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const [showValidation, setShowValidation] = useState(false);

    const [formData, setFormData] = useState({
        companyName: '',
        industry: '',
        customIndustry: '',
        website: '',
        location: '',
        description: '',
        instagramHandle: '',
        companySize: '1-10',
        logoUrl: ''
    });

    const validateForm = () => {
        const errors = {};
        if (!formData.companyName.trim()) errors.companyName = "Company name is required";
        if (!formData.industry) errors.industry = "Industry is required";
        if (formData.industry === 'OTHER' && !formData.customIndustry?.trim()) errors.customIndustry = "Please specify industry";
        if (!formData.website.trim()) errors.website = "Website is required";
        if (!formData.location.trim()) errors.location = "Location is required";
        if (!formData.description.trim()) errors.description = "Description is required";
        if (!formData.companySize) errors.companySize = "Company size is required";
        if (!formData.instagramHandle?.trim()) errors.instagramHandle = "Instagram handle is required";
        if (!agreedToTerms) errors.terms = "You must agree to the terms";

        return errors;
    };

    const formErrors = validateForm();
    const isFormValid = Object.keys(formErrors).length === 0;

    const calculateProgress = () => {
        const fields = [
            formData.companyName, formData.industry, formData.website,
            formData.location, formData.description,
            (formData.industry === 'OTHER' ? formData.customIndustry : 'ok')
        ];
        const filled = fields.filter(f => f && f.toString().trim() !== '').length;
        const total = fields.length + 1; // +1 for terms
        return Math.round(((filled + (agreedToTerms ? 1 : 0)) / total) * 100);
    };

    const industryOptions = [
        "FASHION & APPAREL", "BEAUTY & COSMETICS", "TECH & SOFTWARE",
        "HEALTH & WELLNESS", "FOOD & BEVERAGE", "TRAVEL & HOSPITALITY",
        "GAMING & ESPORTS", "LUXURY GOODS", "AUTOMOTIVE", "EDUCATION",
        "OTHER"
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setShowValidation(true);
        if (!isFormValid) {
            setError('Please complete all required fields correctly.');
            return;
        }

        setLoading(true);
        setError('');

        try {
            // If 'OTHER' is selected, use the custom industry value
            const finalIndustry = formData.industry === 'OTHER' ? formData.customIndustry : formData.industry;
            const payload = { ...formData, industry: finalIndustry };

            const response = await api.post('/profile/brand', payload);
            const { role, token } = response.data;
            setAuth(token || user.token, role || user.role, true);
            navigate('/brand-dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to complete profile. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <PageAtmosphere showShapes={true}>
            <div className="relative z-10 w-full max-w-7xl mx-auto pt-[20vh] px-8 pb-32">

                {/* 1. HEADER */}
                <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-slate-100 pb-10">
                    <div className="space-y-2">
                        <h1 className="text-6xl font-serif italic text-slate-900 leading-tight">Brand <span className="text-[#33E0FF]">Portal.</span></h1>
                        <p className="text-slate-400 font-black tracking-widest text-[10px] uppercase">Enterprise Identity Setup</p>
                    </div>
                    <div className="bg-white p-6 rounded-[2rem] border-2 border-slate-100 shadow-xl min-w-[300px]">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-[10px] font-black uppercase text-slate-400">Setup Progress</span>
                            <span className="text-[10px] font-black text-[#33E0FF]">{calculateProgress()}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden">
                            <motion.div animate={{ width: `${calculateProgress()}%` }} className="h-full bg-gradient-to-r from-[#33E0FF] to-[#FF3399]" />
                        </div>
                    </div>
                </header>

                {/* 2. SYMMETRICAL MAIN GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch mb-20">

                    {/* LEFT: DATA INPUTS */}
                    <div className="bg-white/80 backdrop-blur-2xl rounded-[3rem] p-10 border border-slate-100 shadow-sm flex flex-col justify-center space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <ReachInput label="Company Legal Name" name="companyName" placeholder="Reach Marketing Inc." value={formData.companyName} onChange={handleChange} error={showValidation && formErrors.companyName} />

                            {/* Structured Industry Select */}
                            <div className="space-y-3">
                                <label className={`text-[11px] font-black uppercase ml-1 ${showValidation && formErrors.industry ? 'text-red-500' : 'text-slate-500'}`}>Primary Industry</label>
                                <div className="relative">
                                    <select
                                        name="industry"
                                        value={formData.industry}
                                        onChange={handleChange}
                                        required
                                        className={`w-full bg-slate-50 border-2 rounded-2xl px-6 py-4 font-bold outline-none transition-all appearance-none cursor-pointer text-sm ${showValidation && formErrors.industry ? 'border-red-500 bg-red-50/20' : 'border-slate-100 focus:border-[#33E0FF]'}`}
                                    >
                                        <option value="">Select Category</option>
                                        {industryOptions.map(ind => <option key={ind} value={ind}>{ind}</option>)}
                                    </select>
                                    <ChevronDown size={16} className={`absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none ${showValidation && formErrors.industry ? 'text-red-400' : 'text-slate-400'}`} />
                                </div>
                                {showValidation && formErrors.industry && <p className="text-[9px] font-bold text-red-500 uppercase ml-1">{formErrors.industry}</p>}
                            </div>

                            {/* Conditional Custom Industry */}
                            <AnimatePresence>
                                {formData.industry === 'OTHER' && (
                                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:col-span-2">
                                        <ReachInput label="Specify Your Niche" name="customIndustry" placeholder="e.g. Sustainable Bio-Tech" value={formData.customIndustry} onChange={handleChange} error={showValidation && formErrors.customIndustry} />
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <ReachInput label="Official Website" name="website" placeholder="https://brand.com" value={formData.website} onChange={handleChange} error={showValidation && formErrors.website} />

                            <div className="space-y-3">
                                <label className={`text-[11px] font-black uppercase ml-1 ${showValidation && formErrors.companySize ? 'text-red-500' : 'text-slate-500'}`}>Company Size</label>
                                <div className="relative">
                                    <select
                                        name="companySize"
                                        value={formData.companySize}
                                        onChange={handleChange}
                                        className={`w-full bg-slate-50 border-2 rounded-2xl px-6 py-4 font-bold outline-none transition-all appearance-none cursor-pointer text-sm ${showValidation && formErrors.companySize ? 'border-red-500 bg-red-50/20' : 'border-slate-100 focus:border-[#33E0FF]'}`}
                                    >
                                        <option value="">Select Size</option>
                                        <option value="1-10">1-10 Employees</option>
                                        <option value="11-50">11-50 Employees</option>
                                        <option value="51-200">51-200 Employees</option>
                                        <option value="201-1000">201-1000 Employees</option>
                                        <option value="1000+">1000+ (Enterprise)</option>
                                    </select>
                                    <ChevronDown size={16} className={`absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none ${showValidation && formErrors.companySize ? 'text-red-400' : 'text-slate-400'}`} />
                                </div>
                                {showValidation && formErrors.companySize && <p className="text-[9px] font-bold text-red-500 uppercase ml-1">{formErrors.companySize}</p>}
                            </div>

                            <div className="relative">
                                <ReachInput label="Brand Instagram" name="instagramHandle" placeholder="@brand_global" value={formData.instagramHandle} onChange={handleChange} error={showValidation && formErrors.instagramHandle} />
                                <Instagram size={14} className="absolute right-4 bottom-5 text-pink-400" />
                            </div>

                            <ReachInput label="Global HQ" name="location" placeholder="New York, USA" value={formData.location} onChange={handleChange} error={showValidation && formErrors.location} />
                        </div>

                        <div className="space-y-3">
                            <ReachInput
                                label="Brand Story & Vision"
                                name="description"
                                placeholder="Describe the mission that drives your brand partnerships..."
                                value={formData.description}
                                onChange={handleChange}
                                multiline
                                rows={4}
                                error={showValidation && formErrors.description}
                            />
                        </div>
                    </div>

                    {/* RIGHT: IDENTITY PREVIEW */}
                    <div className="flex flex-col gap-8">
                        <div className="flex-1 bg-slate-900 rounded-[3rem] p-12 text-white shadow-2xl flex flex-col items-center justify-center text-center space-y-8">
                            <div className="w-32 h-32 bg-white/5 rounded-[2.5rem] border-2 border-white/10 flex flex-col items-center justify-center gap-3 group cursor-pointer hover:border-[#33E0FF] transition-all relative">
                                <Camera size={40} className="text-slate-500 group-hover:text-white transition-colors" />
                                <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Add Logo</span>
                            </div>

                            <div className="space-y-6">
                                <h3 className="text-4xl font-serif italic leading-tight">
                                    {formData.companyName || 'Brand Identity'}
                                </h3>
                                <div className="flex flex-wrap justify-center gap-3">
                                    <span className="text-[10px] font-black tracking-widest text-[#33E0FF] uppercase px-4 py-2 bg-white/5 rounded-full border border-white/10 flex items-center gap-2">
                                        <Target size={12} /> {formData.industry === 'OTHER' ? (formData.customIndustry || 'Niche') : (formData.industry || 'Niche')}
                                    </span>
                                    <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase px-4 py-2 bg-white/5 rounded-full border border-white/10 flex items-center gap-2">
                                        <Building2 size={12} /> {formData.companySize}
                                    </span>
                                </div>
                                {formData.instagramHandle && (
                                    <p className="text-pink-400 font-bold text-sm tracking-tight">{formData.instagramHandle}</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. CENTERED FINAL ACTION */}
                <div className="max-w-2xl mx-auto space-y-8 text-center">
                    {error && (
                        <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-[10px] font-black uppercase rounded-r-2xl text-left">
                            {error}
                        </div>
                    )}

                    <div className={`flex items-start gap-4 p-8 bg-white/70 backdrop-blur-md rounded-[2.5rem] border shadow-xl text-left transition-all ${showValidation && formErrors.terms ? 'border-red-500 bg-red-50/50' : 'border-slate-100'}`}>
                        <input
                            type="checkbox"
                            checked={agreedToTerms}
                            onChange={(e) => setAgreedToTerms(e.target.checked)}
                            className="mt-1 w-6 h-6 rounded-lg accent-[#33E0FF] cursor-pointer"
                        />
                        <p className={`text-xs font-bold leading-relaxed uppercase tracking-tight transition-colors ${showValidation && formErrors.terms ? 'text-red-500' : 'text-slate-400'}`}>
                            I verify that our brand details are accurate. We agree to the <span className="text-[#33E0FF] underline decoration-2 underline-offset-4 cursor-pointer">Terms of Service</span>.
                        </p>
                    </div>

                    <ReachButton
                        onClick={handleSubmit}
                        roleType="BRAND"
                        disabled={loading}
                        className={`w-full py-8 rounded-[2.5rem] text-sm shadow-2xl transition-all ${isFormValid
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-400 hover:text-black-500'
                            }`}
                    >
                        {loading ? 'Initializing Portal...' : 'Confirm & Launch Brand Identity'}
                    </ReachButton>

                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300">
                        Secure Enterprise Encryption Enabled
                    </p>
                </div>
            </div>
        </PageAtmosphere>
    );
};

export default BrandOnboarding;