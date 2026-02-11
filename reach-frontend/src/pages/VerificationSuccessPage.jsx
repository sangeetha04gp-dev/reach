import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageAtmosphere } from '../components/layout/PageAtmosphere';
import { ReachButton } from '../components/ui/Button';

const VerificationSuccess = () => {
  const navigate = useNavigate();

  return (
    <PageAtmosphere showShapes={true}>
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md text-center"
        >
          {/* Success Icon */}
          <div className="mb-8 flex justify-center">
            <div className="w-20 h-20 bg-[#33E0FF] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(51,224,255,0.4)]">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>

          <span className="text-[#FF3399] font-black tracking-[0.4em] text-[10px] uppercase mb-2 block">
            Verification Complete
          </span>

          <h1 className="text-4xl md:text-5xl font-serif italic text-black mb-6">
            You are <span className="text-[#33E0FF]">Verified.</span>
          </h1>

          <p className="text-slate-500 text-sm font-medium mb-10 leading-relaxed">
            Your account is now active. You can now access the Reach portal and start your journey.
          </p>

          <ReachButton
            className="w-full py-4 text-sm tracking-widest"
            onClick={() => navigate('/login')}
            roleType="USER"
          >
            Go to Portal
          </ReachButton>

        </motion.div>
      </div>
    </PageAtmosphere>
  );
};

export default VerificationSuccess;