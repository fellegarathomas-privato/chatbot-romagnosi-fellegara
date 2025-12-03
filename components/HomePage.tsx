import React from 'react';
import { ArrowRight, School, Compass, MessageCircle, Moon, Sun, BookOpen } from 'lucide-react';

interface HomePageProps {
  onStart: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onStart, isDarkMode, toggleTheme }) => {
  const AVATAR_URL = "https://20.gdromagnosi.it/img/xtra/logo.png";

  const features = [
    {
      icon: <BookOpen className="text-blue-500" size={24} />,
      title: "Scopri i Corsi",
      desc: "Dettagli su Tecnico Economico, Tecnologico e Professionale."
    },
    {
      icon: <Compass className="text-purple-500" size={24} />,
      title: "Fai il Quiz",
      desc: "Non sai cosa scegliere? Lasciati guidare dal nostro test."
    },
    {
      icon: <School className="text-green-500" size={24} />,
      title: "Vita Scolastica",
      desc: "Info su laboratori, progetti Erasmus e orari."
    }
  ];

  return (
    <div className={`min-h-[100dvh] w-full flex flex-col relative overflow-hidden transition-colors duration-500 font-sans ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>
      
      {/* Navbar */}
      <nav className="w-full p-6 flex justify-between items-center z-20 relative animate-message">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl shadow-md flex items-center justify-center p-1">
             <img src={AVATAR_URL} alt="Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">ISIS Romagnosi</h1>
            <p className={`text-xs font-medium uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Orientamento</p>
          </div>
        </div>
        <button 
          onClick={toggleTheme}
          className={`p-2.5 rounded-full transition-all border ${
             isDarkMode 
             ? 'bg-slate-800 border-slate-700 text-yellow-400 hover:bg-slate-700' 
             : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm'
          }`}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 relative z-10 w-full max-w-5xl mx-auto">
        
        <div className="text-center max-w-2xl mx-auto space-y-6 animate-pop-in">
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm mb-4 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 text-indigo-500">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
              Assistente Virtuale 24/7
           </div>
           
           <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
             Il tuo futuro <br/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
               inizia qui.
             </span>
           </h1>
           
           <p className={`text-lg md:text-xl leading-relaxed max-w-lg mx-auto ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
             Benvenuto all'ISIS G.D. Romagnosi. Chiedimi qualsiasi cosa sui nostri indirizzi di studio e trova la tua strada.
           </p>

           <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center items-center">
             <button 
                onClick={onStart}
                className="group relative px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-bold text-lg shadow-xl shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all hover:scale-105 active:scale-95 flex items-center gap-3 overflow-hidden"
             >
                <span className="relative z-10">Inizia a Chattare</span>
                <ArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
             </button>
           </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mt-16 animate-message [animation-delay:0.2s]">
           {features.map((feat, idx) => (
             <div 
               key={idx}
               className={`p-6 rounded-2xl border backdrop-blur-sm transition-all hover:-translate-y-1 ${
                 isDarkMode 
                 ? 'bg-slate-800/40 border-slate-700/50 hover:bg-slate-800/60' 
                 : 'bg-white/60 border-white/60 hover:bg-white/80 shadow-sm'
               }`}
             >
               <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${isDarkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
                 {feat.icon}
               </div>
               <h3 className="font-bold text-lg mb-1">{feat.title}</h3>
               <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{feat.desc}</p>
             </div>
           ))}
        </div>

      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-xs opacity-50 relative z-10">
        <p>© {new Date().getFullYear()} ISIS G.D. Romagnosi - Erba (CO)</p>
      </footer>
    </div>
  );
};
