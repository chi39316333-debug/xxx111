import React, { useState, useEffect } from "react";
import { 
  Plus, 
  Loader2, 
  Scan,
  ArrowRight,
  Sparkles,
  Search,
  Maximize2,
  X,
  ChevronDown,
  Brain,
  Zap,
  Activity,
  FileUp,
  UploadCloud,
  Layers,
  ChevronRight,
  Cloud,
  Save,
  Download,
  Share2,
  Image as ImageIcon,
  Globe,
  Clock,
  TrendingUp,
  Cpu
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { initAuth, googleSignIn, logout } from './lib/auth';
import * as driveService from './lib/drive';

// Types
interface IntelligenceSignal {
  title: string;
  description: string;
  insight: string;
  sentiment: string;
  urgency: number;
  imageUrl?: string; // Mocking imagery for editorial feel
  marketSignal: string; // e.g., "SOFT AUTHORITY ↑"
  confidence: number;
  // Professional Density (AI-01 Agents)
  trendScore: number;
  commercialVelocity: string;
  luxuryStability: number;
  saturationRisk: number;
  visualGravity: number; // Task AP-002
  retailMomentum: string; // Task RS-002
  // Phase 41-50 Tasks
  softAuthorityIndex: number; // Task SP-003
  visualTemperature: "COLD" | "WARM" | "NEUTRAL"; // Task VT-002
  luxuryDensity: number; // Task LD-002
  shapeLanguage: string; // Task SD-042
  // Phase 51-60 Tasks
  rarityScore: number; // Task VR-001
  trendEnergy: number; // Task ME-002
  accessoryMomentum: number; // Task AS-003
  crossBrandVector: string; // Task RR-002
  // Phase 61-90 Tasks
  trendLifecycle: "EMERGING" | "ACCELERATING" | "PEAKING" | "FATIGUING"; // Task GT-002
  garmentCategory: string; // Task GC-001
  contrastScore: number; // Task SC-002
  silhouetteHeat: number; // Task SS-042
  commercialScore: number; // Task RI-002
  narrativeFlow: string; // Task EF-002
  futureProbability: number; // Task FS-081
  socialTension: string; // Task ET-001
  visualDepthIndex: number; // Task VD-001
  commercialPotential: number; // Task RI-002
  luxuryRiskIndex: number; // Task TV-002
  // Phase 101-110 Tasks
  aestheticShiftIndex: number; // Task AS-102
  constructionIntelligence: string; // Task SA-102
  visualCalmBalance: number; // Task VC-102
  microStructureScore: number; // Task MD-102
  designIntentClicks: number; // Task FD-008
  isHero?: boolean;
  isPause?: boolean;
}

interface IntelligenceReport {
  title: string;
  strategicTrends: string[];
  silhouetteShifts: string;
  colorPalette: string[];
  marketImplications: string;
  confidenceScore: number;
}

interface AnalysisResult {
  silhouette: string;
  tailoring?: string;
  fabric: string;
  color: string;
  dna: string;
  luxuryScore: number;
  innovationScore: number;
}

interface PhysicsResult {
  tension: number;
  balance: number;
  gravity: string;
  physicsSummary: string;
}

interface CriticResult {
  verdict: string;
  criticism: string;
  historicalReference: string;
  judgment: string;
  rating: number;
}

interface CognitionResult {
  aestheticDensity: number;
  visualSilence: number;
  emotionalCompression: number;
  visualGravity: number;
  cognitionSummary: string;
  luxuryAuthority: string;
}

interface AtmosphereResult {
  lightingPhysics: string;
  acousticFrequency: string;
  temperature: string;
  materialPulse: string;
  universeAtmosphere: string;
}

interface ConsciousnessResult {
  interpretation: string;
  philosophy: string;
  nodes: { concept: string; visualCue: string; vibeScore: number }[];
}

interface TrajectoryPoint {
  period: string;
  focus: string;
  dnaShift: string;
}

interface TrajectoryResult {
  brand: string;
  evolutionSummary: string;
  trajectoryPoints: TrajectoryPoint[];
  futureProjection: string;
  designerPersona?: {
    persona: string;
    philosophy: string;
    creativeLogic: string;
    authorityLevel: number;
  };
  philosophy?: PhilosophyResult;
}

interface AuraResult {
  auraType: string;
  emotionalGravity: number;
  authorityScore: number;
  psychologicalImpact: string;
  auraEmbedding: string;
}

interface PhilosophyResult {
  brandSoul: string;
  humanBodyRelationship: string;
  socialTension: string;
  manifesto: string;
}

interface FutureSimulationResult {
  simulationYear: number;
  luxuryState: string;
  pivotalShift: string;
  scarcityDriver: string;
}

interface IntegrityResult {
  integrityScore: number;
  noiseLevel: number;
  purityAnalysis: string;
  verdict: string;
}

interface SensoryResult {
  tactilePulse: string;
  psychologicalWeight: number;
  resonance: string;
  materialSoul: string;
}

interface LongevityResult {
  timelessnessScore: number;
  fatigueRisk: number;
  eraResonance: string[];
  fiveYearRetention: string;
}

interface ClimateResult {
  globalAnxiety: number;
  minimalistExpansion: number;
  luxuryExhaustion: number;
  emergingAesthetic: string;
  climateVector: string;
}

interface CoutureResult {
  structuralPrecision: number;
  embroideryDensity: number;
  coutureTension: number;
  handicraftNarrative: string;
  luxurySilentIndex: number;
}

interface MaterialEmotionResult {
  emotionalMapping: Array<{ material: string; emotion: string; resonance: number }>;
  psychologicalWeight: string;
  tactilePhilosophy: string;
}

interface MasterCritiqueResult {
  masterVerdict: string;
  academicContext: string;
  innovationDepth: string;
  masterRating: number;
}

interface AtelierResult {
  structuralGravity: string;
  compositionTension: number;
  silhouetteArchitecture: string;
  atelierNarrative: string;
}

interface BodyMappingResult {
  auraExpansion: number;
  powerDynamics: string;
  bodyLanguageShift: string;
  mappingPhilosophy: string;
}

interface CinematicResult {
  filmLanguage: string;
  lightingLogic: string;
  cameraMovement: string;
  cinematicMood: string;
}

interface MarketCoreResult {
  marketSentiment: string;
  topTrends: Array<{ label: string; growth: number; status: string }>;
  luxurySignalStrength: number;
  buyerPersona: string;
  demandIntelligence: string;
}

interface StyleRankingResult {
  rankings: Array<{ style: string; rank: number; potential: string; trajectory: string }>;
  marketEmotion: string;
  commercialVerdict: string;
}

interface TrendHeatmapResult {
  styles: Array<{ name: string; heat: number; movement: string }>;
  globalReach: string;
  fatigueRisk: number;
}

interface BestsellerResult {
  predictionScore: number;
  keyDrivers: string[];
  marketWindow: string;
  verdict: string;
}

interface SaturationResult {
  aestheticFatigue: number;
  saturationWarning: string;
  nextVector: string;
  purityScore: number;
}

interface ProfessionalInsightResult {
  commercialScore: {
    trendStrength: number;
    luxuryDensity: number;
    aestheticLongevity: number;
    marketAcceptance: number;
    brandCompatibility: string[];
    totalCommercialIndex: number;
  };
  trendMomentum: {
    stage: string;
    velocity: string;
    drivers: string[];
    lifecycleSummary: string;
  };
  marketSegmentation: {
    luxurySegment: string;
    streetwearSegment: string;
    minimalistSegment: string;
    globalSentimentMap: string;
  };
}

interface StylePulseNode {
  city: string;
  mood: string;
  silhouette: string;
  temperature: string;
  signals: number;
}

interface EarlySignalNode {
  signal: string;
  origin: string;
  status: string;
  frequency: number;
}

interface SignalXStrategicResult {
  compressionLabels: string[];
  marketGaps: string[];
  riskWarnings: string[];
  dominantTemperature: string;
  opportunityVector: string;
}

interface DNAVaultResult {
  style: string;
  color: string;
  fabric: string;
  emotion: string;
  structure: string;
  luxury: string;
  vectorId: string;
}

interface PipelineStatus {
  status: string;
  nodes: string[];
  ingestionRate: string;
  dnaComplexity: string;
  activeSensors: number;
  lastDiscovery: string;
}

type TabType = "runway" | "archive" | "search" | "memory";

const MOCK_IMAGES = [
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1529139513477-3235a14d1f93?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1445205170230-053b830c6050?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1485230895905-24e0f4961d6a?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1506152983158-b4a74a01c721?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1588099768531-a72d4a198538?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1564485377539-4af72d1f6a2f?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1520006403909-838d6b92c22e?auto=format&fit=crop&q=80&w=1000"
];

const FutureDesignPortal: React.FC<{ 
  isOpen: boolean, 
  onClose: () => void, 
  signal: IntelligenceSignal | null 
}> = ({ isOpen, onClose, signal }) => {
  if (!signal) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-luxury-white flex flex-col overflow-hidden"
        >
          {/* Futuristic Navigation */}
          <nav className="p-10 flex justify-between items-center z-10">
             <div className="flex items-center gap-6">
                <div className="w-10 h-10 bg-brand-gold flex items-center justify-center">
                   <div className="w-4 h-4 bg-white rotate-45" />
                </div>
                <div className="space-y-1">
                   <h1 className="text-[12px] font-bold tracking-[1em] uppercase text-brand-gold">ModaUi Creative Node</h1>
                   <p className="text-[8px] uppercase tracking-widest opacity-40 italic">Global Creation System // SYNC</p>
                </div>
             </div>
             <button 
                onClick={onClose}
                className="group flex flex-col items-center gap-2"
             >
                <div className="text-[8px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all font-bold">Close Session</div>
                <X size={24} strokeWidth={1} />
             </button>
          </nav>

          <main className="flex-1 relative flex items-center justify-center p-20">
             {/* Background Fluid Shapes */}
             <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div 
                   animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.05, 0.1, 0.05],
                      rotate: [0, 90, 180, 270, 360]
                   }}
                   transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                   className="absolute -top-1/2 -left-1/2 w-full h-full border-[100px] border-luxury-black/10 rounded-full blur-[100px]"
                />
             </div>

             <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center w-full max-w-7xl z-10">
                {/* Visual Focus Column */}
                <div className="space-y-12">
                   <div className="relative aspect-[4/5] bg-luxury-black overflow-hidden group">
                      <img src={signal.imageUrl} className="w-full h-full object-cover grayscale opacity-60 mix-blend-screen transition-all duration-[3000ms] group-hover:scale-105" />
                      
                      {/* Neural Pulse Overlay */}
                      <motion.div 
                         initial={{ opacity: 0 }}
                         animate={{ opacity: 1 }}
                         className="absolute inset-0 bg-gradient-to-tr from-luxury-black/40 to-transparent"
                      />

                      {/* Design Geometry Overlays */}
                      <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
                         <motion.path 
                            d="M 100 100 L 400 100 L 400 600 L 100 600 Z"
                            fill="none"
                            stroke="white"
                            strokeWidth="1"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 4, ease: "easeInOut" }}
                         />
                         <circle cx="250" cy="350" r="150" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="10 10" />
                      </svg>

                      <div className="absolute bottom-10 left-10 space-y-4">
                         <span className="text-[10px] font-mono text-white/40 uppercase tracking-[0.5em]">Focus_Reference // {signal.shapeLanguage}</span>
                         <h2 className="text-4xl font-serif italic text-white leading-tight">Architecture of Design Intent</h2>
                      </div>
                   </div>
                </div>

                {/* Intelligence & Specs Column */}
                <div className="space-y-16">
                   <header className="space-y-6">
                      <h6 className="text-[10px] font-bold tracking-[0.8em] uppercase opacity-40">AI Design Parameters</h6>
                      <div className="h-px w-full bg-luxury-black/5" />
                   </header>

                   <div className="space-y-12">
                      <div className="grid grid-cols-2 gap-12">
                         <div className="space-y-2">
                            <span className="text-[8px] uppercase tracking-widest opacity-40 italic">Rhythmic Shift</span>
                            <p className="text-xl font-serif">{(signal.visualGravity * 10).toFixed(1)} / PULSE</p>
                         </div>
                         <div className="space-y-2">
                            <span className="text-[8px] uppercase tracking-widest opacity-40 italic">Micro Structure Density</span>
                            <p className="text-xl font-serif">{signal.microStructureScore}%</p>
                         </div>
                      </div>

                      <div className="space-y-6">
                         <span className="text-[8px] uppercase tracking-widest opacity-40 font-bold">Creation Status</span>
                         <div className="p-12 border border-luxury-black/5 bg-luxury-black/[0.02] flex flex-col items-center justify-center space-y-6">
                            <Loader2 size={32} className="animate-spin opacity-10" />
                            <p className="text-[10px] uppercase tracking-[0.8em] text-center font-bold">Future Entry Reserved</p>
                            <p className="text-[8px] uppercase tracking-widest opacity-40 text-center italic max-w-xs leading-relaxed">
                               The Design Studio is currently in synchronization with Global Luxury nodes. Entry will be granted upon system maturity.
                            </p>
                         </div>
                      </div>

                      <div className="pt-12 border-t border-luxury-black/5 flex justify-between items-end">
                         <div className="space-y-1">
                            <span className="text-[8px] uppercase tracking-widest opacity-40">Intent Recorded</span>
                            <p className="text-4xl font-serif italic">{signal.designIntentClicks}</p>
                         </div>
                         <div className="text-right space-y-2">
                            <span className="text-[8px] uppercase tracking-widest opacity-20">Session_ID: WH_DS_449</span>
                            <button className="block text-[10px] uppercase tracking-widest font-bold opacity-30 cursor-not-allowed">
                               Start Synthesis &gt;&gt;
                            </button>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </main>

          {/* Portal Footer */}
          <footer className="p-10 border-t border-luxury-black/5 bg-luxury-black/5 flex justify-between items-center">
             <div className="text-[8px] uppercase tracking-[0.4em] opacity-40 italic">
                ModaUi // FUTURE AI FASHION CREATION AUTHORITY
             </div>
             <div className="flex gap-8">
                <div className="flex items-center gap-3">
                   <div className="w-1 h-1 bg-luxury-black rounded-full animate-pulse" />
                   <span className="text-[8px] uppercase tracking-widest font-bold opacity-60">Neural Engine: Active</span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="w-1 h-1 bg-luxury-black/20 rounded-full" />
                   <span className="text-[8px] uppercase tracking-widest font-bold opacity-20">Creative Core: Locked</span>
                </div>
             </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>("runway");
  const [signals, setSignals] = useState<IntelligenceSignal[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Interaction State
  const [selectedSignal, setSelectedSignal] = useState<IntelligenceSignal | null>(null);
  const [perceptionData, setPerceptionData] = useState<{
    dna: AnalysisResult;
    physics: PhysicsResult;
    critic: CriticResult;
    cognition?: CognitionResult;
    atmosphere?: AtmosphereResult;
    aura?: AuraResult;
    integrity?: IntegrityResult;
    sensory?: SensoryResult;
    longevity?: LongevityResult;
    couture?: CoutureResult;
    materialEmotion?: MaterialEmotionResult;
    masterCritique?: MasterCritiqueResult;
    atelier?: AtelierResult;
    bodyMapping?: BodyMappingResult;
    cinematic?: CinematicResult;
    bestseller?: BestsellerResult;
  } | null>(null);
  const [isPerceiving, setIsPerceiving] = useState(false);

  // DNA Vault & Memory State
  const [dnaVault, setDnaVault] = useState<DNAVaultResult | null>(null);
  const [brandTrajectory, setBrandTrajectory] = useState<TrajectoryResult | null>(null);
  const [futureSimulation, setFutureSimulation] = useState<FutureSimulationResult | null>(null);
  const [climate, setClimate] = useState<ClimateResult | null>(null);
  const [isLoadingMemory, setIsLoadingMemory] = useState(false);
  const [pipelineStatus, setPipelineStatus] = useState<PipelineStatus | null>(null);
  
  // Market Intelligence State (AI-01)
  const [marketCore, setMarketCore] = useState<MarketCoreResult | null>(null);
  const [trendHeatmap, setTrendHeatmap] = useState<TrendHeatmapResult | null>(null);
  const [saturation, setSaturation] = useState<SaturationResult | null>(null);
  const [styleRankings, setStyleRankings] = useState<StyleRankingResult | null>(null);
  const [professionalInsight, setProfessionalInsight] = useState<ProfessionalInsightResult | null>(null);
  
  // Signal-X State
  const [stylePulse, setStylePulse] = useState<StylePulseNode[]>([]);
  const [earlySignals, setEarlySignals] = useState<EarlySignalNode[]>([]);
  const [signalXStrategic, setSignalXStrategic] = useState<SignalXStrategicResult | null>(null);

  // Search State
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResult, setSearchResult] = useState<ConsciousnessResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  const [isDesignModeOpen, setIsDesignModeOpen] = useState(false);
  const [designFocusSignal, setDesignFocusSignal] = useState<IntelligenceSignal | null>(null);
  const [isRecordingDesignIntent, setIsRecordingDesignIntent] = useState(false);

  // Manual Scan State
  const [manualImage, setManualImage] = useState<string | null>(null);

  // MODAUI CORE AI (Intelligence Authority) State
  const [isAICoreOpen, setIsAICoreOpen] = useState(false);
  const [aiCoreStatus, setAICoreStatus] = useState<"IDLE" | "ANALYZING" | "TREND_SHIFT" | "MARKET_SIGNAL" | "LUXURY_EVOLUTION" | "SIGNAL_COMPRESSION" | "RETAIL_SIGNALS" | "CASTING_SYNC" | "STYLING_DNA" | "SHAPE_DETECTION" | "PRICE_LOGIC" | "CULTURAL_SHIFT" | "LD_CALCULATION" | "NARRATIVE_FLOW" | "TASTE_EVOLUTION" | "CLUSTER_SYNC" | "FRAME_EXTRACTION" | "LIGHT_VECTOR" | "SILHOUETTE_HEAT" | "AESTHETIC_SHIFT" | "MICRO_DETAIL" | "CALM_BALANCE">("IDLE");
  const [intelligenceReport, setIntelligenceReport] = useState<IntelligenceReport | null>(null);
  const [isAnalyzingFile, setIsAnalyzingFile] = useState(false);

  // Cycle status for "Alive" feel
  useEffect(() => {
    const statuses: Array<typeof aiCoreStatus> = ["IDLE", "ANALYZING", "TREND_SHIFT", "MARKET_SIGNAL", "LUXURY_EVOLUTION", "SIGNAL_COMPRESSION", "RETAIL_SIGNALS", "STYLING_DNA", "SHAPE_DETECTION", "PRICE_LOGIC", "CULTURAL_SHIFT", "LD_CALCULATION", "NARRATIVE_FLOW", "TASTE_EVOLUTION", "CLUSTER_SYNC", "FRAME_EXTRACTION", "LIGHT_VECTOR", "SILHOUETTE_HEAT", "AESTHETIC_SHIFT", "MICRO_DETAIL", "CALM_BALANCE"];
    const interval = setInterval(() => {
      if (!isAICoreOpen && !isAnalyzingFile) {
        setAICoreStatus(statuses[Math.floor(Math.random() * statuses.length)]);
      }
    }, 12000);
    return () => clearInterval(interval);
  }, [isAICoreOpen, isAnalyzingFile]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsAnalyzingFile(true);
    setAICoreStatus("ANALYZING");
    setIntelligenceReport(null);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = (reader.result as string).split(",")[1];
      const isImage = file.type.startsWith("image/");
      
      try {
        if (isImage) {
           // Reuse perform perception but output into AICore report format
           const [dna, bestseller] = await Promise.all([
             fetch("/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json()),
             fetch("/api/bestseller-prediction", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json())
           ]);

           setIntelligenceReport({
             title: `Visual Analysis: ${file.name}`,
             strategicTrends: [dna.silhouette, dna.fabric, dna.color],
             silhouetteShifts: dna.dna,
             colorPalette: [dna.color],
             marketImplications: bestseller.verdict,
             confidenceScore: bestseller.predictionScore
           });
        } else {
           // Simulate doc intelligence (since we can't fully parse PDF on client without libs, we treat as text or use name)
           const res = await fetch("/api/document-intelligence", {
             method: "POST",
             headers: { "Content-Type": "application/json" },
             body: JSON.stringify({ content: `File Name: ${file.name}, Size: ${file.size}`, type: file.type })
           });
           const data = await res.json();
           setIntelligenceReport(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsAnalyzingFile(false);
        setAICoreStatus("IDLE");
      }
    };
    if (file.type.startsWith("text/") || file.type === "application/pdf") {
       // Mocking text content for demo if it's text, otherwise just filename
       reader.readAsDataURL(file); 
    } else {
       reader.readAsDataURL(file);
    }
  };

  const fetchSignals = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/intelligence-feed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: "future luxury aesthetic integrity", region: "Paris" }),
      });
      const data = await res.json();
      
      const rawSignals = data.data || [];
      // Boost signal density for high-impact visual test
      const duplicatedSignals = [...rawSignals, ...rawSignals]; 
      
      // Transform signals with professional intelligence and cinematic flow logic
      const signalsWithIntelligence = duplicatedSignals.map((s: any, i: number) => {
        const isHero = i === 0 || (i > 0 && i % 12 === 0);
        const isPause = !isHero && i > 0 && (i + 2) % 8 === 0;
        
        return {
          ...s,
          imageUrl: MOCK_IMAGES[i % MOCK_IMAGES.length],
          marketSignal: s.marketSignal || ["SOFT AUTHORITY ↑", "STRUCTURED SILENCE ↑", "BRUTALIST EASE ↓", "ARCHITECTURAL VOLUME ↑"][i % 4],
          confidence: s.confidence || (85 + Math.floor(Math.random() * 15)),
          trendScore: 70 + Math.floor(Math.random() * 30),
          commercialVelocity: ["ACCELERATING", "STABLE", "PEAKING", "EARLY RISE"][i % 4],
          luxuryStability: 85 + Math.floor(Math.random() * 15),
          saturationRisk: Math.floor(Math.random() * 30),
          visualGravity: 0.7 + (Math.random() * 0.3),
          retailMomentum: ["EXPANDING", "ELITE FOCUS", "MASS ADOPTION", "NICHE"][i % 4],
          softAuthorityIndex: 75 + Math.floor(Math.random() * 25),
          visualTemperature: ["COLD", "WARM", "NEUTRAL"][i % 3] as any,
          luxuryDensity: 0.8 + (Math.random() * 0.2),
          shapeLanguage: ["ARCHITECTURAL", "FLUID", "GEOMETRIC", "RECONSTRUCTED"][i % 4],
          rarityScore: 80 + Math.floor(Math.random() * 20),
          trendEnergy: 60 + Math.floor(Math.random() * 40),
          accessoryMomentum: 40 + Math.floor(Math.random() * 60),
          crossBrandVector: ["DIOR_SS24", "PRADA_EXTRACT", "LOEWE_CORE", "BALENCIAGA_STRUCT"][i % 4],
          trendLifecycle: ["EMERGING", "ACCELERATING", "PEAKING", "FATIGUING"][i % 4] as any,
          garmentCategory: ["OUTERWEAR", "TAILORING", "KNITWEAR", "COUTURE_STRUCT"][i % 4],
          contrastScore: Math.floor(Math.random() * 100),
          silhouetteHeat: 70 + Math.floor(Math.random() * 30),
          commercialScore: 80 + Math.floor(Math.random() * 20),
          narrativeFlow: ["CINEMATIC", "MINIMAL", "AGGRESSIVE", "POETIC"][i % 4],
          futureProbability: 90 + Math.random() * 10,
          socialTension: ["HIGH", "LOW", "MODERATE"][i % 3],
          visualDepthIndex: 4 + Math.floor(Math.random() * 6),
          commercialPotential: 85 + Math.floor(Math.random() * 15),
          luxuryRiskIndex: Math.floor(Math.random() * 20),
          aestheticShiftIndex: 70 + Math.floor(Math.random() * 30),
          constructionIntelligence: ["COMPLEX", "DECONSTRUCTED", "MINIMAL_TECH", "TAILORED"][i % 4],
          visualCalmBalance: 0.8 + (Math.random() * 0.2),
          microStructureScore: 90 + Math.floor(Math.random() * 10),
          designIntentClicks: 0,
          isHero,
          isPause
        };
      });
      setSignals(signalsWithIntelligence);

      // Fetch Status, Climate, and Market Brain
      const [statusRes, climateRes, marketRes, heatmapRes, saturationRes, rankingRes, proInsightRes, pulseRes, earlyRes, xRes] = await Promise.all([
        fetch("/api/pipeline-status"),
        fetch("/api/aesthetic-climate", { method: "POST" }),
        fetch("/api/market-intelligence-core", { method: "POST" }),
        fetch("/api/trend-heatmap", { method: "POST" }),
        fetch("/api/saturation-index", { method: "POST" }),
        fetch("/api/style-ranking", { method: "POST" }),
        fetch("/api/professional-market-insight", { method: "POST" }),
        fetch("/api/global-style-pulse", { method: "POST" }),
        fetch("/api/early-signals", { method: "POST" }),
        fetch("/api/signal-x-strategic", { method: "POST" })
      ]);
      const statusData = await statusRes.json();
      const climateData = await climateRes.json();
      const marketData = await marketRes.json();
      const heatmapData = await heatmapRes.json();
      const saturationData = await saturationRes.json();
      const rankingData = await rankingRes.json();
      const proInsightData = await proInsightRes.json();
      const pulseData = await pulseRes.json();
      const earlyData = await earlyRes.json();
      const xData = await xRes.json();
      
      setPipelineStatus(statusData);
      setClimate(climateData);
      setMarketCore(marketData);
      setTrendHeatmap(heatmapData);
      setSaturation(saturationData);
      setStyleRankings(rankingData);
      setProfessionalInsight(proInsightData);
      setStylePulse(pulseData);
      setEarlySignals(earlyData);
      setSignalXStrategic(xData);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSignals();
  }, []);

  const handlePerception = async (signal: IntelligenceSignal) => {
    setSelectedSignal(signal);
    setIsPerceiving(true);
    setPerceptionData(null);
    setDnaVault(null);

    // Mocking an image for the API if none exists
    const imageUrl = signal.imageUrl || MOCK_IMAGES[0];
    
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = (reader.result as string).split(",")[1];
        
        const [dna, physics, critic, vault, cognition, atmosphere, aura, integrity, sensory, longevity, couture, materialEmotion, masterCritique, atelier, bodyMapping, cinematic, bestseller] = await Promise.all([
          fetch("/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json()),
          fetch("/api/aesthetic-physics", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json()),
          fetch("/api/fashion-critic", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json()),
          fetch("/api/dna-vault", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ topic: signal.title }) }).then(r => r.json()),
          fetch("/api/aesthetic-cognition", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json()),
          fetch("/api/atmosphere-universe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ topic: signal.title }) }).then(r => r.json()),
          fetch("/api/aura-analysis", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json()),
          fetch("/api/aesthetic-integrity", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json()),
          fetch("/api/sensory-simulation", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json()),
          fetch("/api/longevity-prediction", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json()),
          fetch("/api/couture-intelligence", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json()),
          fetch("/api/material-emotion-map", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json()),
          fetch("/api/master-critique", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json()),
          fetch("/api/atelier-structural", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json()),
          fetch("/api/body-mapping", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json()),
          fetch("/api/cinematic-analysis", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json()),
          fetch("/api/bestseller-prediction", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: base64 }) }).then(r => r.json())
        ]);

        setPerceptionData({ dna, physics, critic, cognition, atmosphere, aura, integrity, sensory, longevity, couture, materialEmotion, masterCritique, atelier, bodyMapping, cinematic, bestseller });
        setDnaVault(vault);
        setIsPerceiving(false);
      };
      reader.readAsDataURL(blob);

    } catch (err) {
      console.error(err);
      setIsPerceiving(false);
    }
  };

  const fetchBrandMemory = async (brand: string) => {
    setIsLoadingMemory(true);
    setBrandTrajectory(null);
    setFutureSimulation(null);
    try {
      const [trajRes, personaRes, philosophyRes, futureRes] = await Promise.all([
        fetch("/api/brand-trajectory", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ brand }),
        }).then(r => r.json()),
        fetch("/api/designer-personality", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ brand }),
        }).then(r => r.json()),
        fetch("/api/philosophy-engine", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ brand }),
        }).then(r => r.json()),
        fetch("/api/future-luxury-simulation", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ year: "2035" }),
        }).then(r => r.json()),
      ]);
      setBrandTrajectory({ ...trajRes, designerPersona: personaRes, philosophy: philosophyRes });
      setFutureSimulation(futureRes);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingMemory(false);
    }
  };

  const runSearch = async () => {
    if (!searchQuery) return;
    setIsSearching(true);
    setSearchResult(null);
    try {
      const res = await fetch("/api/consciousness-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery }),
      });
      const data = await res.json();
      setSearchResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleDesignOpen = (signal: IntelligenceSignal) => {
    setDesignFocusSignal(signal);
    setIsDesignModeOpen(true);
    
    // Task FD-008: AI automatically records which look the user clicked design button on
    // In a real app we'd call an API here.
    setSignals(prev => prev.map(s => s === signal ? { ...s, designIntentClicks: s.designIntentClicks + 1 } : s));
  };

  return (
    <div className="min-h-screen bg-luxury-white text-luxury-black font-sans selection:bg-luxury-black selection:text-luxury-white overflow-x-hidden">
      
      {/* NAVIGATION — SUPREME MINIMALISM */}
      <nav className="fixed top-0 left-0 w-full h-[100px] flex items-center justify-between px-10 md:px-24 z-[100] bg-white/95 backdrop-blur-2xl border-b border-black/5">
        <div className="flex-1 hidden lg:flex items-center gap-16 text-[10px] uppercase tracking-[0.6em] font-medium">
          <button 
            onClick={() => setActiveTab("runway")} 
            className={`relative pb-1 transition-all duration-700 ${activeTab === "runway" ? "text-black" : "text-black/30 hover:text-black/60"}`}
          >
            Collections
            {activeTab === "runway" && <motion.div layoutId="nav-line-top" className="absolute -bottom-1 left-0 w-full h-[1.5px] bg-black" />}
          </button>
          <button 
            onClick={() => setActiveTab("memory")} 
            className={`relative pb-1 transition-all duration-700 ${activeTab === "memory" ? "text-black" : "text-black/30 hover:text-black/60"}`}
          >
            Archives
            {activeTab === "memory" && <motion.div layoutId="nav-line-top" className="absolute -bottom-1 left-0 w-full h-[1.5px] bg-black" />}
          </button>
        </div>
        
        <div className="flex-1 flex justify-center">
          <div className="group cursor-pointer text-center py-2" onClick={() => window.location.reload()}>
            <h1 className="text-3xl font-serif tracking-[1em] uppercase text-black translate-x-[0.5em] font-light leading-none">MODAUI</h1>
            <span className="text-[7px] uppercase tracking-[1.2rem] opacity-0 group-hover:opacity-100 transition-all duration-1000 translate-x-[0.6em] block mt-2 text-black/40">Intelligence</span>
          </div>
        </div>
        
        <div className="flex-1 flex items-center justify-end gap-10">
           <div className="hidden md:flex items-center gap-8 mr-8">
              <span className="text-[9px] uppercase tracking-[0.4em] font-mono opacity-20 hidden xl:block">ID: AI-01_AUTHORITY</span>
              <div className="w-2 h-2 rounded-full bg-black/10 animate-pulse" />
           </div>
           <button onClick={() => setIsSearchOpen(true)} className="p-3 hover:bg-black/5 rounded-full transition-colors">
             <Search size={16} strokeWidth={1.5} className="text-black/60" />
           </button>
           <button onClick={() => setIsAICoreOpen(true)} className="p-3 hover:bg-black/5 rounded-full transition-colors relative">
             <Layers size={16} strokeWidth={1.5} className="text-black/60" />
             {isAnalyzingFile && <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-black rounded-full" />}
           </button>
        </div>
      </nav>

      {/* MAIN CONTENT AREA */}
      <main className="pt-48 pb-20 editorial-container">
        <AnimatePresence mode="wait">
          
          {/* CIVILIZATION MEMORY — BRAND TRAJECTORY */}
          {activeTab === "memory" && (
            <motion.section 
              key="memory"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="magazine-whitespace"
            >
              <div className="max-w-3xl mx-auto text-center mb-32 space-y-12">
                <h2 className="text-9xl font-serif font-light mb-12 opacity-5 uppercase tracking-[0.5em] relative">
                  ARCHIVES
                  <span className="absolute -top-16 left-1/2 -translate-x-1/2 text-[12px] tracking-[2em] font-bold text-luxury-black opacity-100">MODAUI</span>
                </h2>
                <div className="flex justify-center flex-wrap gap-10">
                  {["Chanel", "Dior", "Prada", "Balenciaga", "Loewe", "Saint Laurent"].map(brand => (
                    <button 
                      key={brand}
                      onClick={() => fetchBrandMemory(brand)}
                      className={`text-[12px] uppercase tracking-[0.6em] transition-all pb-2 border-b-2 hover:border-black ${brandTrajectory?.brand === brand ? "text-black border-black font-bold" : "text-black/20 border-transparent hover:text-black/60"}`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {isLoadingMemory && (
                <div className="flex flex-col items-center py-40">
                  <Loader2 size={48} className="animate-spin mb-8 opacity-10" />
                  <p className="text-[10px] uppercase tracking-[0.6em] animate-pulse">Accessing AI-01 Global Market Brain...</p>
                </div>
              )}

              {brandTrajectory && (
                <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="space-y-48">
                  
                  {/* AI-01 Global Market Intelligence Layer */}
                  {(marketCore || trendHeatmap || saturation || styleRankings) && (
                    <div className="space-y-32 mb-64">
                       <header className="flex justify-between items-end border-b border-luxury-black/10 pb-8">
                          <div className="space-y-1">
                             <h6 className="text-[12px] font-bold tracking-[0.8em] uppercase italic bg-black text-white px-8 py-3">MODAUI // STRATEGIC DOSSIER</h6>
                             <span className="text-[8px] uppercase tracking-[0.4em] opacity-40">Clinical Analysis Branch: GLOBAL_LUXURY_X</span>
                          </div>
                          <div className="text-right">
                             <span className="text-xs font-mono opacity-30">SIG_STRENGTH_{marketCore?.luxurySignalStrength || 0}%</span>
                             <p className="text-[7px] uppercase opacity-20">Market Intelligence Dashboard Hidden</p>
                          </div>
                       </header>
                       
                       <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-32">
                          <div className="space-y-32">
                            {marketCore && (
                              <div className="relative overflow-hidden bg-white text-black border border-black/10 p-20 space-y-10">
                                 <motion.div 
                                    animate={{ 
                                      opacity: [0.1, 0.3, 0.1],
                                      scale: [1, 1.05, 1]
                                    }}
                                    transition={{ duration: 8, repeat: Infinity }}
                                    className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"
                                 />
                                 <div className="relative z-10 space-y-2">
                                    <span className="text-[8px] uppercase tracking-[0.8em] opacity-30 font-bold border-l-4 border-black pl-4">Market Sentiment Index</span>
                                    <p className="text-7xl font-serif italic leading-tight tracking-tighter">{marketCore.marketSentiment}</p>
                                 </div>
                                 <div className="pt-12 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-12">
                                    <div className="space-y-4">
                                       <span className="text-[8px] uppercase tracking-widest opacity-40">Global Buyer Persona</span>
                                       <p className="text-sm font-light tracking-[0.1em] italic leading-relaxed text-white/80">
                                          {marketCore.buyerPersona}
                                       </p>
                                    </div>
                                    <div className="space-y-6">
                                       <span className="text-[8px] uppercase tracking-widest opacity-40">Key Demand Intelligence</span>
                                       <p className="text-xs font-mono opacity-60 leading-relaxed uppercase tracking-widest">
                                          {marketCore.demandIntelligence}
                                       </p>
                                    </div>
                                 </div>
                              </div>
                            )}

                            {styleRankings && (
                              <div className="border border-luxury-black/10 p-16 space-y-16">
                                 <h6 className="text-[10px] font-bold tracking-[0.6em] uppercase opacity-40 border-b border-luxury-black/5 pb-4">Style Authority ranking — MODAUI VECTORS</h6>
                                 <div className="grid grid-cols-1 gap-8">
                                    {styleRankings.rankings.map((rank, i) => (
                                      <div key={i} className="flex justify-between items-end border-b border-luxury-black/5 pb-6">
                                         <div className="space-y-1">
                                            <span className="text-[8px] font-mono opacity-20">0{rank.rank}</span>
                                            <h4 className="text-3xl font-serif italic">{rank.style}</h4>
                                         </div>
                                         <div className="text-right space-y-1">
                                            <span className={`text-[10px] font-bold uppercase tracking-widest ${
                                               rank.trajectory === "爆发" ? "text-red-900" :
                                               rank.trajectory === "上升" ? "text-green-900" : "text-luxury-black/40"
                                            }`}>
                                               {rank.trajectory}
                                            </span>
                                            <p className="text-[8px] uppercase opacity-30 mt-1">POTENTIAL: {rank.potential}</p>
                                         </div>
                                      </div>
                                    ))}
                                 </div>
                                 <div className="pt-8 grid grid-cols-2 gap-12">
                                    <div className="space-y-2">
                                       <span className="text-[8px] uppercase tracking-widest opacity-40">Market Emotion</span>
                                       <p className="text-sm font-serif italic">{styleRankings.marketEmotion}</p>
                                    </div>
                                    <div className="space-y-2">
                                       <span className="text-[8px] uppercase tracking-widest opacity-40">Commercial Verdict</span>
                                       <p className="text-xs uppercase tracking-widest opacity-60">{styleRankings.commercialVerdict}</p>
                                    </div>
                                 </div>
                              </div>
                            )}
                          </div>
                          
                          <div className="space-y-32">
                            {trendHeatmap && (
                              <div className="border border-luxury-black/10 p-16 space-y-12 bg-luxury-black/[0.01]">
                                 <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.4em] opacity-40">
                                    <span>Global Trend Heatmap</span>
                                    <span>FATIGUE: {trendHeatmap.fatigueRisk}%</span>
                                 </div>
                                 <div className="space-y-10">
                                    {trendHeatmap.styles.map((style, i) => (
                                      <div key={i} className="flex items-center gap-6">
                                         <div className="flex-1 space-y-2">
                                            <div className="flex justify-between text-[11px] uppercase tracking-[0.2em] font-medium">
                                               <span>{style.name}</span>
                                               <span className={style.movement === "UP" ? "text-green-900/60" : "text-red-900/60"}>{style.movement}</span>
                                            </div>
                                            <div className="h-[2px] bg-luxury-black/5 w-full">
                                               <motion.div 
                                                  initial={{ width: 0 }}
                                                  animate={{ width: `${style.heat}%` }}
                                                  className="h-full bg-luxury-black" 
                                               />
                                            </div>
                                         </div>
                                      </div>
                                    ))}
                                 </div>
                                 <div className="pt-8 border-t border-luxury-black/5">
                                    <p className="text-[9px] uppercase tracking-[0.3em] opacity-40 text-center leading-relaxed">
                                       CORE NODES: {trendHeatmap.globalReach}
                                    </p>
                                 </div>
                              </div>
                            )}

                            {marketCore && (
                              <div className="p-16 border-2 border-luxury-black space-y-8">
                                 <h6 className="text-[9px] font-bold tracking-[0.8em] uppercase opacity-40">AI-01: Strategic Growth Signals</h6>
                                 <div className="space-y-6 pt-4">
                                    {marketCore.topTrends.map((trend, i) => (
                                       <div key={i} className="flex justify-between items-center group">
                                          <span className="text-[10px] uppercase tracking-widest font-bold group-hover:italic transition-all">{trend.label}</span>
                                          <div className="flex items-center gap-4">
                                             <span className="text-[9px] font-mono opacity-30">{trend.growth}%</span>
                                             <span className="text-[8px] bg-luxury-black text-white px-2 py-0.5 tracking-widest">{trend.status}</span>
                                          </div>
                                       </div>
                                    ))}
                                 </div>
                              </div>
                            )}
                          </div>
                       </div>

                       {saturation && (
                         <div className="p-20 border-y-4 border-luxury-black text-center space-y-10 bg-luxury-black text-white">
                            <h6 className="text-[10px] tracking-[1em] uppercase opacity-40">Aesthetic Saturation Detection Node</h6>
                            <p className="text-5xl font-serif italic leading-tight text-white/90">"{saturation.saturationWarning}"</p>
                            <div className="pt-8 flex justify-around items-center">
                               <div className="text-center space-y-1">
                                  <span className="text-[9px] uppercase tracking-widest opacity-40">Next Vector</span>
                                  <p className="text-xl font-serif italic">{saturation.nextVector}</p>
                               </div>
                               <div className="h-12 w-px bg-white/10" />
                               <div className="text-center space-y-1">
                                  <span className="text-[9px] uppercase tracking-widest opacity-40">Aesthetic Fatigue</span>
                                  <p className="text-xl font-serif italic">{saturation.aestheticFatigue}%</p>
                               </div>
                               <div className="h-12 w-px bg-white/10" />
                               <div className="text-center space-y-1">
                                  <span className="text-[9px] uppercase tracking-widest opacity-40">Intelligence Purity</span>
                                  <p className="text-xl font-serif italic">{saturation.purityScore}%</p>
                               </div>
                            </div>
                         </div>
                       )}
                    </div>
                  )}

                  {professionalInsight && (
                    <ProfessionalIntelligencePanel data={professionalInsight} />
                  )}

                  {stylePulse.length > 0 && (
                    <SignalXIntelligencePanel 
                      pulse={stylePulse} 
                      early={earlySignals} 
                      strategic={signalXStrategic}
                    />
                  )}

                  {climate && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 bg-luxury-black/5 p-12 mb-32 border-y border-luxury-black/10">
                       <ClimateStat label="Global Anxiety" value={climate.globalAnxiety} />
                       <ClimateStat label="Min. Expansion" value={climate.minimalistExpansion} />
                       <ClimateStat label="Lux. Exhaustion" value={climate.luxuryExhaustion} />
                       <div className="flex flex-col justify-center items-end text-right">
                          <span className="text-[8px] uppercase tracking-widest opacity-40">Climate Vector</span>
                          <span className="text-xl font-serif italic text-luxury-black">{climate.climateVector}</span>
                       </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-x-32 gap-y-16">
                    <div className="space-y-12">
                      <h3 className="text-7xl font-serif italic leading-none">{brandTrajectory.brand}</h3>
                      <p className="text-xl font-light leading-relaxed text-luxury-black/60 italic border-l-2 border-luxury-black pl-12">
                        {brandTrajectory.evolutionSummary}
                      </p>
                      
                      {brandTrajectory.designerPersona && (
                        <div className="pt-20 space-y-16">
                          <div className="bg-luxury-black/5 p-12 space-y-8">
                            <h6 className="text-[9px] font-bold tracking-[0.4em] uppercase opacity-30 italic">Creative Persona</h6>
                            <div className="space-y-4">
                              <h4 className="text-3xl font-serif">{brandTrajectory.designerPersona.persona}</h4>
                              <p className="text-xs italic leading-relaxed text-luxury-black/70">
                                "{brandTrajectory.designerPersona.philosophy}"
                              </p>
                              <div className="pt-4 h-px bg-luxury-black/10" />
                              <p className="text-[10px] uppercase tracking-widest leading-loose opacity-60">
                                LOGIC: {brandTrajectory.designerPersona.creativeLogic}
                              </p>
                            </div>
                          </div>
                          
                          {brandTrajectory.philosophy && (
                            <div className="border-l-4 border-luxury-black/10 pl-12 space-y-8">
                               <h6 className="text-[9px] font-bold tracking-[0.4em] uppercase opacity-40">Brand Soul</h6>
                               <p className="text-4xl font-serif italic text-luxury-black/90">"{brandTrajectory.philosophy.brandSoul}"</p>
                               <div className="space-y-4">
                                  <p className="text-xs font-light opacity-60 leading-relaxed uppercase tracking-widest">{brandTrajectory.philosophy.manifesto}</p>
                               </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="space-y-20">
                      {brandTrajectory.trajectoryPoints.map((point, i) => (
                        <div key={i} className="group border-b border-luxury-black/5 pb-10 hover:bg-luxury-black/[0.02] transition-colors p-6">
                          <label className="text-[10px] font-mono uppercase opacity-30 mb-4 block tracking-[0.4em]">{point.period}</label>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <h4 className="text-4xl font-serif group-hover:italic transition-all">{point.focus}</h4>
                            <p className="text-[11px] uppercase tracking-widest text-luxury-black/40 leading-relaxed font-medium">
                              DNA SHIFT: {point.dnaShift}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {futureSimulation && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      className="p-32 bg-luxury-black text-luxury-white space-y-16"
                    >
                       <div className="flex justify-between items-center border-b border-luxury-white/10 pb-8">
                          <h5 className="text-[10px] uppercase tracking-[0.8em] opacity-40">Future Luxury Simulation — {futureSimulation.simulationYear}</h5>
                          <span className="text-[10px] font-mono opacity-40 uppercase tracking-widest">{futureSimulation.luxuryState}</span>
                       </div>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                          <p className="text-5xl font-serif italic leading-tight text-luxury-white/90">"{futureSimulation.pivotalShift}"</p>
                          <div className="space-y-8 text-right opacity-60">
                             <h6 className="text-[9px] uppercase tracking-widest">Scarcity Driver</h6>
                             <p className="text-xl font-serif italic">{futureSimulation.scarcityDriver}</p>
                          </div>
                       </div>
                    </motion.div>
                  )}

                  <div className="p-24 border border-luxury-black/10 text-center space-y-8">
                    <h5 className="text-[10px] uppercase tracking-[0.8em] opacity-40">Future Projection Vector</h5>
                    <p className="text-4xl font-serif italic leading-snug">"{brandTrajectory.futureProjection}"</p>
                  </div>
                </motion.div>
              )}
            </motion.section>
          )}

          {/* RUNWAY — CINEMATIC INTELLIGENCE FEED */}
          {activeTab === "runway" && (
            <motion.section 
              key="runway"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="magazine-grid"
            >
              {isLoading ? (
                Array(6).fill(0).map((_, i) => (
                  <div key={i} className={`editorial-card ${i % 3 === 0 ? "md:col-span-8" : "md:col-span-4"}`}>
                    <div className="editorial-image-wrapper animate-pulse bg-luxury-gray-soft" />
                  </div>
                ))
              ) : signals.map((signal, i) => (
                <React.Fragment key={i}>
                  {signal.isPause && <EditorialPauseZone />}
                  <EditorialPiece 
                    signal={signal} 
                    index={i} 
                    onClick={() => handlePerception(signal)} 
                    onDesignClick={() => handleDesignOpen(signal)}
                  />
                </React.Fragment>
              ))}
            </motion.section>
          )}

          {/* SEARCH — VISUAL UNIVERSE */}
          {activeTab === "search" && (
            <motion.section 
              key="search"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto magazine-whitespace"
            >
              <div className="relative mb-32">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && runSearch()}
                  placeholder="Ask for an atmosphere..." 
                  className="minimal-input text-center"
                />
                <button 
                  onClick={runSearch}
                  className="absolute right-0 bottom-6 text-luxury-black/20 hover:text-luxury-black transition-colors"
                >
                  {isSearching ? <Loader2 size={32} className="animate-spin" /> : <ArrowRight size={32} />}
                </button>
              </div>

              {searchResult && (
                <div className="space-y-32">
                  <div className="text-center max-w-2xl mx-auto space-y-12">
                    <p className="text-4xl font-serif italic leading-snug">"{searchResult.interpretation}"</p>
                    <p className="text-xs uppercase tracking-[0.4em] text-luxury-black/40 leading-loose">{searchResult.philosophy}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-luxury-black/5">
                    {searchResult.nodes.map((node, i) => (
                      <div key={i} className="bg-luxury-white p-20 space-y-8 flex flex-col justify-between aspect-square">
                        <span className="text-[10px] font-mono opacity-20">0{i+1}</span>
                        <div>
                          <h4 className="text-3xl font-serif italic mb-4">{node.concept}</h4>
                          <p className="text-[10px] uppercase tracking-[0.3em] opacity-40">{node.visualCue}</p>
                        </div>
                        <div className="h-px bg-luxury-black/10 relative">
                          <motion.div 
                            className="absolute inset-y-0 left-0 bg-luxury-black" 
                            initial={{ width: 0 }}
                            animate={{ width: `${node.vibeScore}%` }}
                            transition={{ delay: i * 0.1, duration: 2 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.section>
          )}

          {/* PERCEPTION SCAN — MANUAL MODE */}
          {activeTab === "scan" && (
            <motion.section 
              key="scan"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-7xl mx-auto magazine-whitespace"
            >
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-20 items-start">
                <div className="space-y-12">
                  <h2 className="text-6xl font-serif font-light mb-12">Ingest</h2>
                  <label className="editorial-image-wrapper border border-dashed border-luxury-black/10 flex flex-col items-center justify-center cursor-pointer hover:bg-luxury-gray-soft transition-colors aspect-[3/4]">
                    {!manualImage ? (
                      <>
                        <Plus size={48} strokeWidth={1} className="opacity-20 mb-8" />
                        <span className="text-[10px] uppercase tracking-[0.5em] opacity-40">Drop Visual Data</span>
                      </>
                    ) : (
                      <img src={manualImage} className="w-full h-full object-cover" />
                    )}
                    <input 
                      type="file" 
                      className="hidden" 
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setManualImage(reader.result as string);
                            handlePerception({ 
                              title: "Manual Scan", 
                              description: "", 
                              insight: "", 
                              sentiment: "UNKNOWN", 
                              urgency: 0, 
                              imageUrl: reader.result as string,
                              marketSignal: "ANALYZING...",
                              confidence: 0,
                              trendScore: 0,
                              commercialVelocity: "CALCULATING",
                              luxuryStability: 0,
                              saturationRisk: 0,
                              visualGravity: 0,
                              retailMomentum: "SCANNING",
                              softAuthorityIndex: 0,
                              visualTemperature: "NEUTRAL",
                              luxuryDensity: 0,
                              shapeLanguage: "DETECTING...",
                              rarityScore: 0,
                              trendEnergy: 0,
                              accessoryMomentum: 0,
                              crossBrandVector: "SEARCHING...",
                              trendLifecycle: "EMERGING",
                              garmentCategory: "ANALYZING",
                              contrastScore: 0,
                              silhouetteHeat: 0,
                              commercialScore: 0,
                              narrativeFlow: "SYNCING",
                              futureProbability: 0,
                              socialTension: "SCANNING",
                              visualDepthIndex: 0,
                              commercialPotential: 0,
                              luxuryRiskIndex: 0,
                              aestheticShiftIndex: 0,
                              constructionIntelligence: "CALCULATING...",
                              visualCalmBalance: 0,
                              microStructureScore: 0,
                              designIntentClicks: 0
                            });
                          };
                          reader.readAsDataURL(file);
                        }
                      }} 
                    />
                  </label>
                </div>
                <div className="pt-32">
                   {isPerceiving && (
                     <div className="space-y-12 animate-pulse">
                        <div className="h-4 w-1/4 bg-luxury-gray-soft" />
                        <div className="h-24 w-full bg-luxury-gray-soft" />
                        <div className="h-24 w-full bg-luxury-gray-soft" />
                     </div>
                   )}
                   {perceptionData && !isPerceiving && (
                     <PerceptionPanel data={perceptionData} signal={selectedSignal!} />
                   )}
                </div>
              </div>
            </motion.section>
          )}

        </AnimatePresence>
      </main>

      {/* OVERLAY MODAL — INVISIBLE INTELLIGENCE REVEALED */}
      <AnimatePresence>
        {selectedSignal && activeTab === "runway" && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-luxury-white overflow-y-auto px-6 md:px-20 py-24"
          >
            <button 
              onClick={() => setSelectedSignal(null)}
              className="fixed top-12 right-12 text-luxury-black z-[70] hover:scale-110 transition-transform"
            >
              <X size={32} strokeWidth={1} />
            </button>

            <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-20 lg:gap-32 h-full">
              <div className="space-y-12">
                <div className="editorial-image-wrapper aspect-[2/3]">
                  <img src={selectedSignal.imageUrl} alt={selectedSignal.title} className="w-full h-full object-cover grayscale brightness-95" />
                </div>
                <div className="space-y-4">
                  <h2 className="text-5xl font-serif italic mb-8">{selectedSignal.title}</h2>
                  <p className="text-sm font-light leading-loose text-luxury-black/60">{selectedSignal.description}</p>
                </div>
              </div>

              <div className="lg:pt-20 space-y-24 pb-20">
                {isPerceiving ? (
                  <div className="py-40 flex flex-col items-center justify-center space-y-8">
                    <Loader2 size={40} className="animate-spin opacity-20" />
                    <p className="text-[10px] uppercase tracking-[0.6em] opacity-40 italic">Synthesizing Aesthetic Physics</p>
                  </div>
                ) : perceptionData ? (
                  <PerceptionPanel data={perceptionData} signal={selectedSignal} vault={dnaVault} />
                ) : null}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="py-20 text-center border-t border-luxury-border">
        <p className="text-[10px] uppercase tracking-[1em] text-luxury-black opacity-60">MODAUI — Global Luxury Intelligence</p>
      </footer>

      {/* ModaUi CORE AI — LIVING BRAIN ENTRY */}
      <div className="fixed bottom-8 right-8 md:bottom-12 md:right-12 z-[80]">
        <button onClick={() => setIsAICoreOpen(true)} className="transition-transform hover:scale-110 active:scale-95 focus:outline-none">
           <AICoreIndicator status={aiCoreStatus} />
        </button>
      </div>

      <AICorePanel 
        isOpen={isAICoreOpen} 
        onClose={() => setIsAICoreOpen(false)} 
        onUpload={handleFileUpload}
        report={intelligenceReport}
        isAnalyzing={isAnalyzingFile}
        onClearReport={() => setIntelligenceReport(null)}
      />

      <FutureDesignPortal 
        isOpen={isDesignModeOpen} 
        onClose={() => setIsDesignModeOpen(false)} 
        signal={designFocusSignal} 
      />
    </div>
  );
}

// Sub-components
const NavItem: React.FC<{ icon: any, label: string, active: boolean, onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-6 text-[10px] uppercase tracking-[0.4em] font-medium transition-all duration-700 w-full group ${active ? 'text-luxury-black' : 'text-luxury-black/30 hover:text-luxury-black'}`}
  >
    <span className="relative">
      {label}
      {active && <motion.div layoutId="nav-line" className="absolute -bottom-4 left-0 w-full h-[1px] bg-luxury-black" />}
    </span>
  </button>
);

const EditorialPauseZone: React.FC = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    className="col-span-full py-40 flex flex-col items-center justify-center space-y-8 select-none pointer-events-none"
  >
    <div className="h-px w-32 bg-luxury-black/10" />
    <span className="text-[9px] uppercase tracking-[1em] text-luxury-black/20 font-medium">Visual Silence // Intelligence Dilation</span>
    <div className="h-px w-32 bg-luxury-black/10" />
  </motion.div>
);

const EditorialPiece: React.FC<{ signal: IntelligenceSignal, index: number, onClick: () => void, onDesignClick: (e: React.MouseEvent) => void }> = ({ signal, index, onClick, onDesignClick }) => {
  const isHero = signal.isHero;
  
  // Dynamic Editorial Grid Spanning
  const colSpan = isHero ? "md:col-span-12" : 
                  index % 7 === 0 ? "md:col-span-8" :
                  index % 5 === 0 ? "md:col-span-7" : 
                  index % 3 === 0 ? "md:col-span-5" : 
                  "md:col-span-4";
  
  const aspectClass = isHero ? "aspect-[21/9]" : 
                      index % 7 === 0 ? "aspect-[16/9]" : 
                      index % 3 === 0 ? "aspect-[1/1]" : 
                      "aspect-[3/4]";
  const paddingClass = isHero ? "py-32" : "py-0";

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 150 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 2.8, 
        delay: (index % 4) * 0.15, 
        ease: [0.16, 1, 0.3, 1] 
      }}
      className={`editorial-card group cursor-pointer ${colSpan} ${paddingClass} flex flex-col gap-10 relative`}
      onClick={onClick}
    >
      <div className={`editorial-image-wrapper ${aspectClass} overflow-hidden bg-[#F6F6F6] relative group/img`}>
        <motion.img 
          src={signal.imageUrl} 
          alt={signal.title} 
          loading="lazy"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          animate={{
            x: mousePos.x * 25,
            y: mousePos.y * 25,
            scale: 1.05
          }}
          transition={{ type: "spring", damping: 35, stiffness: 80 }}
          className="editorial-image w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:brightness-105 transition-all duration-[2.5s] ease-[cubic-bezier(0.16,1,0.3,1)]" 
        />
        
        {/* MODAUI Intelligence Layer (Surpassing Chanel) */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        
        {/* Bottom Overlay Info */}
        <div className="absolute bottom-10 left-10 right-10 opacity-0 group-hover:opacity-100 transition-all duration-1000 translate-y-6 group-hover:translate-y-0 z-20 flex justify-between items-end">
           <div className="flex flex-col gap-3">
              <div className="flex flex-col">
                 <span className="text-[8px] uppercase tracking-[0.6em] text-white/50 mb-1">Intelligence Signal</span>
                 <span className="text-[14px] uppercase tracking-[0.5em] font-serif italic text-white leading-none">{signal.title}</span>
              </div>
              <div className="flex items-center gap-4">
                 <span className="text-[8px] text-white/70 uppercase tracking-[0.4em]">{signal.garmentCategory}</span>
                 <div className="h-[1px] w-8 bg-white/20" />
                 <span className="text-[8px] text-white/60 uppercase tracking-[0.4em] font-mono">STATUS:{signal.marketSignal}</span>
              </div>
           </div>
           <div className="flex flex-col items-end gap-2">
              <div className="text-right">
                 <span className="text-[7px] text-white/40 uppercase tracking-[0.4em] block mb-1">Stability index</span>
                 <span className="text-[12px] text-white font-mono">{signal.luxuryStabilityScore || 95}%</span>
              </div>
              <div className="w-24 h-[2px] bg-white/10 overflow-hidden mt-1">
                 <motion.div 
                   initial={{ width: 0 }}
                   whileInView={{ width: `${signal.trendEnergy}%` }}
                   className="h-full bg-white/70"
                 />
              </div>
           </div>
        </div>
        
        {/* Top Indicators */}
        <div className="absolute top-10 left-10 right-10 opacity-0 group-hover:opacity-100 transition-all duration-1000 -translate-y-6 group-hover:translate-y-0 z-20 flex justify-between items-start">
           <div className="flex items-center gap-4 border border-white/20 px-4 py-2 backdrop-blur-md">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              <span className="text-[8px] uppercase tracking-[0.6em] text-white/90">Authority Sync SS27</span>
           </div>
           <div className="text-right">
              <span className="text-[10px] text-white font-serif italic opacity-80 uppercase tracking-widest">{signal.sentiment || 'NEUTRAL'} Flow</span>
           </div>
        </div>

        {/* Cinematic Under-Line Progress */}
        <div className="absolute bottom-0 left-0 h-[4px] w-full bg-black/5 overflow-hidden z-20">
           <motion.div 
             initial={{ scaleX: 0 }}
             whileInView={{ scaleX: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
             className="h-full w-full flex"
           >
              <div className="absolute inset-0 bg-white/40 origin-left" style={{ transform: `scaleX(${signal.luxuryDensity || 0.9})` }} />
           </motion.div>
        </div>
      </div>

      {/* Grid Content Information (Persistent) */}
      <div className={`space-y-6 px-4 max-w-2xl`}>
         <div className="flex justify-between items-end border-b border-black/5 pb-8">
            <div className="space-y-4">
               <span className="text-[8px] uppercase tracking-[0.8em] opacity-30 font-mono italic">Market Intelligence Stream // {String(index+1).padStart(2, '0')}</span>
               <h3 className={`${isHero ? 'text-8xl' : 'text-4xl'} font-serif italic text-black leading-[0.95] tracking-tight group-hover:text-black/60 transition-all duration-1000 uppercase`}>
                  {signal.title}
               </h3>
            </div>
            <div className="flex flex-col items-end gap-2 pb-1">
               <span className="text-[9px] font-mono opacity-10 group-hover:opacity-40 transition-opacity uppercase tracking-widest">Signal_Strength_{signal.luxuryDensity?.toFixed(2)}</span>
            </div>
         </div>
         <div className="flex gap-16 items-start">
            <p className="text-[10px] uppercase tracking-[0.5em] font-light opacity-50 italic leading-relaxed flex-1">
               {signal.shortDescription || signal.insight || "Evolutionary architecture detected in high-frequency luxury segments."}
            </p>
            <div className="flex flex-col items-end gap-3 opacity-0 group-hover:opacity-100 transition-all duration-1000 translate-x-4 group-hover:translate-y-0">
               <div className="flex items-center gap-3">
                  <span className="text-[10px] font-medium tracking-[0.2em]">{signal.commercialScore || 88}%</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-black/80" />
               </div>
               <span className="text-[7px] uppercase tracking-[0.4em] opacity-40">Tactical Momentum</span>
            </div>
         </div>
      </div>
    </motion.div>
  );
};

const AICoreIndicator: React.FC<{ status: string }> = ({ status }) => {
  return (
    <div className="relative w-24 h-24 group">
      {/* Living Neural Pulse (Task AC-001) */}
      <motion.div 
        animate={{ 
          scale: [1, 1.4, 1],
          opacity: [0.05, 0.3, 0.05]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-black/5 rounded-full blur-2xl"
      />
      
      <motion.div 
        animate={{ 
          scale: [1, 1.08, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 flex items-center justify-center p-4"
      >
        <div className="relative w-full h-full bg-white rounded-full shadow-[inset_0_2px_15px_rgba(0,0,0,0.05)] border border-black/10 flex items-center justify-center overflow-hidden">
          {/* Internal Neurostream flicker (Task AC-001) */}
          <motion.div 
             animate={{ 
               opacity: [0.1, 0.4, 0.1],
               rotate: [0, 360]
             }}
             transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
             className="absolute inset-0 bg-gradient-to-tr from-black/5 via-transparent to-black/10"
          />
          
          <Brain className="w-7 h-7 text-black opacity-90 relative z-10" />
          
          {/* Signal Pulse Density (Task CORE-003) */}
          <div className="absolute inset-0 p-1">
             <div className="w-full h-full rounded-full border border-luxury-black/[0.03]" />
          </div>

          <div className="absolute top-2 right-2 flex space-x-1.5 z-20">
             <motion.div 
                animate={{ 
                  opacity: [0.3, 1, 0.3],
                  scale: [1, 1.2, 1]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`w-1.5 h-1.5 rounded-full ${status === "IDLE" ? "bg-luxury-black/20" : "bg-luxury-black"}`}
             />
          </div>
        </div>
      </motion.div>

      {/* Analyst Core Status Layer */}
      <div className="absolute -top-16 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-700 whitespace-nowrap bg-luxury-black text-white text-[8px] tracking-[0.5em] uppercase px-10 py-3 pointer-events-none backdrop-blur-xl border border-white/10">
        <span className="font-bold">Intelligence Core //</span> {status.replace("_", " ")}
      </div>
    </div>
  );
};

const AICorePanel: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void; 
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  report: IntelligenceReport | null;
  isAnalyzing: boolean;
  onClearReport: () => void;
}> = ({ isOpen, onClose, onUpload, report, isAnalyzing, onClearReport }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Shadow Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-white/20 backdrop-blur-[2px] z-[90]"
          />
          
          {/* Spatial Card Panel */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, x: 20, y: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, x: 20, y: 20 }}
            className="fixed bottom-12 right-12 md:bottom-24 md:right-24 w-[calc(100vw-24px)] md:w-[480px] h-[calc(100vh-48px)] md:h-[720px] bg-white/80 backdrop-blur-3xl border border-white/50 shadow-[0_40px_100px_rgba(0,0,0,0.1)] z-[100] overflow-hidden flex flex-col rounded-3xl"
          >
            {/* Glossy Header */}
            <div className="p-8 border-b border-luxury-black/5 flex justify-between items-center bg-white/40">
               <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-luxury-black rounded-full animate-pulse" />
                  <h6 className="text-[10px] font-bold tracking-[0.6em] uppercase whitespace-nowrap text-luxury-black">MODAUI CORE AI</h6>
               </div>
               <button onClick={onClose} className="p-2 hover:bg-luxury-black/5 rounded-full transition-colors">
                  <X size={16} className="opacity-40" />
               </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-12">
               {/* Welcome / IDLE State */}
               {!report && !isAnalyzing && (
                 <div className="space-y-16 py-10">
                    <div className="space-y-4 text-center">
                       <span className="text-[8px] uppercase tracking-widest opacity-40">Intelligence Node Active</span>
                       <h3 className="text-5xl font-serif italic leading-tight text-luxury-black/90">Master Fashion Intelligence Dialogue.</h3>
                       <p className="text-base font-light italic leading-relaxed text-luxury-black/60 px-6">
                         The CORE AI is continuously monitoring global runway signals, market sentiment shifts, and structural evolution.
                       </p>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                       <div className="p-8 border border-luxury-black/5 bg-luxury-black/[0.02] space-y-4">
                          <Activity size={20} className="opacity-20" />
                          <h6 className="text-[9px] font-bold tracking-widest uppercase">Trend Monitoring</h6>
                          <p className="text-[10px] italic opacity-60 leading-relaxed">Real-time analysis of ascending luxury silhouettes.</p>
                       </div>
                       <div className="p-8 border border-luxury-black/5 bg-luxury-black/[0.02] space-y-4">
                          <Zap size={20} className="opacity-20" />
                          <h6 className="text-[9px] font-bold tracking-widest uppercase">Strategic Alpha</h6>
                          <p className="text-[10px] italic opacity-60 leading-relaxed">Identification of next-gen market vectors.</p>
                       </div>
                    </div>

                    <div className="p-8 bg-luxury-black text-white space-y-4">
                       <h6 className="text-[8px] uppercase tracking-[0.5em] font-bold opacity-40">Global Cultural Pulse</h6>
                       <div className="space-y-2">
                          <p className="text-xl font-serif italic text-white/90">"Emotional Minimalism Expanding"</p>
                          <div className="flex justify-between items-center text-[7px] uppercase tracking-widest opacity-40 font-mono">
                             <span>Social Tension: HIGH</span>
                             <span>Luxury Resilience: 94%</span>
                          </div>
                       </div>
                    </div>

                    <div className="pt-8 border-t border-luxury-black/5 space-y-8">
                       <h6 className="text-[8px] uppercase tracking-[0.4em] font-bold opacity-30">Ingest Knowledge Vectors</h6>
                       <label className="flex flex-col items-center justify-center border-2 border-dashed border-luxury-black/10 p-20 hover:border-luxury-black/40 transition-colors cursor-pointer group">
                          <UploadCloud size={32} className="opacity-10 group-hover:opacity-40 transition-all mb-4" />
                          <span className="text-[10px] uppercase tracking-widest font-medium opacity-40 text-center leading-relaxed">Upload Visuals, Reports, or Specs</span>
                          <input type="file" className="hidden" onChange={onUpload} accept="image/*,application/pdf,text/*" />
                       </label>
                    </div>
                 </div>
               )}

               {/* Analyzing State */}
               {isAnalyzing && (
                 <div className="flex flex-col items-center justify-center h-full py-40 space-y-12">
                    <div className="relative">
                       <Loader2 size={64} className="animate-spin opacity-5" />
                       <Brain size={32} className="absolute inset-0 m-auto opacity-40 animate-pulse" />
                    </div>
                    <div className="text-center space-y-4">
                       <h4 className="text-[10px] uppercase tracking-[0.8em] animate-pulse">Deconstructing Intelligence Vectors</h4>
                       <p className="text-xs font-serif italic text-luxury-black/40">Aligning with global luxury benchmarks...</p>
                    </div>
                 </div>
               )}

               {/* Intelligence Report Result */}
               {report && !isAnalyzing && (
                 <motion.div 
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   className="space-y-16"
                 >
                    <header className="space-y-2 border-b border-luxury-black/10 pb-8">
                       <span className="text-[8px] uppercase tracking-widest opacity-40 italic">Generated Intelligence Report</span>
                       <h2 className="text-4xl font-serif italic tracking-tight">{report.title}</h2>
                    </header>

                    <div className="space-y-10">
                       <div className="space-y-4">
                          <h6 className="text-[9px] font-bold tracking-[0.4em] uppercase opacity-40">Strategic Trends</h6>
                          <div className="flex flex-wrap gap-4">
                             {report.strategicTrends.map((trend, i) => (
                               <span key={i} className="bg-luxury-black text-white text-[9px] uppercase tracking-widest px-4 py-1">
                                  {trend}
                               </span>
                             ))}
                          </div>
                       </div>

                       <div className="space-y-4">
                          <h6 className="text-[9px] font-bold tracking-[0.4em] uppercase opacity-40">Silhouette Shift Analysis</h6>
                          <p className="text-xl font-serif italic text-luxury-black/80">{report.silhouetteShifts}</p>
                       </div>

                       <div className="grid grid-cols-2 gap-12">
                          <div className="space-y-4">
                             <h6 className="text-[9px] font-bold tracking-[0.4em] uppercase opacity-40">Market Implications</h6>
                             <p className="text-xs font-light tracking-[0.1em] text-luxury-black/70 leading-relaxed uppercase">{report.marketImplications}</p>
                          </div>
                          <div className="space-y-4">
                             <h6 className="text-[9px] font-bold tracking-[0.4em] uppercase opacity-40">Core Palette</h6>
                             <div className="flex gap-4">
                                {report.colorPalette.map((col, i) => (
                                  <div key={i} className="w-8 h-8 rounded-full border border-luxury-black/10" style={{ backgroundColor: col }} title={col} />
                                ))}
                             </div>
                          </div>
                       </div>
                       
                       <div className="pt-10 border-t border-luxury-black/5 flex justify-between items-center">
                          <div className="space-y-1">
                             <span className="text-[8px] uppercase tracking-widest opacity-40">Intelligence Confidence</span>
                             <div className="w-32 h-1 bg-luxury-black/5 rounded-full overflow-hidden">
                                <motion.div 
                                   initial={{ width: 0 }}
                                   animate={{ width: `${report.confidenceScore}%` }}
                                   className="h-full bg-luxury-black"
                                />
                             </div>
                          </div>
                          <span className="text-2xl font-serif italic text-luxury-black/40">{report.confidenceScore}%</span>
                       </div>
                    </div>

                    <div className="pt-12">
                       <button 
                          onClick={onClearReport}
                          className="w-full py-6 border border-luxury-black/20 text-[10px] uppercase tracking-[0.6em] hover:bg-luxury-black hover:text-white transition-all font-bold"
                       >
                          Analyze New Vector
                       </button>
                    </div>
                 </motion.div>
               )}
            </div>

            {/* Glass Footer */}
            <div className="p-6 bg-white/60 border-t border-white/40 flex items-center gap-6">
               <div className="flex-1 text-[8px] uppercase tracking-[0.4em] opacity-40 leading-relaxed">
                  WHCOSMOS_BRAIN_V1.4 // RUNNING_GLOBAL_NODE_34
               </div>
               <div className="flex gap-4">
                  <div className="w-1.5 h-1.5 bg-luxury-black rounded-full animate-pulse" />
                  <div className="w-1.5 h-1.5 bg-luxury-black/20 rounded-full" />
                  <div className="w-1.5 h-1.5 bg-luxury-black/20 rounded-full" />
               </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const PerceptionPanel: React.FC<{ data: { dna: AnalysisResult, physics: PhysicsResult, critic: CriticResult, cognition?: CognitionResult, atmosphere?: AtmosphereResult, aura?: AuraResult, integrity?: IntegrityResult, sensory?: SensoryResult, longevity?: LongevityResult, couture?: CoutureResult, materialEmotion?: MaterialEmotionResult, masterCritique?: MasterCritiqueResult, atelier?: AtelierResult, bodyMapping?: BodyMappingResult, cinematic?: CinematicResult, bestseller?: BestsellerResult }, signal: IntelligenceSignal, vault: DNAVaultResult | null }> = ({ data, signal, vault }) => (
  <motion.div 
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
    className="space-y-32"
  >
    {/* Elite Fashion Executive Summary (Task AI-01 / Task GT-003) */}
    <div className="bg-luxury-black text-white p-20 space-y-24 border-l-8 border-luxury-black/30 shadow-[0_50px_100px_rgba(0,0,0,0.2)]">
       <header className="flex justify-between items-center border-b border-white/10 pb-8">
          <div className="space-y-1">
             <h6 className="text-[10px] font-bold tracking-[0.8em] uppercase italic">Strategic Executive Summary</h6>
             <p className="text-[7px] uppercase tracking-[0.4em] opacity-40 font-mono">LVMH/Kering Internal Intelligence Standard // {signal.trendLifecycle}</p>
          </div>
          <div className="text-right">
             <span className="text-[9px] font-bold italic border border-white/20 px-3 py-1">LUXURY STABILITY: {signal.luxuryStability}%</span>
          </div>
       </header>

       <div className="space-y-16">
          <div className="space-y-6">
             <div className="flex items-center gap-6">
                <span className="text-[8px] font-bold tracking-[0.4em] opacity-40 whitespace-nowrap uppercase">Layer 01 // Shifts</span>
                <div className="h-px w-full bg-white/10" />
             </div>
             <p className="text-2xl font-serif italic text-white/90">"{signal.shapeLanguage} structures migrating toward softened authority."</p>
          </div>

          <div className="space-y-6 text-white/60">
             <div className="flex items-center gap-6">
                <span className="text-[8px] font-bold tracking-[0.4em] opacity-40 whitespace-nowrap uppercase">Layer 02 // Analytics</span>
                <div className="h-px w-full bg-white/10" />
             </div>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="space-y-1">
                   <span className="text-[7px] uppercase tracking-widest opacity-40">Contrast Score</span>
                   <p className="text-lg font-serif">{signal.contrastScore}%</p>
                </div>
                <div className="space-y-1">
                   <span className="text-[7px] uppercase tracking-widest opacity-40">Luxury Density</span>
                   <p className="text-lg font-serif">{(signal.luxuryDensity * 100).toFixed(1)}%</p>
                </div>
                <div className="space-y-1">
                   <span className="text-[7px] uppercase tracking-widest opacity-40">Silhouette Heat</span>
                   <p className="text-lg font-serif">{signal.silhouetteHeat}%</p>
                </div>
                <div className="space-y-1">
                   <span className="text-[7px] uppercase tracking-widest opacity-40">Visual Gravity</span>
                   <p className="text-lg font-serif">{(signal.visualGravity * 10).toFixed(1)}</p>
                </div>
             </div>
          </div>

          <div className="space-y-6">
             <div className="flex items-center gap-6">
                <span className="text-[8px] font-bold tracking-[0.4em] opacity-40 whitespace-nowrap uppercase">Layer 03 // Commercial</span>
                <div className="h-px w-full bg-white/10" />
             </div>
             <div className="grid grid-cols-2 gap-12">
                <div className="space-y-2">
                   <span className="text-[8px] uppercase tracking-widest opacity-30 italic">Retail Momentum</span>
                   <p className="text-lg font-serif italic text-white/80">{signal.retailMomentum}</p>
                </div>
                <div className="space-y-2 text-right">
                   <span className="text-[8px] uppercase tracking-widest opacity-30 italic">Saturation Risk</span>
                   <p className="text-lg font-serif italic text-white/80">{signal.saturationRisk}%</p>
                </div>
             </div>
          </div>
          <div className="space-y-6">
             <div className="flex items-center gap-6">
                <span className="text-[8px] font-bold tracking-[0.4em] opacity-40 whitespace-nowrap uppercase">Layer 04 // Aesthetic Shift</span>
                <div className="h-px w-full bg-white/10" />
             </div>
             <div className="flex justify-between items-end">
                <p className="text-xl font-serif italic text-white/80">Migration Index: {signal.aestheticShiftIndex}%</p>
                <div className="text-right">
                   <p className="text-[7px] uppercase tracking-widest opacity-40 mb-1">Visual Balance</p>
                   <p className="text-sm font-bold">{(signal.visualCalmBalance * 10).toFixed(1)} / 10</p>
                </div>
             </div>
          </div>
       </div>
    </div>

    {/* Detail Zoom Intelligence (Task DZ-001 / Task DZ-003 / Task SA-102) */}
    <div className="relative p-16 border border-luxury-black/10 bg-luxury-black/[0.02] overflow-hidden group/zoom">
       <div className="flex justify-between items-center mb-8">
          <div className="space-y-1">
             <h6 className="text-[9px] font-bold tracking-[0.8em] uppercase opacity-40">Luxury Detail Layer</h6>
             <p className="text-[7px] uppercase tracking-widest opacity-30 font-mono italic">Structure: {signal.constructionIntelligence}</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="w-1.5 h-1.5 bg-luxury-black rounded-full animate-pulse" />
             <span className="text-[7px] font-mono tracking-widest opacity-40 uppercase">HD Precision Scan // {signal.microStructureScore}%</span>
          </div>
       </div>
       <div className="aspect-[16/6] bg-luxury-black/5 flex items-center justify-center relative overflow-hidden">
          <img src={signal.imageUrl} className="w-full h-full object-cover grayscale opacity-20" />
          <motion.div 
            animate={{ 
              x: [-40, 40, -40],
              y: [-20, 20, -20]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
             <div className="w-32 h-32 border-2 border-luxury-black/40 relative shadow-[0_0_20px_rgba(0,0,0,0.1)]">
                <div className="absolute -top-4 -left-4 text-[6px] font-mono opacity-40">ZOOM_DETECTOR_A1</div>
                <div className="absolute inset-0 bg-white/40" />
             </div>
          </motion.div>
          <div className="absolute bottom-4 left-4 z-10 space-y-2">
             <p className="text-[10px] uppercase tracking-widest font-bold">Focus: Structural Finishes</p>
             <p className="text-[7px] uppercase tracking-widest opacity-50 italic">Ultra-Low Contrast Layering Detected</p>
          </div>
       </div>
    </div>

    {data.bestseller && (
       <div className="relative overflow-hidden bg-luxury-black/5 p-16 space-y-12 backdrop-blur-3xl border border-luxury-black/10">
          <motion.div 
            initial={{ left: '-100%' }}
            animate={{ left: '200%' }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 5 }}
            className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 pointer-events-none"
          />
          <div className="flex justify-between items-end relative z-10">
             <div className="space-y-4">
                <h6 className="text-[9px] font-bold tracking-[0.8em] uppercase opacity-40">AI-01: Global Intelligence Unit</h6>
                <div className="space-y-2">
                   <p className="text-4xl font-serif italic text-luxury-black/90 uppercase tracking-tighter leading-none">{data.bestseller.verdict}</p>
                   <p className="text-[8px] uppercase tracking-[0.4em] opacity-30 italic font-mono">Market Potential Optimization Active</p>
                </div>
             </div>
             <div className="text-right">
                <span className="text-6xl font-serif text-luxury-black leading-none">{data.bestseller.predictionScore}<span className="text-[14px] opacity-20 ml-1">%</span></span>
                <p className="text-[8px] uppercase tracking-widest opacity-40 mt-2 font-bold">Buyer Confidence Score</p>
             </div>
          </div>
          
          {/* Collection Coherence Analysis (Task CA-001) */}
          <div className="pt-8 border-t border-luxury-black/10 grid grid-cols-1 md:grid-cols-2 gap-12">
             <div className="space-y-4">
                <h6 className="text-[8px] uppercase tracking-[0.4em] font-bold opacity-30">Collection Coherence</h6>
                <div className="flex items-center gap-6">
                   <div className="flex-1 h-0.5 bg-luxury-black/10 relative">
                      <motion.div 
                         initial={{ width: 0 }}
                         animate={{ width: '92%' }}
                         transition={{ duration: 2 }}
                         className="absolute inset-y-0 left-0 bg-luxury-black"
                      />
                   </div>
                   <span className="text-[10px] font-mono font-bold tracking-widest">92.4%</span>
                </div>
             </div>
             <div className="space-y-4">
                <h6 className="text-[8px] uppercase tracking-[0.4em] font-bold opacity-30">Aesthetic Stability Index</h6>
                <div className="flex items-center gap-6">
                   <div className="flex-1 h-0.5 bg-luxury-black/10 relative">
                      <motion.div 
                         initial={{ width: 0 }}
                         animate={{ width: '88%' }}
                         transition={{ duration: 2, delay: 0.5 }}
                         className="absolute inset-y-0 left-0 bg-luxury-black"
                      />
                   </div>
                   <span className="text-[10px] font-mono font-bold tracking-widest">88.1%</span>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-4">
             {data.bestseller.keyDrivers.map((driver, i) => (
                <div key={i} className="flex flex-col gap-2 p-4 border border-luxury-black/5 bg-luxury-black/5">
                   <span className="text-[7px] uppercase tracking-widest opacity-30 font-bold italic">Driver_0{i+1}</span>
                   <span className="text-[9px] uppercase tracking-widest opacity-80 font-bold whitespace-nowrap">{driver}</span>
                </div>
             ))}
          </div>
       </div>
    )}

    {data.cinematic && (
       <div className="p-16 border border-luxury-black/5 bg-luxury-black text-luxury-white space-y-12">
          <h6 className="text-[9px] font-bold tracking-[0.8em] uppercase opacity-40">Phase Atelier-X: Cinematic Engine</h6>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
             <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-widest opacity-40">Film Language</span>
                <p className="text-3xl font-serif italic">{data.cinematic.filmLanguage}</p>
             </div>
             <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-widest opacity-40">Movement Logic</span>
                <p className="text-xl font-light opacity-80 italic">{data.cinematic.cameraMovement}</p>
             </div>
          </div>
          <div className="pt-8 border-t border-white/10">
             <p className="text-4xl font-serif italic text-luxury-white/90">"{data.cinematic.cinematicMood}"</p>
          </div>
       </div>
    )}

    {/* Luxury Consistence Engine (Task AI-070 / Task AI-071) */}
    <div className="p-16 bg-white border-2 border-luxury-black space-y-12">
       <div className="flex justify-between items-center">
          <h6 className="text-[10px] font-bold tracking-[0.6em] uppercase">Global Luxury Evaluation Model</h6>
          <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 bg-luxury-black rounded-full" />
             <span className="text-[8px] font-mono opacity-40 uppercase">AESTHETIC_SYNC_ACTIVE</span>
          </div>
       </div>
       <div className="grid grid-cols-3 gap-8">
          <div className="space-y-2">
             <span className="text-[7px] uppercase tracking-widest opacity-40">Aura Stability</span>
             <p className="text-xl font-serif">{signal.luxuryStability}%</p>
          </div>
          <div className="space-y-2">
             <span className="text-[7px] uppercase tracking-widest opacity-40">Visual Pureness</span>
             <p className="text-xl font-serif">{(signal.luxuryDensity * 100).toFixed(0)}%</p>
          </div>
          <div className="space-y-2">
             <span className="text-[7px] uppercase tracking-widest opacity-40">Luxury Rarity</span>
             <p className="text-xl font-serif">{signal.rarityScore}%</p>
          </div>
       </div>
       <div className="pt-6 border-t border-luxury-black/5">
          <p className="text-[9px] uppercase tracking-[0.4em] opacity-30 italic leading-relaxed text-center">
             Maintaining ModaUi Aesthetic Authority Integrity
          </p>
       </div>
    </div>

    {data.atelier && (
       <div className="space-y-16 py-16 border-y border-luxury-black/10">
          <div className="flex justify-between items-center">
             <h6 className="text-[9px] font-bold tracking-[0.8em] uppercase opacity-40 italic">Structural Atelier Intelligence</h6>
             <span className="text-[10px] font-mono opacity-30">TENSION_{data.atelier.compositionTension}%</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
             <div className="space-y-8">
                <h4 className="text-5xl font-serif italic leading-none">{data.atelier.structuralGravity}</h4>
                <p className="text-[10px] uppercase tracking-[0.4em] leading-relaxed opacity-60">{data.atelier.silhouetteArchitecture}</p>
             </div>
             <div className="p-12 bg-luxury-black/5 space-y-6">
                <span className="text-[8px] uppercase tracking-widest opacity-40">Atelier Perspective</span>
                <p className="text-xl font-light leading-relaxed italic text-luxury-black/80">{data.atelier.atelierNarrative}</p>
             </div>
          </div>
       </div>
    )}

    {data.bodyMapping && (
       <div className="bg-luxury-black text-luxury-white p-16 space-y-16">
           <header className="flex justify-between items-center border-b border-white/10 pb-8">
              <h6 className="text-[9px] font-bold tracking-[0.8em] uppercase opacity-40">Human Body Fashion Mapping</h6>
              <span className="text-5xl font-serif">{data.bodyMapping.auraExpansion}% <span className="text-xs opacity-40">AURA</span></span>
           </header>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
              <div className="space-y-4">
                 <span className="text-[8px] uppercase tracking-widest opacity-40 text-luxury-white/60">Power Dynamics</span>
                 <p className="text-4xl font-serif italic">{data.bodyMapping.powerDynamics}</p>
              </div>
              <div className="space-y-4">
                 <span className="text-[8px] uppercase tracking-widest opacity-40 text-luxury-white/60">Skeletal Shift</span>
                 <p className="text-lg font-light leading-relaxed italic text-luxury-white/70">{data.bodyMapping.bodyLanguageShift}</p>
              </div>
           </div>
           <div className="pt-8 border-t border-white/5">
              <p className="text-xs uppercase tracking-[0.4em] leading-loose opacity-60 text-center">{data.bodyMapping.mappingPhilosophy}</p>
           </div>
       </div>
    )}

    {data.masterCritique && (
      <div className="relative overflow-hidden bg-luxury-black text-luxury-white p-16 space-y-12">
        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.4, 1] }}
          transition={{ duration: 1.5, times: [0, 0.2, 0.4, 1] }}
          className="absolute inset-0 bg-white/10 mix-blend-overlay pointer-events-none" 
        />
        <header className="relative flex justify-between items-center border-b border-luxury-white/10 pb-4">
           <span className="text-[10px] uppercase tracking-[0.8em] font-bold opacity-40">Master Critique Engine</span>
           <div className="relative group">
              <span className="text-4xl font-serif relative z-10">{data.masterCritique.masterRating}</span>
              <motion.div 
                animate={{ opacity: [0, 0.5, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 bg-white blur-xl -z-10"
              />
           </div>
        </header>
        <h3 className="relative text-5xl font-serif italic leading-tight">"{data.masterCritique.masterVerdict}"</h3>
        <p className="text-lg font-light opacity-80 leading-relaxed font-serif italic border-l-2 border-luxury-white/20 pl-8">
          {data.masterCritique.innovationDepth}
        </p>
        <div className="pt-8 space-y-4">
           <h6 className="text-[9px] uppercase tracking-widest opacity-40">Academic Logic</h6>
           <p className="text-xs font-light opacity-60 leading-relaxed uppercase tracking-[0.2em]">{data.masterCritique.academicContext}</p>
        </div>
      </div>
    )}

    {data.integrity && (
       <div className="flex justify-between items-center border-b border-luxury-black pb-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.6em] whitespace-nowrap">Aesthetic Integrity: {data.integrity.verdict}</span>
          <span className="text-[10px] font-mono opacity-40">PURITY_{data.integrity.integrityScore}%</span>
       </div>
    )}

    {data.longevity && (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-luxury-black text-luxury-white p-12">
        <div className="space-y-4">
          <h6 className="text-[9px] font-bold tracking-[0.6em] uppercase opacity-40 italic">Longevity Engine</h6>
          <p className="text-4xl font-serif italic tracking-tighter">Timelessness: {data.longevity.timelessnessScore}%</p>
          <div className="flex flex-wrap gap-4 pt-4">
             {data.longevity.eraResonance.map(era => (
               <span key={era} className="text-[8px] uppercase tracking-widest border border-luxury-white/20 px-3 py-1 rounded-full">{era}</span>
             ))}
          </div>
        </div>
        <div className="flex flex-col justify-end items-end space-y-2 opacity-60">
           <span className="text-[8px] uppercase tracking-widest">Retention Verdict</span>
           <p className="text-2xl font-serif italic">{data.longevity.fiveYearRetention}</p>
        </div>
      </div>
    )}

    {data.couture && (
       <div className="space-y-16 border-y border-luxury-black/5 py-16">
          <h6 className="text-[9px] font-bold tracking-[0.8em] uppercase opacity-40 italic">Couture Intelligence Engine</h6>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
             <MetricBox label="Structural Precision" value={data.couture.structuralPrecision} />
             <MetricBox label="Couture Tension" value={data.couture.coutureTension} />
             <MetricBox label="Silent Index" value={data.couture.luxurySilentIndex} />
          </div>
          <p className="text-2xl font-serif italic text-luxury-black/70 leading-snug">
             {data.couture.handicraftNarrative}
          </p>
       </div>
    )}

    {data.materialEmotion && (
       <div className="space-y-16 py-8 border-b border-luxury-black/5">
          <h6 className="text-[9px] font-bold tracking-[0.8em] uppercase opacity-40">Material Emotion Mapping</h6>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
             <div className="space-y-8">
                {data.materialEmotion.emotionalMapping.map((map, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-luxury-black/10 pb-2">
                     <div className="space-y-1">
                        <span className="text-[8px] uppercase tracking-widest opacity-40">{map.material}</span>
                        <p className="text-xl font-serif italic">{map.emotion}</p>
                     </div>
                     <span className="text-2xl font-serif">{map.resonance}%</span>
                  </div>
                ))}
             </div>
             <div className="bg-luxury-black/5 p-12 space-y-6">
                <span className="text-[8px] uppercase tracking-widest opacity-40">Multi-Sensory Philosophy</span>
                <p className="text-base font-light leading-relaxed italic text-luxury-black/80">{data.materialEmotion.tactilePhilosophy}</p>
                <div className="pt-4 h-px bg-luxury-black/10" />
                <p className="text-[10px] uppercase tracking-[0.4em]">WEIGHT: {data.materialEmotion.psychologicalWeight}</p>
             </div>
          </div>
       </div>
    )}

    <div className="space-y-16">
      <header className="flex justify-between items-end border-b border-luxury-black/10 pb-8">
        <span className="text-[10px] font-mono uppercase tracking-[0.4em] opacity-30 italic">Cognitive Civilization Judgment</span>
        <span className="text-6xl font-serif leading-none">{data.critic.rating}</span>
      </header>
      
      <div className="space-y-12">
        <h6 className="text-[9px] font-bold tracking-[0.6em] uppercase opacity-40 italic">Universal Verdict</h6>
        <p className="text-5xl font-serif italic leading-[1.1] tracking-tight">"{data.critic.verdict}"</p>
      </div>

      <p className="text-xl font-light leading-[1.8] text-luxury-black/60 font-serif italic border-l-2 border-luxury-black pl-12">
        {data.critic.criticism}
      </p>
    </div>

    {data.sensory && (
       <div className="space-y-16 border-y border-luxury-black/5 py-16">
          <h6 className="text-[9px] font-bold tracking-[0.8em] uppercase opacity-40 italic">Sensory Intelligence Layer</h6>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <SensoryMetric label="Tactile Pulse" value={data.sensory.tactilePulse} />
            <SensoryMetric label="Resonance" value={data.sensory.resonance} />
            <SensoryMetric label="Material Soul" value={data.sensory.materialSoul} />
            <div className="p-6 bg-luxury-black/5 flex flex-col justify-center">
               <span className="text-[8px] uppercase tracking-[0.4em] opacity-40 mb-2">Psychological Weight</span>
               <div className="w-full bg-luxury-black/10 h-0.5 relative overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${data.sensory.psychologicalWeight}%` }}
                    className="absolute top-0 left-0 h-full bg-luxury-black"
                  />
               </div>
               <span className="text-[10px] mt-2 font-serif text-right">{data.sensory.psychologicalWeight} / 100</span>
            </div>
          </div>
       </div>
    )}

    {data.aura && (
       <div className="bg-luxury-black text-luxury-white p-16 space-y-12">
          <div className="flex justify-between items-center">
             <h6 className="text-[9px] font-bold tracking-[0.8em] uppercase opacity-40">Atmospheric Aura</h6>
             <span className="text-[9px] font-mono opacity-40">{data.aura.auraEmbedding}</span>
          </div>
          <h4 className="text-5xl font-serif italic">{data.aura.auraType}</h4>
          <p className="text-base font-light opacity-80 leading-relaxed italic">
             {data.aura.psychologicalImpact}
          </p>
          <div className="grid grid-cols-2 gap-12 pt-8 border-t border-luxury-white/10">
             <div className="space-y-2">
                <span className="text-[7px] uppercase tracking-widest opacity-40">Emotional Gravity</span>
                <p className="text-2xl font-serif">{data.aura.emotionalGravity}%</p>
             </div>
             <div className="space-y-2">
                <span className="text-[7px] uppercase tracking-widest opacity-40">Aesthetic Authority</span>
                <p className="text-2xl font-serif">{data.aura.authorityScore}%</p>
             </div>
          </div>
       </div>
    )}

    {data.cognition && (
      <div className="space-y-16 border-y border-luxury-black/5 py-16">
        <h6 className="text-[9px] font-bold tracking-[0.8em] uppercase opacity-40 italic">Aesthetic Cognition Layer</h6>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 bg-luxury-black/5 p-8">
           <CognitionStat label="Aesthetic Density" value={data.cognition.aestheticDensity} />
           <CognitionStat label="Visual Silence" value={data.cognition.visualSilence} />
           <CognitionStat label="Visual Gravity" value={data.cognition.visualGravity} />
           <CognitionStat label="Emotional Compression" value={data.cognition.emotionalCompression} />
        </div>
        <div className="space-y-8">
          <p className="text-base font-light italic leading-relaxed text-luxury-black/90">
            "{data.cognition.cognitionSummary}"
          </p>
          <div className="flex items-center gap-4">
             <div className="w-2 h-2 bg-luxury-black rounded-full" />
             <span className="text-[9px] font-bold uppercase tracking-[0.3em]">{data.cognition.luxuryAuthority}</span>
          </div>
        </div>
      </div>
    )}

    {data.atmosphere && (
       <div className="space-y-16 py-8">
          <h6 className="text-[9px] font-bold tracking-[0.8em] uppercase opacity-40">Atmosphere Universe</h6>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <AtmosphereMetric label="Lighting Physics" value={data.atmosphere.lightingPhysics} />
            <AtmosphereMetric label="Acoustic Frequency" value={data.atmosphere.acousticFrequency} />
            <AtmosphereMetric label="Thermal Level" value={data.atmosphere.temperature} />
            <AtmosphereMetric label="Material Pulse" value={data.atmosphere.materialPulse} />
          </div>
          <p className="text-2xl font-serif italic leading-snug border-l-4 border-luxury-black/10 pl-10 opacity-70">
            {data.atmosphere.universeAtmosphere}
          </p>
       </div>
    )}

    {vault && (
      <div className="space-y-16 border-y border-luxury-black/5 py-16">
        <div className="flex justify-between items-center mb-4">
           <h6 className="text-[9px] font-bold tracking-[0.8em] uppercase opacity-40">Fashion DNA Architecture</h6>
           <div className="flex items-center gap-4">
              <span className="text-[7px] uppercase tracking-widest opacity-40 italic">Cross-Brand Connection</span>
              <span className="text-[9px] font-bold border border-luxury-black/10 px-3 py-1 italic bg-luxury-black text-white">{signal.crossBrandVector}</span>
           </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          <DNAMetric label="Style DNA" value={vault.style} />
          <DNAMetric label="Color DNA" value={vault.color} />
          <DNAMetric label="Fabric DNA" value={vault.fabric} />
          <DNAMetric label="Emotion DNA" value={vault.emotion} />
          <DNAMetric label="Structure DNA" value={vault.structure} />
          <DNAMetric label="Luxury DNA" value={vault.luxury} />
        </div>
        <div className="flex justify-end pt-8">
           <span className="text-[7px] font-mono opacity-20 uppercase tracking-[0.4em]">Vector_UID: {vault.vectorId}</span>
        </div>
      </div>
    )}

    <div className="grid grid-cols-1 md:grid-cols-2 gap-24 lg:gap-32">
      <Section title="Structure & Silhouette" content={data.dna.silhouette} />
      <Section title="Material Philosophy" content={data.dna.fabric} />
      <Section title="Historical Context" content={data.critic.historicalReference} />
      <Section title="Visual Physics" content={data.physics.physicsSummary} />
    </div>

    <div className="pt-24 grid grid-cols-2 md:grid-cols-4 gap-20 border-t border-luxury-black/10">
      <Stat label="Luxury Quotient" value={data.dna.luxuryScore} />
      <Stat label="Innovation Shift" value={data.dna.innovationScore} />
      <Stat label="Aesthetic Tension" value={data.physics.tension} />
      <Stat label="Gravitational Balance" value={data.physics.balance} />
    </div>
  </motion.div>
);

const MetricBox: React.FC<{ label: string, value: number }> = ({ label, value }) => (
  <div className="p-8 border border-luxury-black/5 bg-luxury-black/[0.01] flex flex-col justify-center items-center text-center space-y-2">
    <h6 className="text-[8px] uppercase tracking-[0.2em] opacity-40 font-bold">{label}</h6>
    <span className="text-3xl font-serif">{value}<span className="text-[10px] opacity-20 ml-1">%</span></span>
  </div>
);

const CognitionStat: React.FC<{ label: string, value: number }> = ({ label, value }) => (
  <div className="space-y-2">
    <h6 className="text-[7px] uppercase tracking-[0.2em] opacity-40 font-bold whitespace-nowrap">{label}</h6>
    <div className="flex items-baseline gap-1">
      <span className="text-2xl font-serif">{value}</span>
      <span className="text-[8px] opacity-20">%</span>
    </div>
  </div>
);

const AtmosphereMetric: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div className="space-y-4 p-6 border border-luxury-black/5 bg-luxury-black/[0.01]">
    <h6 className="text-[8px] uppercase tracking-[0.3em] font-bold text-luxury-black/40 italic">{label}</h6>
    <p className="text-[11px] font-light leading-relaxed text-luxury-black/70 italic">{value}</p>
  </div>
);

const SensoryMetric: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div className="space-y-1">
    <h6 className="text-[8px] uppercase tracking-[0.3em] font-bold text-luxury-black/30 whitespace-nowrap italic">{label}</h6>
    <p className="text-[12px] font-light italic text-luxury-black/90">{value}</p>
  </div>
);

const ClimateStat: React.FC<{ label: string, value: number }> = ({ label, value }) => (
  <div className="space-y-2">
    <h6 className="text-[7px] uppercase tracking-[0.2em] opacity-40 font-bold whitespace-nowrap">{label}</h6>
    <div className="flex items-baseline gap-1">
      <span className="text-2xl font-serif">{value}</span>
      <span className="text-[8px] opacity-20">%</span>
    </div>
  </div>
);

const DNAMetric: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div className="space-y-4">
    <h6 className="text-[8px] uppercase tracking-[0.4em] text-luxury-black/40 font-bold italic">{label}</h6>
    <p className="text-[11px] font-light leading-relaxed text-luxury-black/80">{value}</p>
  </div>
);

const Section: React.FC<{ title: string, content: string }> = ({ title, content }) => (
  <div className="space-y-6">
    <h5 className="text-[9px] uppercase tracking-[0.6em] font-bold text-luxury-black/20">{title}</h5>
    <p className="text-base font-light leading-relaxed text-luxury-black/80">{content}</p>
  </div>
);

const Stat: React.FC<{ label: string, value: number }> = ({ label, value }) => (
  <div className="space-y-4">
    <h6 className="text-[8px] uppercase tracking-[0.4em] text-luxury-black/30 whitespace-nowrap">{label}</h6>
    <div className="flex items-baseline gap-2">
      <span className="text-4xl font-serif">{value}</span>
      <span className="text-[10px] opacity-20 font-mono">%</span>
    </div>
  </div>
);

const ProfessionalIntelligencePanel: React.FC<{ data: ProfessionalInsightResult }> = ({ data }) => {
  return (
    <div className="space-y-48 border-t border-black/10 pt-40 mb-40">
       {/* Global Style Emotion Timeline (Clinical Vector) */}
       <div className="bg-white p-24 space-y-12 border border-black/10">
          <header className="flex justify-between items-center pb-8 border-b border-black/5">
             <h6 className="text-[10px] font-bold tracking-[1em] uppercase text-black/50">AUTHORITY EMOTION TIMELINE // SIG_CHANNEL_48</h6>
             <div className="flex items-center gap-6">
                <span className="text-[9px] uppercase tracking-[0.5em] font-mono text-black/40">SYSTEM_SYNC: ACTIVE</span>
                <div className="w-1.5 h-1.5 bg-black rounded-full animate-pulse" />
             </div>
          </header>
          <div className="h-32 w-full flex items-end gap-1 px-4">
             {Array.from({ length: 64 }).map((_, i) => (
                <motion.div 
                   key={i}
                   initial={{ height: 0 }}
                   animate={{ height: `${15 + Math.random() * 85}%` }}
                   transition={{ duration: 3, delay: i * 0.015, repeat: Infinity, repeatType: "reverse" }}
                   className="flex-1 bg-black/10 hover:bg-black/40 transition-colors"
                />
             ))}
          </div>
          <div className="flex justify-between text-[8px] uppercase tracking-[0.8em] font-bold opacity-30 italic px-4">
             <span>ARCHIVE_CORE</span>
             <span>INTELLIGENCE_SHIFT</span>
             <span>FUTURE_STATE</span>
          </div>
       </div>

       {/* Aesthetic Shift & Immersion Matrix (Task AS-102 / Task LI-110) */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-32 mb-48">
          <div className="space-y-16">
             <header className="flex justify-between items-center pb-4 border-b border-luxury-black/10">
                 <h6 className="text-[11px] font-bold tracking-[0.8em] uppercase text-black/60">AESTHETIC SHIFT_IDX</h6>
                <div className="flex items-center gap-2">
                   <span className="text-[8px] font-mono opacity-40 uppercase">Shift Detected</span>
                </div>
             </header>
             <div className="flex items-baseline gap-4">
                <span className="text-4xl font-serif italic">{data.signal.aestheticShiftIndex}%</span>
                <span className="text-[8px] uppercase tracking-widest opacity-40 italic">Migration toward silence</span>
             </div>
             <div className="h-1.5 w-full bg-luxury-black/5 rounded-full overflow-hidden">
                <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: `${data.signal.aestheticShiftIndex}%` }}
                   className="h-full bg-luxury-black"
                />
             </div>
          </div>

          <div className="space-y-16">
             <header className="flex justify-between items-center pb-4 border-b border-luxury-black/10">
                <h6 className="text-[10px] font-bold tracking-[0.8em] uppercase opacity-40">Luxury Immersion Matrix</h6>
                <div className="flex items-center gap-2">
                   <span className="text-[8px] font-mono opacity-40 uppercase">Continuity: 98%</span>
                </div>
             </header>
             <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-luxury-black/5 space-y-2 border border-luxury-black/5">
                   <span className="text-[7px] uppercase tracking-widest opacity-40">Visual Calm</span>
                   <p className="text-sm font-bold">{(data.signal.visualCalmBalance * 10).toFixed(1)}/10</p>
                </div>
                <div className="p-4 bg-luxury-black/5 space-y-2 border border-luxury-black/5">
                   <span className="text-[7px] uppercase tracking-widest opacity-40">Detail Density</span>
                   <p className="text-sm font-bold">{data.signal.microStructureScore}%</p>
                </div>
             </div>
          </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-32">
          {/* Commercial Score Section */}
          <div className="space-y-16">
             <header className="flex justify-between items-center border-b border-luxury-black/10 pb-4">
                <h6 className="text-[11px] font-bold tracking-[0.6em] uppercase italic">Professional Commercial Score</h6>
                <span className="text-4xl font-serif italic text-luxury-black/40">{data.commercialScore.totalCommercialIndex}</span>
             </header>
             <div className="grid grid-cols-1 gap-y-8">
                <MetricBar label="Trend Strength" value={data.commercialScore.trendStrength} />
                <MetricBar label="Luxury Density" value={data.commercialScore.luxuryDensity} />
                <MetricBar label="Aesthetic Longevity" value={data.commercialScore.aestheticLongevity} />
                <MetricBar label="Market Acceptance" value={data.commercialScore.marketAcceptance} />
             </div>
             <div className="pt-8 space-y-4">
                <h6 className="text-[8px] uppercase tracking-widest opacity-40">Brand Compatibility Matrix</h6>
                <div className="flex flex-wrap gap-4">
                   {data.commercialScore.brandCompatibility.map(brand => (
                     <span key={brand} className="text-[10px] uppercase tracking-widest font-bold border border-luxury-black/10 px-4 py-1">{brand}</span>
                   ))}
                </div>
             </div>
          </div>

          {/* Trend Momentum Section */}
          <div className="bg-luxury-black text-luxury-white p-20 space-y-12 shadow-2xl">
             <header className="flex justify-between items-center border-b border-white/10 pb-4">
                <h6 className="text-[10px] font-bold tracking-[0.8em] uppercase opacity-40">Trend Momentum Engine</h6>
                <span className="text-[10px] font-mono tracking-widest bg-white text-black px-4 py-1">{data.trendMomentum.stage}</span>
             </header>
             <div className="space-y-8">
                <div className="flex justify-between items-end">
                   <h4 className="text-4xl font-serif italic">{data.trendMomentum.velocity}</h4>
                </div>
                <p className="text-base font-light opacity-80 leading-relaxed italic border-l-2 border-white/20 pl-8">
                   {data.trendMomentum.lifecycleSummary}
                </p>
             </div>
             <div className="pt-8 space-y-4">
                <h6 className="text-[8px] uppercase tracking-widest opacity-40">Key Momentum Drivers</h6>
                <div className="flex flex-wrap gap-4">
                   {data.trendMomentum.drivers.map(driver => (
                     <span key={driver} className="text-[9px] uppercase tracking-widest border border-white/20 px-3 py-1 italic">{driver}</span>
                   ))}
                </div>
             </div>
          </div>
       </div>

       {/* Market Segmentation Section */}
       <div className="p-24 border-2 border-luxury-black space-y-16 bg-luxury-black/[0.02]">
          <h6 className="text-[10px] font-bold tracking-[0.8em] uppercase opacity-40 text-center">Global Market Segmentation Intelligence</h6>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
             <SegmentationCard label="Luxury Segment" content={data.marketSegmentation.luxurySegment} />
             <SegmentationCard label="Streetwear Sentiment" content={data.marketSegmentation.streetwearSegment} />
             <SegmentationCard label="Minimalist Adoption" content={data.marketSegmentation.minimalistSegment} />
          </div>
          <div className="pt-12 border-t border-luxury-black/5 text-center">
             <p className="text-[10px] uppercase tracking-[0.5em] opacity-40 leading-relaxed max-w-2xl mx-auto italic">
                "{data.marketSegmentation.globalSentimentMap}"
             </p>
          </div>
       </div>
    </div>
  );
};

const SignalXIntelligencePanel: React.FC<{ 
  pulse: StylePulseNode[]; 
  early: EarlySignalNode[]; 
  strategic: SignalXStrategicResult | null 
}> = ({ pulse, early, strategic }) => {
  return (
    <div className="space-y-48 mb-32 border-b border-luxury-black/10 pb-48">
       <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-32">
          {/* Global Style Pulse Column */}
          <div className="space-y-16">
             <header className="flex justify-between items-center border-b border-luxury-black/10 pb-4">
                <div className="space-y-1">
                   <h6 className="text-[11px] font-bold tracking-[0.6em] uppercase">Global Style Pulse</h6>
                   <span className="text-[7px] uppercase tracking-[0.3em] opacity-30">Real-time City Dynamics</span>
                </div>
                <div className="w-2 h-2 bg-luxury-black rounded-full animate-pulse" />
             </header>
             <div className="space-y-12">
                {pulse.map((node, i) => (
                  <div key={i} className="flex gap-12 group cursor-crosshair">
                     <span className="text-[10px] font-mono opacity-20 mt-1">0{i+1}</span>
                     <div className="flex-1 space-y-4 pb-4 border-b border-luxury-black/5 group-hover:border-luxury-black/20 transition-all">
                        <div className="flex justify-between items-end">
                           <h4 className="text-3xl font-serif italic">{node.city}</h4>
                           <span className="text-[9px] font-mono font-bold">{node.signals}%</span>
                        </div>
                        <div className="grid grid-cols-2 gap-8">
                           <div className="space-y-1">
                              <span className="text-[7px] uppercase tracking-widest opacity-40">Mood</span>
                              <p className="text-[10px] uppercase tracking-widest font-bold">{node.mood}</p>
                           </div>
                           <div className="space-y-1">
                              <span className="text-[7px] uppercase tracking-widest opacity-40">Sil.</span>
                              <p className="text-[10px] uppercase tracking-widest font-bold">{node.silhouette}</p>
                           </div>
                        </div>
                        <div className="w-full bg-luxury-black/5 h-[1px]">
                           <motion.div 
                             initial={{ width: 0 }}
                             animate={{ width: `${node.signals}%` }}
                             className="h-full bg-luxury-black" 
                           />
                        </div>
                     </div>
                  </div>
                ))}
             </div>
          </div>

          {/* Early Signals & Strategic Column */}
          <div className="space-y-24">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
                {/* Early Signals Section */}
                <div className="p-20 bg-luxury-black text-white space-y-12">
                   <header className="flex justify-between items-center border-b border-white/10 pb-4">
                      <h6 className="text-[10px] font-bold tracking-[0.6em] uppercase opacity-40">Early Signal Detection</h6>
                      <span className="text-[8px] bg-white text-black px-3 py-0.5 tracking-widest">PHASE-X</span>
                   </header>
                   <div className="space-y-10">
                      {early.map((item, i) => (
                        <div key={i} className="space-y-2 group">
                           <div className="flex justify-between items-center">
                              <span className="text-[10px] uppercase tracking-widest font-bold group-hover:italic transition-all">{item.signal}</span>
                              <span className="text-[8px] opacity-40">{item.frequency}Hz</span>
                           </div>
                           <div className="flex justify-between italic opacity-60 text-[9px]">
                              <span>{item.origin}</span>
                              <span>{item.status}</span>
                           </div>
                           <div className="h-px bg-white/10 group-hover:bg-white/40 transition-all" />
                        </div>
                      ))}
                   </div>
                   <div className="pt-8 text-center">
                      <p className="text-[8px] uppercase tracking-[0.4em] opacity-40 italic">Monitoring 微弱信号 (Weak Signals)...</p>
                   </div>
                </div>

                {/* Strategic Compression Report */}
                {strategic && (
                  <div className="border border-luxury-black p-20 space-y-16">
                     <header className="border-b border-luxury-black/10 pb-4">
                        <h6 className="text-[10px] font-bold tracking-[0.4em] uppercase opacity-40">Strategic Compression</h6>
                     </header>
                     <div className="grid grid-cols-2 gap-4">
                        {strategic.compressionLabels.map(label => (
                          <div key={label} className="border border-luxury-black/10 p-4 text-center hover:bg-luxury-black hover:text-white transition-all cursor-pointer">
                             <span className="text-[9px] uppercase tracking-widest font-bold italic">{label}</span>
                          </div>
                        ))}
                     </div>
                     <div className="space-y-6 pt-4">
                        <div className="space-y-2">
                           <h6 className="text-[8px] uppercase tracking-widest opacity-40 font-bold">Market Gaps</h6>
                           <ul className="space-y-1">
                              {strategic.marketGaps.map((gap, i) => (
                                <li key={i} className="text-[10px] uppercase tracking-widest font-light italic">• {gap}</li>
                              ))}
                           </ul>
                        </div>
                        <div className="space-y-2">
                           <h6 className="text-[8px] uppercase tracking-widest text-red-900/60 font-bold">Risk Warnings</h6>
                           <ul className="space-y-1">
                              {strategic.riskWarnings.map((risk, i) => (
                                <li key={i} className="text-[10px] text-red-900/40 font-mono tracking-tighter uppercase">• {risk}</li>
                              ))}
                           </ul>
                        </div>
                     </div>
                  </div>
                )}
             </div>

             {/* Opportunity Vector Big Banner */}
             {strategic && (
               <div className="bg-luxury-black/[0.03] border-l-8 border-luxury-black p-24 space-y-8 flex flex-col justify-center">
                  <span className="text-[9px] font-bold tracking-[1em] uppercase opacity-30">Future Opportunity Vector</span>
                  <p className="text-4xl font-serif italic text-luxury-black leading-tight border-b border-luxury-black/5 pb-8">
                     "{strategic.opportunityVector}"
                  </p>
                  <div className="flex justify-between items-center pt-8">
                     <span className="text-[10px] uppercase tracking-widest opacity-40">Dominant Climate Temperature</span>
                     <span className="text-xl font-serif italic text-luxury-black/60">{strategic.dominantTemperature}</span>
                  </div>
               </div>
             )}
          </div>
       </div>
    </div>
  );
};

const MetricBar: React.FC<{ label: string, value: number }> = ({ label, value }) => (
  <div className="space-y-2">
     <div className="flex justify-between items-end">
        <span className="text-[9px] uppercase tracking-widest opacity-60 font-bold">{label}</span>
        <span className="text-[11px] font-serif italic">{value}%</span>
     </div>
     <div className="h-0.5 bg-luxury-black/5 w-full">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          className="h-full bg-luxury-black"
        />
     </div>
  </div>
);

const SegmentationCard: React.FC<{ label: string, content: string }> = ({ label, content }) => (
  <div className="space-y-4">
     <h6 className="text-[8px] uppercase tracking-widest opacity-60 italic font-bold">{label}</h6>
     <p className="text-sm font-light italic leading-relaxed text-luxury-black/80">{content}</p>
  </div>
);
