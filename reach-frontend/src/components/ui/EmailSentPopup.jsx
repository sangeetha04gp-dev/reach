import { motion } from 'framer-motion';
import { ReachButton } from './Button'
export const EmailSentPopup = ({ email, onLoginRedirect }) => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-md"
  >
    <motion.div 
      initial={{ scale: 0.9, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      className="bg-white rounded-[2.5rem] p-10 max-w-sm w-full text-center shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-white relative overflow-hidden"
    >
      {/* Aesthetic Accents */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#33E0FF]/10 rounded-full blur-2xl" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#FF3399]/10 rounded-full blur-2xl" />
      
      <div className="mb-6 inline-flex w-20 h-20 bg-gradient-to-tr from-[#33E0FF]/20 to-[#FF3399]/20 rounded-3xl items-center justify-center border border-white shadow-inner">
        <span className="text-4xl animate-bounce">📩</span>
      </div>

      <h2 className="text-3xl font-serif italic mb-3 text-black">
        Check your <span className="text-[#33E0FF]">Inbox</span>
      </h2>
      
      <p className="text-slate-500 text-sm mb-8 leading-relaxed">
        A verification link has been sent to:<br/>
        <span className="font-bold text-black opacity-80">{email}</span>
      </p>

      <div className="space-y-4">
        <ReachButton className="w-full py-4 text-xs font-black uppercase tracking-widest shadow-lg shadow-[#33E0FF]/20" onClick={() => window.open('https://mailtrap.io', '_blank')}>
          Open Mailbox
        </ReachButton>
        
        <button 
          onClick={onLoginRedirect}
          className="text-[10px] text-slate-400 uppercase font-black tracking-[0.2em] hover:text-[#FF3399] transition-colors"
        >
          Proceed to Login
        </button>
      </div>
    </motion.div>
  </motion.div>
);
