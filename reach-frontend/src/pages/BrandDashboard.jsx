import React from 'react';
import { PageAtmosphere } from '../components/layout/PageAtmosphere';
import { useAuth } from '../context/AuthContext';

const BrandDashboard = () => {
    const { user } = useAuth();

    return (
        <PageAtmosphere showShapes={true}>
            <div className="pt-28 px-6 max-w-7xl mx-auto">
                <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 border border-white shadow-xl">
                    <h1 className="text-4xl font-serif italic text-black mb-4">
                        Welcome, <span className="text-[#33E0FF]">Brand Partner</span>
                    </h1>
                    <p className="text-slate-600 mb-8">
                        You are logged in as {user?.email}. Manage your campaigns here.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Placeholder Widgets */}
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-40 bg-white rounded-xl border border-slate-100 shadow-sm flex items-center justify-center text-slate-300 font-bold uppercase tracking-widest text-xs">
                                Campaign Metric {i}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </PageAtmosphere>
    );
};

export default BrandDashboard;
