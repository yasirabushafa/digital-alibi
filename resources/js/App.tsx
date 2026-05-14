/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Monitor, 
  FolderLock, 
  ShieldAlert, 
  Settings, 
  Image as ImageIcon, 
  Globe, 
  Terminal,
  CreditCard,
  Lock,
  Search,
  Battery,
  Wifi,
  Volume2
} from 'lucide-react';

// Types
type DefenseMode = 'none' | 'bsod' | 'update' | 'security';

interface DesktopIconProps {
  icon: React.ReactNode;
  label: string;
  isSensitive?: boolean;
  showSensitiveHints: boolean;
  onTrigger: () => void;
}

// Components
const DesktopIcon: React.FC<DesktopIconProps> = ({ icon, label, isSensitive, showSensitiveHints, onTrigger }) => (
  <motion.button
    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
    whileTap={{ scale: 0.95 }}
    onClick={onTrigger}
    className="flex flex-col items-center gap-2 p-4 rounded-xl w-24 transition-colors group"
  >
    <div className={`p-3 rounded-2xl bg-white/10 backdrop-blur-md shadow-lg group-hover:shadow-white/20 transition-all ${isSensitive && showSensitiveHints ? 'relative' : ''}`}>
      {React.cloneElement(icon as React.ReactElement, { size: 32, className: "text-white" })}
      {isSensitive && showSensitiveHints && (
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-slate-900" />
      )}
    </div>
    <span className="text-xs font-medium text-white text-center drop-shadow-md select-none">
      {label}
    </span>
  </motion.button>
);

const BSOD: React.FC<{ onReset: () => void }> = ({ onReset }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(onReset, 15000); // Reset after 15s
    const progressInterval = setInterval(() => {
      setProgress(prev => (prev < 100 ? prev + 1 : 100));
    }, 100);
    return () => {
      clearTimeout(timer);
      clearInterval(progressInterval);
    };
  }, [onReset]);

  return (
    <div className="fixed inset-0 bg-[#0078d7] text-white p-10 md:p-20 font-sans z-[9999] flex flex-col justify-center select-none cursor-none">
      <div className="max-w-3xl space-y-8">
        <div className="text-[120px] leading-none">:(</div>
        <h1 className="text-3xl md:text-4xl font-light leading-snug">
          Your PC ran into a problem and needs to restart. We're just collecting some error info, and then we'll restart for you.
        </h1>
        <div className="text-xl md:text-2xl font-light">
          {progress}% complete
        </div>
        <div className="flex gap-10 items-start pt-10">
          <div className="bg-white p-4 w-32 h-32 flex items-center justify-center">
            <div className="text-black text-[10px] text-center leading-tight">
              SCAN TO <br/>REPORT ISSUE
            </div>
          </div>
          <div className="space-y-2 text-sm opacity-90">
            <p>For more information about this issue and possible fixes, visit https://www.windows.com/stopcode</p>
            <p>If you call a support person, give them this info:</p>
            <p className="font-bold">Stop code: SYSTEM_SERVICE_EXCEPTION</p>
            <p className="font-bold">What failed: digital_alibi_driver.sys</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const FakeUpdate: React.FC<{ onReset: () => void }> = ({ onReset }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 99) return 99; // Hang at 99%
        return prev + (Math.random() * 0.5);
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-black text-white z-[9999] flex flex-col items-center justify-center font-sans select-none cursor-wait">
      <div className="relative w-24 h-24 mb-8">
        <motion.div
           animate={{ rotate: 360 }}
           transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
           className="absolute inset-0 border-4 border-t-white border-white/20 rounded-full"
        />
      </div>
      <h2 className="text-2xl font-light mb-2">Installing updates... {Math.floor(progress)}%</h2>
      <p className="text-gray-400">Please keep your computer on.</p>
    </div>
  );
};

const SecurityAlert: React.FC<{ onReset: () => void }> = ({ onReset }) => {
  return (
    <div className="fixed inset-0 bg-red-950 flex items-center justify-center z-[9999] p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-lg shadow-2xl max-w-lg w-full overflow-hidden"
      >
        <div className="bg-red-600 p-4 flex items-center gap-3 text-white">
          <ShieldAlert size={24} />
          <h3 className="font-bold uppercase tracking-tight">System Security Violation</h3>
        </div>
        <div className="p-8 space-y-4">
          <div className="space-y-2">
            <p className="text-slate-900 font-medium text-lg leading-tight">Unauthorized Access Detected</p>
            <p className="text-slate-600 text-sm">
              The system has detected an attempt to access encrypted personal storage. For security purposes, this device has been temporarily locked.
            </p>
          </div>
          <div className="bg-slate-100 p-4 rounded text-[10px] font-mono text-slate-500 break-all">
            ERR_AUTH_LEVEL_MISMATCH: TARGET_SECURE_STORAGE_V4
            TIMESTAMP: {new Date().toISOString()}
            SEC_LOG: /var/log/security/breach_attempt.log
            ACTION: LOCK_LOCAL_STORAGE
          </div>
          <button 
            onClick={onReset}
            className="w-full bg-slate-900 text-white py-3 rounded-md font-medium hover:bg-slate-800 transition-colors"
          >
            Authenticate to Unlock
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [mode, setMode] = useState<DefenseMode>('none');
  const [time, setTime] = useState(new Date());
  const [isLocked, setIsLocked] = useState(false);
  const [showHints, setShowHints] = useState(true);
  const [notifications, setNotifications] = useState<{ id: string; text: string }[]>([]);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);

    // Random notification interval
    const notifInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        const id = Math.random().toString(36).substr(2, 9);
        const texts = [
          "System update available",
          "Low battery warning",
          "New email from: David",
          "Syncing files to cloud...",
          "Anti-virus: No threats found",
        ];
        setNotifications(prev => [...prev, { id, text: texts[Math.floor(Math.random() * texts.length)] }]);
        setTimeout(() => {
          setNotifications(prev => prev.filter(n => n.id !== id));
        }, 5000);
      }
    }, 15000);
    
    // Keyboard listener for Panic Mode (Alt + P)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key === 'p') {
        setMode('bsod');
      }
      if (e.altKey && e.key === 'h') {
        setShowHints(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearInterval(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSensitiveAction = (type: DefenseMode) => {
    setMode(type);
  };

  const reset = () => setMode('none');

  return (
    <div className="h-screen w-screen bg-[#0f172a] overflow-hidden flex flex-col font-sans relative">
      <AnimatePresence mode="wait">
        {mode === 'bsod' && <BSOD key="bsod" onReset={reset} />}
        {mode === 'update' && <FakeUpdate key="update" onReset={reset} />}
        {mode === 'security' && <SecurityAlert key="security" onReset={reset} />}
      </AnimatePresence>

      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-slate-950 to-black" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px]" />
      </div>

      {/* Main Desktop Area */}
      <main className="flex-1 p-6 relative z-10 grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-x-2 gap-y-6 auto-rows-min">
        <DesktopIcon 
          icon={<Globe />} 
          label="Browser" 
          showSensitiveHints={showHints}
          onTrigger={() => {}} 
        />
        <DesktopIcon 
          icon={<Terminal />} 
          label="System Console" 
          showSensitiveHints={showHints}
          onTrigger={() => {}} 
        />
        <DesktopIcon 
          icon={<ImageIcon />} 
          label="Gallery" 
          showSensitiveHints={showHints}
          onTrigger={() => {}} 
        />
        <DesktopIcon 
          icon={<Settings />} 
          label="Control Panel" 
          showSensitiveHints={showHints}
          onTrigger={() => {}} 
        />
        
        {/* Sensitive Items (Traps) */}
        <DesktopIcon 
          icon={<CreditCard />} 
          label="M-Banking" 
          isSensitive
          showSensitiveHints={showHints}
          onTrigger={() => handleSensitiveAction('bsod')} 
        />
        <DesktopIcon 
          icon={<FolderLock />} 
          label="Corporate Data" 
          isSensitive
          showSensitiveHints={showHints}
          onTrigger={() => handleSensitiveAction('update')} 
        />
        <DesktopIcon 
          icon={<Lock />} 
          label="Secret Vault" 
          isSensitive
          showSensitiveHints={showHints}
          onTrigger={() => handleSensitiveAction('security')} 
        />
        <DesktopIcon 
          icon={<ShieldAlert />} 
          label="Security Log" 
          isSensitive
          showSensitiveHints={showHints}
          onTrigger={() => handleSensitiveAction('bsod')} 
        />
         <DesktopIcon 
          icon={<FolderLock />} 
          label="Tax Return" 
          isSensitive
          showSensitiveHints={showHints}
          onTrigger={() => handleSensitiveAction('update')} 
        />
      </main>

      {/* Taskbar */}
      <footer className="h-12 bg-black/60 backdrop-blur-xl border-t border-white/10 flex items-center justify-between px-4 z-20 relative">
        <div className="flex items-center gap-4 h-full">
          <button className="p-2 hover:bg-white/10 rounded-md transition-colors text-white">
            <Monitor size={20} />
          </button>
          <div className="h-6 w-px bg-white/20 mx-2" />
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-white/10 rounded-md transition-colors text-white/50">
               <Search size={18} />
            </button>
            <div className="w-48 bg-white/5 border border-white/10 rounded-md px-3 py-1 text-xs text-white/40 hidden sm:block">
              Type to search...
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-white/80">
          <div className="flex items-center gap-2 hidden md:flex">
            <Volume2 size={16} />
            <Wifi size={16} />
            <Battery size={16} />
          </div>
          <div className="text-right flex flex-col items-end leading-none">
            <span className="text-xs font-semibold">
              {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            <span className="text-[10px] opacity-60">
              {time.toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
          </div>
        </div>
      </footer>

      {/* Notifications Portal */}
      <div className="fixed top-6 right-6 z-[100] flex flex-col gap-2">
        <AnimatePresence>
          {notifications.map(notif => (
            <motion.div
              key={notif.id}
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 300, opacity: 0 }}
              className="bg-black/80 backdrop-blur-md border border-white/10 p-4 rounded-lg shadow-xl text-white text-xs w-64 flex items-center gap-3"
            >
              <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
              {notif.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Intro Overlay UI */}
      {!isLocked && (
        <motion.div 
          exit={{ opacity: 0, scale: 1.1 }}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
        >
          <div className="max-w-md text-center space-y-6">
            <div className="w-20 h-20 bg-indigo-600 rounded-3xl mx-auto flex items-center justify-center shadow-2xl shadow-indigo-500/20">
              <ShieldAlert size={40} className="text-white" />
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-white tracking-tight">Digital Alibi Ready</h1>
              <p className="text-slate-400 text-sm">
                Borrower mode activated. Sensitive icons are marked with a red dot. If clicked, they will trigger a fake system failure.
              </p>
              <div className="flex flex-col gap-1 text-[10px] text-indigo-400 font-mono uppercase tracking-wider pt-2">
                 <span>ALT + P: Instant Panic (BSOD)</span>
                 <span>ALT + H: Toggle Stealth Mode</span>
              </div>
            </div>
            <button 
              onClick={() => setIsLocked(true)}
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-500 transition-all transform hover:scale-105 active:scale-95"
            >
              Enter Dashboard
            </button>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
              Tip: Press F11 for full immersion
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
