import React, { useState, useEffect } from 'react';
import { PageAtmosphere } from '../components/layout/PageAtmosphere';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { LayoutDashboard, Users, TrendingUp, DollarSign, Calendar, MessageSquare, ExternalLink, Image as ImageIcon } from 'lucide-react';

const CreatorDashboard = () => {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get('/users/profile');
                setProfile(response.data);
            } catch (error) {
                console.error("Error fetching profile:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const creator = profile?.creatorProfile;

    return (
        <PageAtmosphere showShapes={true}>
            <div className="pt-28 px-8 max-w-7xl mx-auto pb-20">
                {/* Dashboard Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <span className="text-[#FF3399] font-black uppercase tracking-[0.4em] text-[10px] mb-2 block">
                            Creator Dashboard
                        </span>
                        <h1 className="text-4xl md:text-5xl font-serif italic text-black">
                            Hey <span className="text-[#33E0FF]">{creator?.firstName || user?.email?.split('@')[0] || 'Creator'}</span>
                        </h1>
                    </div>
                    <div className="flex items-center gap-4 bg-white/40 backdrop-blur-md p-2 rounded-2xl border border-white/40">
                        <div className="px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-100">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Profile Status</p>
                            <p className="text-xs font-bold text-emerald-500">{creator ? 'Live & Verified' : 'Setup Pending'}</p>
                        </div>
                    </div>
                </div>

                {/* Main Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    <StatCard icon={<TrendingUp size={20} />} label="Total Reach" value="1.2M" subValue="+12% this month" color="text-pink-500" bg="bg-pink-50" />
                    <StatCard icon={<Users size={20} />} label="Active Collaborations" value="8" subValue="3 pending approval" color="text-cyan-500" bg="bg-cyan-50" />
                    <StatCard icon={<DollarSign size={20} />} label="Earnings" value="$4,250" subValue="Pending: $800" color="text-emerald-500" bg="bg-emerald-50" />
                    <StatCard icon={<MessageSquare size={20} />} label="New Proposals" value="12" subValue="5 high priority" color="text-purple-500" bg="bg-purple-50" />
                </div>

                {/* Large Widgets Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white/90 backdrop-blur-xl rounded-[2.5rem] p-8 border border-white shadow-xl h-[400px] flex flex-col">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-3">
                                    <TrendingUp className="text-[#33E0FF]" /> Analytics Overview
                                </h3>
                                <div className="flex gap-2">
                                    {['7D', '1M', '1Y'].map(t => (
                                        <button key={t} className="px-3 py-1 text-[10px] font-black rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors uppercase">{t}</button>
                                    ))}
                                </div>
                            </div>
                            <div className="flex-1 rounded-2xl bg-slate-50/50 border border-dashed border-slate-200 flex items-center justify-center text-slate-300 font-bold uppercase tracking-widest text-[10px]">
                                Engagement Graph Placeholder
                            </div>
                        </div>

                        {/* PORTFOLIO SECTION */}
                        <div className="bg-white/90 backdrop-blur-xl rounded-[2.5rem] p-8 border border-white shadow-xl">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-3">
                                    <ImageIcon className="text-[#FF3399]" /> Explore Portfolio
                                </h3>
                                <button className="text-[10px] font-black uppercase tracking-widest text-[#FF3399] hover:underline">View All</button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {creator?.portfolioLinks?.length > 0 ? (
                                    creator.portfolioLinks.slice(0, 3).map((link, idx) => (
                                        <div key={idx} className="group relative aspect-video rounded-2xl bg-slate-100 overflow-hidden border border-slate-200">
                                            <div className="absolute inset-0 flex items-center justify-center text-slate-300">
                                                <ImageIcon size={24} />
                                            </div>
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <a href={link} target="_blank" rel="noopener noreferrer" className="p-2 bg-white rounded-full text-slate-900 transform scale-90 group-hover:scale-100 transition-transform">
                                                    <ExternalLink size={16} />
                                                </a>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="col-span-3 py-10 text-center border-2 border-dashed border-slate-100 rounded-3xl">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">No portfolio links added yet</p>
                                        <button className="mt-4 text-[10px] font-black uppercase bg-[#FF3399] text-white px-6 py-2 rounded-xl shadow-lg shadow-pink-500/20">Add Work</button>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-white/90 backdrop-blur-xl rounded-[2.5rem] p-8 border border-white shadow-xl">
                                <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                                    <Calendar size={16} /> Upcoming Deadlines
                                </h3>
                                <div className="space-y-4">
                                    <DeadlineItem brand="Nike" campaign="Summer Air" date="In 2 days" />
                                    <DeadlineItem brand="Adobe" campaign="Creative Flow" date="In 5 days" />
                                </div>
                            </div>
                            <div className="bg-white/90 backdrop-blur-xl rounded-[2.5rem] p-8 border border-white shadow-xl">
                                <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                                    <MessageSquare size={16} /> Recent Messages
                                </h3>
                                <div className="space-y-4">
                                    <MessageItem from="Brand Manager" text="Loved the recent reel!" time="2m ago" />
                                    <MessageItem from="Support" text="Your payment is processed." time="1h ago" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Area */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2.5rem] p-10 text-white shadow-2xl">
                            <h3 className="text-xl font-serif italic mb-6">Profile Health</h3>
                            <div className="space-y-6">
                                <HealthMetric label="Portfolio Completeness" percentage={creator ? 100 : 0} color="bg-cyan-400" />
                                <HealthMetric label="Response Rate" percentage={82} color="bg-pink-400" />
                                <HealthMetric label="Campaign Success" percentage={100} color="bg-emerald-400" />
                            </div>
                            <button className="w-full mt-10 py-4 bg-white/10 hover:bg-white/20 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all">
                                Optimization Tips
                            </button>
                        </div>

                        <div className="bg-[#33E0FF]/10 backdrop-blur-md rounded-[2.5rem] p-8 border border-white/40 shadow-xl overflow-hidden relative">
                            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-[#33E0FF]/20 rounded-full blur-2xl" />
                            <h3 className="text-sm font-black uppercase tracking-widest text-cyan-700 mb-2">Reach Pro</h3>
                            <p className="text-lg font-bold text-slate-800 mb-4">Unlock Premium Brand Deals</p>
                            <button className="px-6 py-2 bg-white rounded-xl text-cyan-600 font-bold text-xs shadow-sm hover:shadow-md transition-all">
                                Upgrade Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </PageAtmosphere>
    );
};

const StatCard = ({ icon, label, value, subValue, color, bg }) => (
    <div className="bg-white/90 backdrop-blur-xl rounded-[2rem] p-6 border border-white shadow-lg group hover:scale-[1.02] transition-all cursor-default">
        <div className={`w-10 h-10 ${bg} ${color} rounded-xl flex items-center justify-center mb-4`}>
            {icon}
        </div>
        <p className="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] mb-1">{label}</p>
        <div className="flex items-baseline gap-2">
            <h4 className="text-2xl font-bold text-slate-800">{value}</h4>
            <span className="text-[10px] font-bold text-emerald-500">{subValue}</span>
        </div>
    </div>
);

const DeadlineItem = ({ brand, campaign, date }) => (
    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50/50 hover:bg-white transition-colors border border-transparent hover:border-slate-100">
        <div>
            <p className="text-xs font-bold text-slate-800">{brand}</p>
            <p className="text-[10px] text-slate-400 font-medium">{campaign}</p>
        </div>
        <span className="text-[9px] font-black uppercase text-pink-500">{date}</span>
    </div>
);

const MessageItem = ({ from, text, time }) => (
    <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
        <div className="w-8 h-8 rounded-full bg-slate-200 flex-shrink-0" />
        <div className="overflow-hidden">
            <div className="flex justify-between items-center mb-0.5">
                <p className="text-xs font-bold text-slate-800">{from}</p>
                <span className="text-[8px] text-slate-400 font-bold uppercase">{time}</span>
            </div>
            <p className="text-[10px] text-slate-500 font-medium truncate">{text}</p>
        </div>
    </div>
);

const HealthMetric = ({ label, percentage, color }) => (
    <div className="space-y-2">
        <div className="flex justify-between items-center text-[9px] font-black uppercase text-slate-400 tracking-widest">
            <span>{label}</span>
            <span className="text-white">{percentage}%</span>
        </div>
        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <div className={`h-full ${color} w-[${percentage}%] transition-all duration-1000`} style={{ width: `${percentage}%` }} />
        </div>
    </div>
);

export default CreatorDashboard;
