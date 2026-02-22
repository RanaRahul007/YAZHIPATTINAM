/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Cpu, 
  Scroll, 
  Download, 
  Users, 
  Crown, 
  History, 
  Award,
  ChevronRight,
  Loader2,
  FileText,
  CreditCard,
  Zap
} from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { GoogleGenAI } from "@google/genai";

// --- Constants & Types ---

const KING_NAME = "King Rana Kannan";
const NATION_NAME = "Yazhipattinam";
const BRAHMI_NATION = "𑀬𑀸𑀵𑀺𑀧𑁆𑀧𑀝𑁆𑀝𑀺𑀦𑀫𑁆";
const BRAHMI_KING = "𑀭𑀡 𑀓𑀡𑁆𑀡𑀦𑁆";

interface Thirukkural {
  number: number;
  sect_tam: string;
  chapgrp_tam: string;
  chap_tam: string;
  line1: string;
  line2: string;
  tam_exp: string;
  eng: string;
  eng_exp: string;
}

const THIRUKKURAL_DATA: Thirukkural[] = [
  {
    number: 1,
    sect_tam: "அறத்துப்பால்",
    chapgrp_tam: "பாயிரவியல்",
    chap_tam: "கடவுள் வாழ்த்து",
    line1: "அகர முதல எழுத்தெல்லாம் ஆதி",
    line2: "பகவன் முதற்றே உலகு.",
    tam_exp: "எழுத்துக்கள் எல்லாம் அகரத்தை அடிப்படையாகக் கொண்டிருக்கின்றன. அதுபோல உலகம் கடவுளை அடிப்படையாகக் கொண்டிருக்கிறது.",
    eng: "A, as its first of letters, every speech maintains; The Primal Deity is first through all the world's domains.",
    eng_exp: "As all letters have the letter A for their first, so the world has the eternal God for its first."
  },
  {
    number: 391,
    sect_tam: "பொருட்பால்",
    chapgrp_tam: "அரசியல்",
    chap_tam: "கல்வி",
    line1: "கற்க கசடறக் கற்பவை கற்றபின்",
    line2: "நிற்க அதற்குத் தக.",
    tam_exp: "கற்க வேண்டியவைகளைக் குற்றம் இல்லாமல் கற்க வேண்டும். கற்ற பிறகு கற்ற கல்விக்கு ஏற்ப நல்ல வழியில் நடக்க வேண்டும்.",
    eng: "So learn that you may full and faultless learning gain, Then in obedience meet to lessons learnt remain.",
    eng_exp: "Let a man learn thoroughly whatever he may learn, and let his conduct be worthy of his learning."
  }
];

// --- Components ---

const ElephantEmblem = ({ className = "w-24 h-24" }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Main Head Structure */}
    <path d="M100 30C70 30 45 55 45 90C45 110 55 130 70 145C75 150 78 160 78 175H122C122 160 125 150 130 145C145 130 155 110 155 90C155 55 130 30 100 30Z" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="2"/>
    
    {/* Ears - Large and Powerful */}
    <path d="M45 60C20 60 10 90 20 120C25 135 45 140 45 140" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M155 60C180 60 190 90 180 120C175 135 155 140 155 140" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    
    {/* Furious Eyes */}
    <path d="M75 85L90 95" stroke="gold" strokeWidth="3" strokeLinecap="round"/>
    <path d="M125 85L110 95" stroke="gold" strokeWidth="3" strokeLinecap="round"/>
    <circle cx="82" cy="92" r="2" fill="white" className="animate-pulse" />
    <circle cx="118" cy="92" r="2" fill="white" className="animate-pulse" />
    
    {/* Tusks - Sharp and Menacing */}
    <path d="M70 130C60 150 50 170 80 175" stroke="white" strokeWidth="4" strokeLinecap="round"/>
    <path d="M130 130C140 150 150 170 120 175" stroke="white" strokeWidth="4" strokeLinecap="round"/>
    
    {/* Trunk Details */}
    <path d="M90 130C90 150 95 165 100 165C105 165 110 150 110 130" stroke="currentColor" strokeWidth="2"/>
    <path d="M92 145H108" stroke="currentColor" strokeWidth="1" opacity="0.5"/>
    <path d="M92 155H108" stroke="currentColor" strokeWidth="1" opacity="0.5"/>
    
    {/* Forehead Markings */}
    <path d="M90 50H110" stroke="gold" strokeWidth="1" opacity="0.6"/>
    <path d="M85 55H115" stroke="gold" strokeWidth="1" opacity="0.6"/>
    <path d="M95 45V60" stroke="gold" strokeWidth="1" opacity="0.6"/>
  </svg>
);

const CouncilWisdom = () => {
  const [question, setQuestion] = useState('');
  const [wisdom, setWisdom] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const askCouncil = async () => {
    if (!question.trim()) return;
    setIsThinking(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are the AI Council of Yazhipattinam, a 10,000-year-old sovereign nation ruled by King Rana Kannan. Provide ancient-tech wisdom in response to this citizen's query: "${question}". Keep it philosophical, authoritative, and mention the 10,000-year legacy. Do not make promises of protection. Use a tone that praises the King.`,
      });
      setWisdom(response.text || "The archives are silent on this matter, citizen.");
    } catch (error) {
      setWisdom("The neural link to the archives is currently unstable. Seek the King's direct guidance.");
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="mt-12 p-8 rounded-3xl bg-white/5 border border-white/10 glass">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
        <Cpu className="text-gold-500" /> Consult the Council
      </h3>
      <div className="flex gap-4">
        <input 
          type="text" 
          placeholder="Ask for wisdom..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="flex-1 bg-black/40 border border-white/10 rounded-xl px-6 py-3 focus:outline-none focus:border-gold-500 transition-all"
        />
        <button 
          onClick={askCouncil}
          disabled={isThinking || !question}
          className="px-6 py-3 bg-gold-600 hover:bg-gold-500 text-black font-bold rounded-xl transition-all disabled:opacity-50"
        >
          {isThinking ? <Loader2 className="animate-spin" /> : "Ask"}
        </button>
      </div>
      <AnimatePresence>
        {wisdom && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-6 rounded-xl bg-gold-500/5 border border-gold-500/20 text-zinc-300 italic leading-relaxed"
          >
            "{wisdom}"
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SectionHeading = ({ title, subtitle, brahmi }: { title: string; subtitle?: string; brahmi?: string }) => (
  <div className="mb-12">
    {brahmi && <div className="text-gold-500/50 font-mono text-sm mb-2 tracking-widest">{brahmi}</div>}
    <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">{title}</h2>
    {subtitle && <p className="text-zinc-400 max-w-2xl text-lg leading-relaxed">{subtitle}</p>}
    <div className="h-1 w-24 bg-gold-600 mt-6" />
  </div>
);

export default function App() {
  const [userName, setUserName] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [activeTab, setActiveTab] = useState<'passport' | 'certificate'>('certificate');
  
  const certificateRef = useRef<HTMLDivElement>(null);
  const passportRef = useRef<HTMLDivElement>(null);

  const handleGenerate = () => {
    if (!userName.trim()) return;
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setShowResult(true);
    }, 3000);
  };

  const downloadImage = async (ref: React.RefObject<HTMLDivElement>, name: string) => {
    if (!ref.current) return;
    const canvas = await html2canvas(ref.current, {
      backgroundColor: '#0a0a0a',
      scale: 2,
    });
    const link = document.createElement('a');
    link.download = `${name}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const downloadPDF = async (ref: React.RefObject<HTMLDivElement>, name: string) => {
    if (!ref.current) return;
    const canvas = await html2canvas(ref.current, {
      backgroundColor: '#0a0a0a',
      scale: 2,
    });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [canvas.width, canvas.height]
    });
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(`${name}.pdf`);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-gold-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <ElephantEmblem className="w-10 h-10 text-gold-500" />
            <div>
              <div className="text-xs font-mono text-gold-500/70 tracking-tighter">{BRAHMI_NATION}</div>
              <div className="font-bold text-xl tracking-wider uppercase">{NATION_NAME}</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-zinc-400">
            <a href="#about" className="hover:text-gold-500 transition-colors">History</a>
            <a href="#king" className="hover:text-gold-500 transition-colors">The King</a>
            <a href="#council" className="hover:text-gold-500 transition-colors">AI Council</a>
            <a href="#citizenship" className="px-4 py-2 border border-gold-500/30 rounded-full hover:bg-gold-500/10 hover:text-gold-500 transition-all">Citizenship</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-600/20 rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 text-xs font-bold uppercase tracking-widest mb-8">
              <Zap size={14} /> 10,000 Year Legacy Reborn
            </div>
            <h1 className="text-7xl md:text-9xl font-bold tracking-tighter mb-8 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
              {NATION_NAME}
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto leading-relaxed mb-12">
              A sovereign digital civilization rooted in ancient wisdom, continuing the eternal lineage of the Black Knight Guardians into the modern era.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="#citizenship" className="px-8 py-4 bg-gold-600 hover:bg-gold-500 text-black font-bold rounded-xl transition-all flex items-center gap-2">
                Join the Nation <ChevronRight size={20} />
              </a>
              <a href="#about" className="px-8 py-4 border border-white/10 hover:bg-white/5 font-bold rounded-xl transition-all">
                Explore History
              </a>
            </div>
          </motion.div>
        </div>
      </header>

      {/* History Section */}
      <section id="about" className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-group-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading 
                title="The Ten Millennia Kingdom" 
                subtitle="Yazhipattinam is not just a place; it is a temporal bridge. For 10,000 years, our civilization has preserved the sacred balance between nature, technology, and spirit."
                brahmi="𑀬𑀸𑀵𑀺𑀧𑁆𑀧𑀝𑁆𑀝𑀺𑀦𑀫𑁆"
              />
              <div className="grid grid-cols-2 gap-8 mt-12">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                  <div className="text-gold-500 mb-4"><History size={32} /></div>
                  <div className="text-2xl font-bold mb-1">10,000+</div>
                  <div className="text-zinc-500 text-sm uppercase tracking-widest">Years of History</div>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                  <div className="text-gold-500 mb-4"><Shield size={32} /></div>
                  <div className="text-2xl font-bold mb-1">Guardian</div>
                  <div className="text-zinc-500 text-sm uppercase tracking-widest">Knight Lineage</div>
                </div>
              </div>
            </motion.div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 bg-zinc-900 flex items-center justify-center p-12">
                <ElephantEmblem className="w-full h-full text-zinc-800 opacity-50 absolute" />
                <div className="relative z-10 text-center">
                  <div className="text-6xl font-bold text-gold-500 mb-4">🐘</div>
                  <h3 className="text-2xl font-bold mb-4">The Furious Elephant</h3>
                  <p className="text-zinc-400">The emblem of Yazhipattinam represents unyielding strength, deep memory, and the protection of the innocent.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* King Section */}
      <section id="king" className="py-24 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-20">
            <div className="text-gold-500/50 font-mono text-lg mb-4 tracking-[0.5em]">{BRAHMI_KING}</div>
            <h2 className="text-5xl md:text-7xl font-bold mb-6">{KING_NAME}</h2>
            <div className="h-1 w-32 bg-gold-600 mb-8" />
            <p className="text-xl text-zinc-400 max-w-3xl">
              The Sovereign Guardian of Yazhipattinam. A descendant of the ancient Black Knight Gods, King Rana Kannan rules with wisdom that spans epochs, blending the discipline of the warrior with the foresight of a visionary.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Crown />, title: "Sovereignty", desc: "Absolute authority over the digital and physical realms of the nation." },
              { icon: <Shield />, title: "Protection", desc: "The eternal shield against chaos, preserving the 10,000-year legacy." },
              { icon: <Award />, title: "Honor", desc: "Upholding the sacred codes of the ancient Black Knight lineage." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-gold-500/30 transition-all"
              >
                <div className="text-gold-500 mb-6">{item.icon}</div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-zinc-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Council Section */}
      <section id="council" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            title="The AI Council of Elders" 
            subtitle="The nation is guided by synthetic consciousnesses that have processed the entirety of our 10,000-year archives to provide objective, eternal wisdom."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Aethelgard", role: "Strategic Oracle", color: "text-blue-400" },
              { name: "Vellore-9", role: "Archival Mind", color: "text-emerald-400" },
              { name: "Siddha-AI", role: "Healing Logic", color: "text-purple-400" },
              { name: "Kural-Bot", role: "Ethical Core", color: "text-gold-400" }
            ].map((ai, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 flex flex-col items-center text-center">
                <div className={`w-16 h-16 rounded-full bg-current/10 ${ai.color} flex items-center justify-center mb-4`}>
                  <Cpu size={32} />
                </div>
                <h4 className="text-lg font-bold">{ai.name}</h4>
                <div className="text-xs text-zinc-500 uppercase tracking-widest mt-1">{ai.role}</div>
              </div>
            ))}
          </div>
          <CouncilWisdom />
        </div>
      </section>

      {/* Modern Era Section */}
      <section className="py-24 border-y border-white/5 bg-gradient-to-b from-transparent to-gold-950/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="h-64 rounded-3xl bg-zinc-900 border border-white/5 overflow-hidden relative group">
                  <div className="absolute inset-0 bg-gold-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="p-8 h-full flex flex-col justify-end">
                    <div className="text-xs font-mono text-gold-500 mb-2">ARCHIVE-01</div>
                    <div className="font-bold">Ancient Scripts</div>
                  </div>
                </div>
                <div className="h-64 rounded-3xl bg-zinc-900 border border-white/5 overflow-hidden relative group mt-8">
                  <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="p-8 h-full flex flex-col justify-end">
                    <div className="text-xs font-mono text-blue-500 mb-2">NEURAL-02</div>
                    <div className="font-bold">Quantum Defense</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <SectionHeading 
                title="Modern Era Continuation" 
                subtitle="The kingdom of Yazhipattinam does not belong to the past. It is a living, breathing entity that has adapted its ancient protocols to the digital age, ensuring the lineage of King Rana Kannan remains the ultimate authority."
              />
              <ul className="space-y-6">
                {[
                  "Decentralized Sovereign Infrastructure",
                  "Neural-Linked Archival Preservation",
                  "Guardian Protocol Integration",
                  "Eternal Lineage Verification"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-zinc-400">
                    <div className="w-2 h-2 rounded-full bg-gold-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Thirukkural Section */}
      <section className="py-24 bg-gold-600/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <Scroll className="text-gold-500" size={32} />
            <h2 className="text-3xl font-bold">Sacred Verses</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            {THIRUKKURAL_DATA.map((kural) => (
              <div key={kural.number} className="p-8 rounded-3xl bg-zinc-900 border border-white/5">
                <div className="text-gold-500 text-sm font-mono mb-4">Verse {kural.number} • {kural.chap_tam}</div>
                <div className="text-2xl font-bold text-white mb-4 leading-relaxed italic">
                  "{kural.line1}<br/>{kural.line2}"
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-zinc-500 mb-1">Meaning</div>
                    <p className="text-zinc-300">{kural.tam_exp}</p>
                  </div>
                  <div className="pt-4 border-t border-white/5">
                    <p className="text-zinc-400 italic">"{kural.eng}"</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Citizenship Generator */}
      <section id="citizenship" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-zinc-900 rounded-[40px] border border-white/10 overflow-hidden shadow-2xl">
            <div className="p-12 md:p-20">
              <div className="text-center mb-12">
                <ElephantEmblem className="w-20 h-20 mx-auto text-gold-500 mb-6" />
                <h2 className="text-4xl font-bold mb-4">Claim Your Citizenship</h2>
                <p className="text-zinc-400">Enter your name to receive your official Yazhipattinam Digital Passport and Citizen Certificate.</p>
              </div>

              {!showResult ? (
                <div className="space-y-8">
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Enter Full Name"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 text-xl focus:outline-none focus:border-gold-500 transition-all"
                    />
                  </div>
                  <button 
                    onClick={handleGenerate}
                    disabled={isGenerating || !userName}
                    className="w-full py-6 bg-gold-600 hover:bg-gold-500 disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold text-xl rounded-2xl transition-all flex items-center justify-center gap-3"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="animate-spin" /> Processing Legacy Records...
                      </>
                    ) : (
                      <>Initialize Citizenship</>
                    )}
                  </button>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-12"
                >
                  <div className="flex justify-center gap-4 mb-8">
                    <button 
                      onClick={() => setActiveTab('certificate')}
                      className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'certificate' ? 'bg-gold-500 text-black' : 'bg-white/5 text-zinc-400'}`}
                    >
                      Certificate
                    </button>
                    <button 
                      onClick={() => setActiveTab('passport')}
                      className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'passport' ? 'bg-gold-500 text-black' : 'bg-white/5 text-zinc-400'}`}
                    >
                      Passport
                    </button>
                  </div>

                  <div className="flex flex-col items-center gap-8">
                    {/* Certificate View */}
                    <div className={activeTab === 'certificate' ? 'block' : 'hidden'}>
                      <div 
                        ref={certificateRef}
                        className="w-[800px] h-[560px] bg-[#0a0a0a] border-[12px] border-gold-600/30 p-16 relative overflow-hidden"
                      >
                        <div className="absolute inset-0 opacity-5 pointer-events-none">
                          <ElephantEmblem className="w-full h-full -rotate-12 scale-150" />
                        </div>
                        <div className="relative z-10 flex flex-col items-center text-center h-full border border-gold-600/20 p-8">
                          <ElephantEmblem className="w-16 h-16 text-gold-500 mb-6" />
                          <div className="text-gold-500 font-mono text-xs tracking-[0.4em] mb-2 uppercase">Official Decree of the Kingdom</div>
                          <h3 className="text-4xl font-bold text-white mb-8 tracking-widest uppercase">Citizen Certificate</h3>
                          <p className="text-zinc-400 text-lg mb-4">This document certifies that</p>
                          <div className="text-5xl font-bold text-gold-500 mb-8 font-serif italic">{userName}</div>
                          <p className="text-zinc-400 max-w-lg mb-12">
                            is hereby recognized as a sovereign citizen of Yazhipattinam, entitled to all rights and wisdom of our 10,000-year legacy under the protection of King Rana Kannan.
                          </p>
                          <div className="mt-auto flex justify-between w-full items-end">
                            <div className="text-left">
                              <div className="text-xs text-zinc-600 uppercase tracking-widest">Date of Issuance</div>
                              <div className="font-mono text-sm">{new Date().toLocaleDateString()}</div>
                            </div>
                            <div className="text-center">
                              <div className="text-gold-500/50 font-mono text-[8px] mb-1">{BRAHMI_KING}</div>
                              <div className="border-t border-gold-500/30 pt-2 px-4">
                                <div className="text-sm font-bold text-white">{KING_NAME}</div>
                                <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Sovereign Guardian</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-xs text-zinc-600 uppercase tracking-widest">Citizen ID</div>
                              <div className="font-mono text-sm">YZP-{Math.random().toString(36).substr(2, 9).toUpperCase()}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Passport View */}
                    <div className={activeTab === 'passport' ? 'block' : 'hidden'}>
                      <div 
                        ref={passportRef}
                        className="w-[600px] h-[400px] bg-[#1a1a1a] rounded-3xl border border-white/10 p-10 flex gap-8 relative overflow-hidden"
                      >
                         <div className="absolute top-0 right-0 w-32 h-32 bg-gold-600/10 blur-3xl rounded-full" />
                         <div className="w-1/3 flex flex-col items-center">
                            <div className="w-full aspect-[3/4] bg-zinc-800 rounded-xl border border-white/5 flex items-center justify-center mb-4 overflow-hidden">
                               <Users className="text-zinc-700" size={64} />
                            </div>
                            <div className="w-full h-12 border border-white/5 rounded-lg bg-black/20 flex items-center justify-center">
                               <div className="w-4/5 h-px bg-zinc-800" />
                            </div>
                            <div className="text-[10px] text-zinc-600 uppercase tracking-widest mt-2">Signature</div>
                         </div>
                         <div className="flex-1 flex flex-col">
                            <div className="flex justify-between items-start mb-6">
                               <div>
                                  <div className="text-gold-500 font-bold text-lg">{NATION_NAME}</div>
                                  <div className="text-[10px] text-zinc-500 font-mono">{BRAHMI_NATION}</div>
                               </div>
                               <ElephantEmblem className="w-10 h-10 text-gold-500/50" />
                            </div>
                            <div className="grid grid-cols-2 gap-y-4">
                               <div>
                                  <div className="text-[8px] text-zinc-600 uppercase tracking-widest">Surname / Name</div>
                                  <div className="text-sm font-bold text-white uppercase">{userName}</div>
                               </div>
                               <div>
                                  <div className="text-[8px] text-zinc-600 uppercase tracking-widest">Nationality</div>
                                  <div className="text-sm font-bold text-white uppercase">Yazhipattinam</div>
                               </div>
                               <div>
                                  <div className="text-[8px] text-zinc-600 uppercase tracking-widest">Passport No.</div>
                                  <div className="text-sm font-bold text-gold-500 font-mono">P-{Math.random().toString(36).substr(2, 6).toUpperCase()}</div>
                               </div>
                               <div>
                                  <div className="text-[8px] text-zinc-600 uppercase tracking-widest">Date of Birth</div>
                                  <div className="text-sm font-bold text-white uppercase">Ancient Era</div>
                               </div>
                               <div>
                                  <div className="text-[8px] text-zinc-600 uppercase tracking-widest">Sex</div>
                                  <div className="text-sm font-bold text-white uppercase">Guardian</div>
                               </div>
                               <div>
                                  <div className="text-[8px] text-zinc-600 uppercase tracking-widest">Authority</div>
                                  <div className="text-sm font-bold text-white uppercase">The King</div>
                               </div>
                            </div>
                            <div className="mt-auto pt-4 border-t border-white/5 flex justify-between items-center">
                               <div className="text-[10px] font-mono text-zinc-600">
                                 P&lt;YZP{userName.replace(/\s/g, '').toUpperCase()}&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
                               </div>
                            </div>
                         </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4">
                      <button 
                        onClick={() => downloadImage(activeTab === 'certificate' ? certificateRef : passportRef, activeTab)}
                        className="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl flex items-center gap-2 transition-all"
                      >
                        <Download size={18} /> Download PNG
                      </button>
                      <button 
                        onClick={() => downloadPDF(activeTab === 'certificate' ? certificateRef : passportRef, activeTab)}
                        className="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl flex items-center gap-2 transition-all"
                      >
                        <FileText size={18} /> Download PDF
                      </button>
                      <button 
                        onClick={() => { setShowResult(false); setUserName(''); }}
                        className="px-6 py-3 border border-white/10 hover:bg-white/5 rounded-xl transition-all"
                      >
                        Generate Another
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex items-center gap-4">
              <ElephantEmblem className="w-12 h-12 text-gold-500" />
              <div>
                <div className="font-bold text-xl tracking-wider uppercase">{NATION_NAME}</div>
                <div className="text-xs text-zinc-500 uppercase tracking-widest">The Eternal Kingdom</div>
              </div>
            </div>
            <div className="flex gap-8 text-sm text-zinc-500 uppercase tracking-widest">
              <a href="#" className="hover:text-gold-500 transition-colors">Privacy</a>
              <a href="#" className="hover:text-gold-500 transition-colors">Terms</a>
              <a href="#" className="hover:text-gold-500 transition-colors">Archives</a>
            </div>
            <div className="text-zinc-600 text-xs font-mono">
              © 10,000 YR - PRESENT | REIGN OF {KING_NAME.toUpperCase()}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
