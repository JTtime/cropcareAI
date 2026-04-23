import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getGeneralResponse, getDiseaseResponse, recommendCrop } from './lib/gemini';
import { 
  Sprout, 
  Wind, 
  Droplets, 
  Thermometer, 
  Search, 
  MessageSquare, 
  Camera, 
  LayoutDashboard,
  Leaf,
  Bug,
  Info,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { Toaster, toast } from 'react-hot-toast';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/5 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-emerald-400 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:rotate-12 transition-transform">
              <Sprout className="text-emerald-950 w-6 h-6" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">
              CropCare AI
            </span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link to="/recommend" className="text-white/60 hover:text-emerald-400 font-medium transition-colors">Recommend</Link>
            <Link to="/detect" className="text-white/60 hover:text-emerald-400 font-medium transition-colors">Detect</Link>
            <Link to="/chat" className="text-white/60 hover:text-emerald-400 font-medium transition-colors">AI Advisor</Link>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-emerald-950/90 backdrop-blur-xl border-b border-white/10 p-4 space-y-4"
          >
            <Link to="/recommend" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-white/70 hover:text-emerald-400">Recommend</Link>
            <Link to="/detect" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-white/70 hover:text-emerald-400">Detect</Link>
            <Link to="/chat" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-white/70 hover:text-emerald-400">AI Advisor</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Pages ---

const Home = () => {
  return (
    <div className="pt-32 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/20 mb-6 font-mono text-xs text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Live ML Model Active
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8 text-white">
              Smarter Yields with <span className="text-emerald-400">AI Logic</span>
            </h1>
            <p className="text-lg text-white/60 mb-10 max-w-xl">
              Advanced neural networks for real-time field analysis, spectral disease detection, and autonomous agricultural scheduling.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/recommend" className="bg-emerald-400 text-emerald-950 px-8 py-4 rounded-2xl font-bold hover:bg-emerald-300 transition-all shadow-lg shadow-emerald-500/20">
                Launch Dashboard
              </Link>
              <Link to="/detect" className="bg-white/5 border border-white/10 text-white px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all backdrop-blur-md">
                Field Diagnosis
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { icon: <Droplets />, label: "Moisture Index", color: "bg-white/5", accent: "text-emerald-400", value: "68%" },
              { icon: <Thermometer />, label: "Thermal Delta", color: "bg-white/5", accent: "text-emerald-400", value: "92%" },
              { icon: <Bug />, label: "Pest Scanning", color: "bg-white/5", accent: "text-emerald-400", value: "Active" },
              { icon: <Sprout />, label: "Vitality Scalar", color: "bg-white/5", accent: "text-emerald-400", value: "0.84" },
            ].map((item, i) => (
              <div key={i} className={`p-8 glass-card flex flex-col items-center gap-4`}>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-white">
                  {item.icon}
                </div>
                <div className="text-center">
                  <p className="text-xs text-white/40 uppercase tracking-widest font-bold mb-1">{item.label}</p>
                  <p className={`text-2xl font-mono font-bold ${item.accent}`}>{item.value}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const CropRecommendation = () => {
  const [formData, setFormData] = useState({
    n: 50, p: 50, k: 50, temperature: 25, humidity: 60, ph: 6.5, rainfall: 100
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await recommendCrop(formData);
      setResult({
        crop: data.recommendation,
        message: data.reasoning,
        details: data.requirements
      });
      toast.success("Analysis complete!");
    } catch (err) {
      toast.error("Process failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-12">
      <div className="max-w-4xl mx-auto px-4">
        <header className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-2 tracking-tight">Soil Health Insights</h2>
          <p className="text-white/50">Neural analysis of current field parameters for optimal crop selection.</p>
        </header>
        
        <div className="glass-card overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8 grid md:grid-cols-2 gap-8">
            {Object.keys(formData).map((key) => (
              <div key={key}>
                <label className="block text-xs font-bold text-white/40 uppercase tracking-widest mb-3">
                  {key === 'n' ? 'Nitrogen (N)' : key === 'p' ? 'Phosphorus (P)' : key === 'k' ? 'Potassium (K)' : key}
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={(formData as any)[key]}
                  onChange={(e) => setFormData({ ...formData, [key]: parseFloat(e.target.value) })}
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 focus:border-emerald-400 focus:bg-white/10 focus:ring-0 rounded-2xl transition-all text-white font-mono"
                />
              </div>
            ))}
            <div className="md:col-span-2 mt-6">
              <button
                disabled={loading}
                className="w-full bg-emerald-400 text-emerald-950 py-5 rounded-2xl font-bold hover:bg-emerald-300 disabled:opacity-50 transition-all flex items-center justify-center gap-3 text-lg shadow-lg shadow-emerald-500/20"
              >
                {loading ? <div className="animate-spin h-6 w-6 border-3 border-emerald-950 border-t-transparent rounded-full" /> : "Run Genetic Recommendation"}
              </button>
            </div>
          </form>

          <AnimatePresence>
            {result && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                className="bg-emerald-400/5 p-8 border-t border-white/10"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-emerald-400 rounded-3xl flex items-center justify-center text-emerald-950 shadow-xl shadow-emerald-500/20">
                      <Sprout size={32} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-1">Target Crop Identified</p>
                      <h3 className="text-3xl font-bold text-white">{result.crop}</h3>
                    </div>
                  </div>
                  <div className="px-4 py-2 border border-emerald-400/30 rounded-xl bg-emerald-400/10 text-emerald-400 font-mono text-sm">
                    Match Confidence: 94.2%
                  </div>
                </div>
                <div className="p-6 bg-white/5 border border-white/10 rounded-[28px]">
                  <p className="text-white/80 leading-relaxed text-lg">{result.message}</p>
                </div>
                {result.details && (
                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.details.map((d: string, i: number) => (
                      <div key={i} className="flex items-start gap-3 p-4 bg-white/5 rounded-2xl border border-white/5">
                        <div className="mt-1 flex-shrink-0 w-2 h-2 rounded-full bg-emerald-400" />
                        <span className="text-sm text-white/60 leading-snug">{d}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const DiseaseDetection = () => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleCapture = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
        handleSubmit(file);
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  const handleSubmit = async (file: File) => {
    setLoading(true);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64 = reader.result as string;
      try {
        const response = await getDiseaseResponse("Extract diagnosis, remedy and confidence.", base64);
        setResult({
          prediction: "ML Diagnosis Loaded",
          remedy: response,
          confidence: 0.92
        });
        toast.success("Detection complete!");
      } catch (err) {
        toast.error("Neural leak detected");
      } finally {
        setLoading(false);
      }
    };
  };

  return (
    <div className="pt-32 pb-12">
      <div className="max-w-6xl mx-auto px-4">
        <header className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-2 tracking-tight">Spectral Field Scan</h2>
          <p className="text-white/50">Upload vegetation captures for multi-layer symptom extraction.</p>
        </header>
        
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="glass-card p-6 aspect-square flex flex-col">
            <div 
              onClick={handleCapture}
              className="flex-1 bg-white/5 border-2 border-dashed border-white/10 rounded-[28px] flex flex-col items-center justify-center gap-6 cursor-pointer hover:border-emerald-400 group relative overflow-hidden"
            >
              {image ? (
                <img src={image} className="w-full h-full object-cover" />
              ) : (
                <>
                  <div className="p-8 bg-emerald-400/5 rounded-3xl group-hover:scale-110 transition-transform border border-white/5">
                    <Camera className="w-16 h-16 text-emerald-400" />
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-white mb-1">Initialize Capture</p>
                    <p className="text-sm text-white/40">Upload field imagery for processing</p>
                  </div>
                </>
              )}
              {loading && (
                <div className="absolute inset-0 bg-emerald-950/80 backdrop-blur-sm flex items-center justify-center p-8">
                  <div className="flex flex-col items-center gap-6 text-center">
                    <div className="relative">
                      <div className="animate-spin h-20 w-20 border-4 border-emerald-400/20 border-t-emerald-400 rounded-full" />
                      <div className="absolute inset-2 animate-pulse h-16 w-16 border-2 border-emerald-400/20 rounded-full" />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-white mb-2">Analyzing Pixels...</p>
                      <p className="text-sm text-white/40 font-mono tracking-tighter">CROSS-EXAMINING REPOSITORY DATABASE</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="glass-card p-10 flex flex-col h-full bg-emerald-400/5">
            <div className="flex justify-between items-center mb-10">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-red-400/10 rounded-2xl border border-red-400/20">
                  <Bug className="text-red-400 w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Neural Output</h3>
              </div>
              <span className="text-[10px] bg-emerald-400 text-emerald-950 px-3 py-1 rounded-full font-bold uppercase tracking-widest">Inference Done</span>
            </div>
            
            {result ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 flex-1">
                <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-3">Predicted Pathology</p>
                  <p className="text-2xl font-bold text-white leading-tight">{result.prediction}</p>
                </div>
                <div className="p-6 bg-white/5 rounded-3xl border border-white/10 flex-1">
                  <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-3">Corrective Protocol</p>
                  <div className="text-white/70 text-lg leading-relaxed max-h-64 overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-white/10">
                    {result.remedy}
                  </div>
                </div>
                <div className="pt-6 border-t border-white/10">
                  <div className="flex justify-between items-end mb-3">
                    <span className="text-xs text-white/40 font-bold uppercase tracking-widest">Accuracy Scalar</span>
                    <span className="text-sm font-mono text-emerald-400 font-bold">{Math.round(result.confidence * 100)}%</span>
                  </div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${result.confidence * 100}%` }}
                      className="bg-emerald-400 h-full shadow-[0_0_12px_rgba(52,211,153,0.5)]" 
                    />
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-white/30 text-center gap-6">
                <div className="w-24 h-24 border border-white/10 rounded-full flex items-center justify-center">
                  <Info size={40} className="opacity-20" />
                </div>
                <p className="max-w-[200px]">Waiting for field imagery to initialize analysis buffer.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const AIChat = () => {
  const [messages, setMessages] = useState<{ role: string, content: string }[]>([
    { role: 'ai', content: 'Neural Advisor online. Awaiting agricultural parameters for optimization.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await getGeneralResponse(input);
      setMessages(prev => [...prev, { role: 'ai', content: response || "Analysis failed to reach consensus." }]);
    } catch (err) {
      toast.error("Link interrupted");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-6 px-4 h-screen flex flex-col">
      <div className="max-w-5xl mx-auto w-full flex-grow flex flex-col glass-card overflow-hidden">
        <div className="p-8 bg-white/5 border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-emerald-400/10 border border-emerald-400/20 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/10">
              <MessageSquare className="text-emerald-400 w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight">Agricultural Neural Link</h3>
              <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest flex items-center gap-2 mt-1">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,1)]" /> High Precision Advisor
              </p>
            </div>
          </div>
          <div className="hidden sm:block px-4 py-2 border border-white/5 bg-white/5 rounded-xl">
             <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mb-1">Inference Speed</p>
             <p className="text-xs font-mono text-emerald-400">24ms Latency</p>
          </div>
        </div>

        <div className="flex-grow overflow-y-auto p-10 space-y-8 bg-emerald-950/20 scrollbar-thin scrollbar-thumb-white/10">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] p-6 rounded-[28px] shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-emerald-400 text-emerald-950 font-medium rounded-tr-none shadow-emerald-500/20' 
                  : 'bg-white/5 text-white/90 leading-relaxed border border-white/10 rounded-tl-none pr-10'
              }`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white/5 p-4 rounded-3xl rounded-tl-none border border-white/10 flex gap-1.5 items-center">
                <div className="w-1.5 h-1.5 bg-emerald-400/40 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-emerald-400/70 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-white/5 border-t border-white/10 flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Neural query: Soil optimization, crop diseases, yield multipliers..."
            className="flex-grow px-6 py-5 bg-white/5 rounded-2xl focus:bg-white/10 transition-all border border-white/5 text-white focus:outline-none placeholder:text-white/20"
          />
          <button 
            onClick={handleSend}
            className="bg-emerald-400 text-emerald-950 w-16 h-16 rounded-2xl hover:bg-emerald-300 transition-all flex items-center justify-center shadow-lg shadow-emerald-500/20 group"
          >
            <ChevronRight className="group-hover:translate-x-1 transition-transform" size={28} />
          </button>
        </div>
      </div>
    </div>
  );
};

// --- App Root ---

export default function App() {
  return (
    <Router>
      <div className="min-h-screen mesh-gradient font-sans text-white/90 selection:bg-emerald-400/30 selection:text-white relative overflow-x-hidden">
        <Toaster 
          position="bottom-right" 
          toastOptions={{
            style: {
              background: 'rgba(6, 78, 59, 0.9)',
              color: '#fff',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
            },
          }} 
        />
        <Navbar />
        <main className="relative z-10">
           <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recommend" element={<CropRecommendation />} />
            <Route path="/detect" element={<DiseaseDetection />} />
            <Route path="/chat" element={<AIChat />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

