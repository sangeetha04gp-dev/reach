import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { PageAtmosphere } from '../../components/layout/PageAtmosphere';
import { ReachInput } from '../../components/ui/Input';
import { motion, AnimatePresence } from 'framer-motion';
import { Country, State, City } from 'country-state-city';
import {
    Camera, CreditCard, Sparkles, ChevronRight, MapPin,
    Instagram, Youtube, Search, Check, ChevronDown, Globe
} from 'lucide-react';
import { ReachButton } from '../../components/ui/Button';

// --- CUSTOM SEARCHABLE DROPDOWN COMPONENT ---
const SearchableSelect = ({ label, options, onSelect, placeholder, icon: Icon, colorClass, error }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedName, setSelectedName] = useState('');
    const dropdownRef = useRef(null);

    const filteredOptions = useMemo(() => {
        return options.filter(opt =>
            opt.name.toLowerCase().includes(searchTerm.toLowerCase())
        ).slice(0, 50);
    }, [options, searchTerm]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="space-y-3 relative" ref={dropdownRef}>
            <label className={`text-[11px] font-black uppercase ml-1 ${error ? 'text-red-500' : 'text-slate-500'}`}>{label}</label>
            <div
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full ${colorClass || 'bg-slate-50 border-slate-100'} border-2 rounded-2xl px-6 py-4 flex items-center justify-between cursor-pointer transition-all ${error ? 'border-red-500 bg-red-50/20' : 'hover:border-slate-300'}`}
            >
                <div className="flex items-center gap-3">
                    {Icon && <Icon size={16} className={error ? 'text-red-400' : 'text-slate-400'} />}
                    <span className={`font-bold ${selectedName ? 'text-slate-900' : 'text-slate-400'}`}>
                        {selectedName || placeholder}
                    </span>
                </div>
                <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''} ${error ? 'text-red-400' : ''}`} />
            </div>
            {error && <p className="text-[9px] font-bold text-red-500 uppercase ml-1">{error}</p>}

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute z-[100] w-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden"
                    >
                        <div className="p-3 border-b border-slate-100 flex items-center gap-2 bg-slate-50">
                            <Search size={14} className="text-slate-400" />
                            <input
                                autoFocus
                                className="bg-transparent w-full outline-none text-sm font-bold"
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="max-h-60 overflow-y-auto custom-scrollbar">
                            {filteredOptions.length > 0 ? (
                                filteredOptions.map((opt) => (
                                    <div
                                        key={opt.isoCode || opt.name}
                                        onClick={() => {
                                            onSelect(opt);
                                            setSelectedName(opt.name);
                                            setIsOpen(false);
                                            setSearchTerm('');
                                        }}
                                        className="px-6 py-3 hover:bg-slate-50 cursor-pointer flex justify-between items-center transition-colors"
                                    >
                                        <span className="text-sm font-bold text-slate-700">{opt.name}</span>
                                        {selectedName === opt.name && <Check size={14} className="text-[#FF3399]" />}
                                    </div>
                                ))
                            ) : (
                                <div className="px-6 py-4 text-xs font-bold text-slate-400">No results found</div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const CreatorOnboarding = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const [loading, setLoading] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const [states, setStates] = useState([]);
    const [cities, setCities] = useState([]);
    const [error, setError] = useState('');
    const [showValidation, setShowValidation] = useState(false);

    const [formData, setFormData] = useState({
        firstName: '', lastName: '',
        bio: '', address: '', state: '', country: '', city: '', pincode: '',
        instagramHandle: '', youtubeChannelName: '',
        niches: [],
        pricePerPost: '', pricePerReel: '', pricePerStory: '',
        currency: 'INR', phoneNumber: '', phoneExtension: '+91',
        contactEmail: user?.email || '',
        countryISO: '', stateISO: ''
    });

    const nicheOptions = ["DANCE", "ENTERTAINMENT", "FAMILY", "FASHION", "FITNESS", "MAKEUP", "MUSIC", "SKINCARE", "TECH", "TRAVEL"];
    const extensions = ["+91", "+1", "+44", "+971", "+61"];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const toggleNiche = (n) => {
        setFormData(prev => ({
            ...prev,
            niches: prev.niches.includes(n) ? prev.niches.filter(i => i !== n) : [...prev.niches, n]
        }));
    };

    const handleCountrySelect = (country) => {
        setFormData(prev => ({ ...prev, country: country.name, countryISO: country.isoCode, state: '', city: '' }));
        setStates(State.getStatesOfCountry(country.isoCode));
    };

    const handleStateSelect = (state) => {
        setFormData(prev => ({ ...prev, state: state.name, stateISO: state.isoCode, city: '' }));
        setCities(City.getCitiesOfState(formData.countryISO, state.isoCode));
    };

    const handleCitySelect = (city) => {
        setFormData(prev => ({ ...prev, city: city.name }));
    };

    const validateForm = () => {
        const errors = {};
        if (!formData.bio.trim()) errors.bio = "Bio is required";
        if (!formData.address.trim()) errors.address = "Address is required";
        if (!formData.country) errors.country = "Country is required";
        if (!formData.state) errors.state = "State is required";
        if (!formData.city) errors.city = "City is required";
        if (!formData.pincode.trim()) errors.pincode = "Pincode is required";
        if (!formData.pricePerPost) errors.pricePerPost = "Required";
        if (!formData.pricePerReel) errors.pricePerReel = "Required";
        if (!formData.pricePerStory) errors.pricePerStory = "Required";
        if (!formData.phoneNumber.trim()) errors.phoneNumber = "Phone is required";
        if (formData.niches.length === 0) errors.niches = "Select at least one niche";
        if (!formData.instagramHandle && !formData.youtubeChannelName) errors.socials = "At least one social handle is required";
        if (!formData.firstName.trim()) errors.firstName = "First name is required";
        if (!formData.lastName.trim()) errors.lastName = "Last name is required";
        if (!agreedToTerms) errors.terms = "You must agree to the terms";

        return errors;
    };

    const formErrors = validateForm();
    const isFormValid = Object.keys(formErrors).length === 0;

    const calculateProgress = () => {
        const coreFields = [
            formData.bio, formData.address, formData.state, formData.country,
            formData.city, formData.pincode, formData.pricePerPost, formData.firstName, formData.lastName,
            formData.pricePerReel, formData.pricePerStory, formData.phoneNumber,
            formData.niches.length > 0 ? 'yes' : '',
            (formData.instagramHandle || formData.youtubeChannelName) ? 'social' : ''
        ];
        const filled = coreFields.filter(f => f && f.toString().trim() !== '').length;
        const total = coreFields.length + 1; // +1 for terms
        return Math.round(((filled + (agreedToTerms ? 1 : 0)) / total) * 100);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setShowValidation(true);
        const currentErrors = validateForm();
        if (Object.keys(currentErrors).length > 0) {
            setError('Please complete all required fields correctly.');
            return;
        }

        setLoading(true);
        setError('');
        try {
            const payload = { ...formData, niche: formData.niches[0] };
            await api.post('/profile/creator', payload);
            navigate('/creator-dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create profile. Please try again.');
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
                        <h1 className="text-6xl font-serif italic text-slate-900 leading-tight">Your <span className="text-[#FF3399]">Legacy.</span></h1>
                        <p className="text-slate-400 font-black tracking-widest text-[10px] uppercase">Finalize Your Creator Profile</p>
                    </div>
                    <div className="bg-white p-6 rounded-[2rem] border-2 border-slate-100 shadow-xl min-w-[300px]">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-[10px] font-black uppercase text-slate-400">Completion</span>
                            <span className="text-[10px] font-black text-[#FF3399]">{calculateProgress()}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden">
                            <motion.div animate={{ width: `${calculateProgress()}%` }} className="h-full bg-gradient-to-r from-[#FF3399] to-[#33E0FF]" />
                        </div>
                    </div>
                </header>

                {/* 2. SYMMETRICAL MAIN GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch mb-20">

                    {/* LEFT COLUMN: IDENTITY & LOGISTICS (WITH STATE & ADDRESS) */}
                    <div className="flex flex-col gap-12">
                        <section className="flex-1 bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 space-y-8 flex flex-col justify-center">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-pink-50 rounded-2xl flex items-center justify-center text-[#FF3399]"><Sparkles size={20} /></div>
                                <h2 className="font-black uppercase tracking-widest text-sm text-slate-800">Identity</h2>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {nicheOptions.map(n => (
                                    <button key={n} type="button" onClick={() => toggleNiche(n)} className={`px-5 py-2.5 rounded-xl text-[10px] font-black transition-all border-2 ${formData.niches.includes(n) ? 'bg-[#FF3399] border-[#FF3399] text-white shadow-lg' : 'bg-slate-50 border-slate-50 text-slate-400 hover:border-pink-100'} ${showValidation && formErrors.niches ? 'border-red-500' : ''}`}>{n}</button>
                                ))}
                            </div>
                            {showValidation && formErrors.niches && <p className="text-[9px] font-bold text-red-500 uppercase ml-1">{formErrors.niches}</p>}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <ReachInput
                                    label="First Name"
                                    name="firstName"
                                    placeholder="Rock"
                                    onChange={handleChange}
                                    error={showValidation && formErrors.firstName ? formErrors.firstName : null}
                                />
                                <ReachInput
                                    label="Last Name"
                                    name="lastName"
                                    placeholder="Star"
                                    onChange={handleChange}
                                    error={showValidation && formErrors.lastName ? formErrors.lastName : null}
                                />
                                <ReachInput
                                    label="Instagram Handle"
                                    name="instagramHandle"
                                    placeholder="@username"
                                    onChange={handleChange}
                                    error={showValidation && formErrors.socials ? formErrors.socials : null}
                                />
                                <ReachInput
                                    label="YouTube Channel"
                                    name="youtubeChannelName"
                                    placeholder="@channel"
                                    onChange={handleChange}
                                    error={showValidation && formErrors.socials ? formErrors.socials : null}
                                />
                            </div>
                            <div className="pt-6 border-t border-slate-50">
                                <ReachInput
                                    label="Professional Bio"
                                    name="bio"
                                    placeholder="Tell brands about your creative journey, your style, and what makes your content unique..."
                                    value={formData.bio}
                                    onChange={handleChange}
                                    error={showValidation && formErrors.bio}
                                />
                            </div>
                        </section>

                        <section className="flex-1 bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 space-y-8 flex flex-col justify-center">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center text-[#33E0FF]"><MapPin size={20} /></div>
                                <h2 className="font-black uppercase tracking-widest text-sm text-slate-800">Logistics</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <SearchableSelect label="Country" options={Country.getAllCountries()} onSelect={handleCountrySelect} placeholder="Select Country" icon={Globe} colorClass="bg-pink-50/30 border-pink-50" error={showValidation && formErrors.country ? formErrors.country : null} />
                                <SearchableSelect label="State" options={states} onSelect={handleStateSelect} placeholder="Select State" icon={MapPin} colorClass="bg-teal-50/30 border-teal-50" error={showValidation && formErrors.state ? formErrors.state : null} />
                                <SearchableSelect label="City" options={cities} onSelect={handleCitySelect} placeholder="Select City" icon={ChevronRight} error={showValidation && formErrors.city ? formErrors.city : null} />
                                <div className="space-y-3">
                                    <ReachInput label="Pincode" name="pincode" placeholder="400001" onChange={handleChange} error={showValidation && formErrors.pincode} />
                                </div>
                                <div className="md:col-span-2 space-y-3">
                                    <ReachInput label="Street Address" name="address" placeholder="Bunglow, Street Name, Area..." onChange={handleChange} error={showValidation && formErrors.address} />
                                </div>
                                <div className="md:col-span-2 space-y-3">
                                    <ReachInput label="WhatsApp / Phone Number" name="phoneNumber" placeholder="9876543210" onChange={handleChange} error={showValidation && formErrors.phoneNumber} />
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* RIGHT COLUMN: PHOTO & COMMERCIALS */}
                    <div className="flex flex-col gap-12">
                        {/* PHOTO PREVIEW STRETCHED */}
                        <div className="flex-1 relative rounded-[3rem] overflow-hidden bg-slate-900 border-[6px] border-white shadow-2xl group min-h-[400px]">
                            {imagePreview ? <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" /> : <div className="w-full h-full flex flex-col items-center justify-center text-slate-700"><Camera size={40} /><p className="text-[10px] font-black uppercase mt-4">Portrait Missing</p></div>}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent p-10 flex flex-col justify-end">
                                <div className="flex flex-wrap gap-1 mb-3"> {formData.niches.slice(0, 2).map(n => <span key={n} className="bg-[#FF3399] text-white text-[8px] font-black px-2 py-0.5 rounded-lg">{n}</span>)} </div>
                                <h3 className="text-white text-3xl font-serif italic mb-6">{formData.instagramHandle || '@handle'}</h3>
                                <button onClick={() => fileInputRef.current.click()} className="w-full py-4 rounded-2xl bg-white/10 backdrop-blur-md text-white text-[10px] font-black uppercase border border-white/20 hover:bg-white hover:text-black transition-all">Set Portrait</button>
                            </div>
                        </div>

                        {/* COMMERCIALS SECTION */}
                        <section className="bg-slate-900 p-10 rounded-[3rem] shadow-2xl text-white flex flex-col justify-center">
                            <div className="flex justify-between items-center border-b border-white/10 pb-6 mb-6">
                                <div className="flex items-center gap-3">
                                    <CreditCard size={18} className="text-[#33E0FF]" />
                                    <h2 className="font-black uppercase tracking-widest text-[11px]">Commercials</h2>
                                </div>
                                <div className="relative group">
                                    <select name="currency" value={formData.currency} onChange={handleChange} className="appearance-none bg-white/5 text-white font-black text-[10px] pl-4 pr-8 py-2 rounded-xl border border-white/10 outline-none cursor-pointer">
                                        {["INR", "USD", "EUR", "GBP", "AED", "AUD", "CAD", "SGD"].map(c => <option key={c} value={c} className="bg-slate-900 text-white">{c}</option>)}
                                    </select>
                                    <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                                </div>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { label: 'Static Post', name: 'pricePerPost' },
                                    { label: 'Video Reel', name: 'pricePerReel' },
                                    { label: 'Story Rate', name: 'pricePerStory' }
                                ].map((rate) => (
                                    <div key={rate.name} className={`flex items-center justify-between bg-white/5 p-5 rounded-2xl border transition-all ${showValidation && formErrors[rate.name] ? 'border-red-500 bg-red-500/10' : 'border-white/5 hover:border-[#33E0FF]/40'}`}>
                                        <label className={`text-[10px] font-black uppercase ${showValidation && formErrors[rate.name] ? 'text-red-400' : 'text-slate-400'}`}>{rate.label}</label>
                                        <div className="flex items-center gap-2">
                                            <span className={`font-black text-xs ${showValidation && formErrors[rate.name] ? 'text-red-400' : 'text-[#33E0FF]'}`}>{formData.currency}</span>
                                            <input name={rate.name} type="number" placeholder="0" onChange={handleChange} className="w-24 bg-transparent text-right text-xl font-black outline-none" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>

                {/* 3. CENTERED FINAL ACTION */}
                <div className="max-w-2xl mx-auto space-y-8 text-center">
                    {error && (
                        <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-[10px] font-black uppercase rounded-r-2xl text-left animate-in fade-in slide-in-from-top-4">
                            {error}
                        </div>
                    )}
                    <div className={`flex items-start gap-4 p-8 bg-white/70 backdrop-blur-md rounded-[2.5rem] border shadow-xl text-left transition-all ${showValidation && formErrors.terms ? 'border-red-500 bg-red-50/50' : 'border-slate-100'}`}>
                        <input
                            type="checkbox"
                            checked={agreedToTerms}
                            onChange={(e) => setAgreedToTerms(e.target.checked)}
                            className="mt-1 w-6 h-6 rounded-lg accent-[#FF3399] cursor-pointer"
                        />
                        <p className={`text-xs font-bold leading-relaxed uppercase tracking-tight transition-colors ${showValidation && formErrors.terms ? 'text-red-500' : 'text-slate-400'}`}>
                            I verify that my profile details and commercial rates are accurate. I agree to the <span className="text-[#FF3399] underline decoration-2 underline-offset-4 cursor-pointer">Terms of Service</span>.
                        </p>
                    </div>

                    <ReachButton
                        onClick={handleSubmit}
                        roleType="CREATOR"
                        disabled={loading}
                        className={`w-full py-8 text-sm shadow-2xl transition-all ${!isFormValid && showValidation ? 'opacity-50 grayscale cursor-not-allowed' : ''
                            }`}
                    >
                        {loading ? "Building Your Profile..." : "Finalize My Legacy"}
                    </ReachButton>

                    <p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">Secure Profile Creation Powered by Reach</p>
                </div>
            </div>

            <input type="file" ref={fileInputRef} onChange={(e) => setImagePreview(URL.createObjectURL(e.target.files[0]))} className="hidden" accept="image/*" />
        </PageAtmosphere>
    );
};

export default CreatorOnboarding;