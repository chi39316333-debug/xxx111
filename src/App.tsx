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
  Layers
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Types
interface IntelligenceSignal {
  title: string;
  description: string;
  insight: string;
  sentiment: string;
  urgency: number;
  imageUrl?: string; // Mocking imagery for editorial feel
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
  "https://images.unsplash.com/photo-1539109132314-34a936699e44?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1550630982-74948ac4f217?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1000"
];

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

  // Manual Scan State
  const [manualImage, setManualImage] = useState<string | null>(null);

  // WHITE COSMOS CORE AI (Living Brain) State
  const [isAICoreOpen, setIsAICoreOpen] = useState(false);
  const [aiCoreStatus, setAICoreStatus] = useState<"IDLE" | "ANALYZING" | "TREND_SHIFT" | "MARKET_SIGNAL" | "LUXURY_EVOLUTION">("IDLE");
  const [intelligenceReport, setIntelligenceReport] = useState<IntelligenceReport | null>(null);
  const [isAnalyzingFile, setIsAnalyzingFile] = useState(false);

  // Cycle status for "Alive" feel
  useEffect(() => {
    const statuses: Array<typeof aiCoreStatus> = ["IDLE", "ANALYZING", "TREND_SHIFT", "MARKET_SIGNAL", "LUXURY_EVOLUTION"];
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
      const signalsWithImages = (data.data || []).map((s: any, i: number) => ({
        ...s,
        imageUrl: MOCK_IMAGES[i % MOCK_IMAGES.length]
      }));
      setSignals(signalsWithImages);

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

  return (
    <div className="min-h-screen bg-luxury-white text-luxury-black font-sans selection:bg-luxury-black selection:text-luxury-white overflow-x-hidden">
      
      {/* NAVIGATION — EXTREME RESTRAINT + PIPELINE STATUS */}
      <nav className="fixed top-0 left-0 w-full h-32 flex items-center justify-between px-10 md:px-20 z-50 bg-luxury-white/80 backdrop-blur-md border-b border-luxury-border">
        <div className="flex items-center gap-12">
          <div className="group cursor-pointer" onClick={() => window.location.reload()}>
            <h1 
              className="text-2xl font-serif tracking-[0.2em]" 
            >
              WHITE COSMOS
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-1.5 h-1.5 bg-luxury-black rounded-full animate-pulse" />
              <span className="text-[7px] uppercase tracking-[0.4em] opacity-40 italic">Master Fashion Mind Interface</span>
            </div>
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-16 text-[10px] uppercase tracking-[0.4em] font-medium">
          <button onClick={() => setActiveTab("runway")} className={`nav-link ${activeTab === "runway" ? "text-luxury-black" : "text-luxury-black/40"}`}>Intelligence Stream</button>
          <button onClick={() => setActiveTab("memory")} className={`nav-link ${activeTab === "memory" ? "text-luxury-black" : "text-luxury-black/40"}`}>Strategic Brain</button>
        </div>
        
        <div className="flex items-center gap-8">
           {pipelineStatus && (
             <div className="hidden xl:flex flex-col items-end opacity-40">
                <span className="text-[7px] font-mono tracking-widest">{pipelineStatus.ingestionRate}</span>
                <span className="text-[7px] font-mono tracking-widest">{pipelineStatus.dnaComplexity} COGNITION</span>
             </div>
           )}
           <div className="w-10 h-10 border border-luxury-black/10 flex items-center justify-center group hover:bg-luxury-black transition-all cursor-pointer">
              <Search size={14} className="group-hover:text-luxury-white" />
           </div>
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
                <h2 className="text-8xl font-serif font-light mb-8 opacity-10 uppercase tracking-[0.2em]">Market Brain</h2>
                <div className="flex justify-center flex-wrap gap-10">
                  {["Dior", "Prada", "Balenciaga", "Loewe", "Saint Laurent"].map(brand => (
                    <button 
                      key={brand}
                      onClick={() => fetchBrandMemory(brand)}
                      className="text-[11px] uppercase tracking-[0.5em] hover:italic transition-all border-b border-transparent hover:border-luxury-black"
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
                             <h6 className="text-[12px] font-bold tracking-[0.8em] uppercase italic bg-luxury-black text-luxury-white px-8 py-2">AI-01: Global Market Intelligence Core</h6>
                             <span className="text-[8px] uppercase tracking-[0.4em] opacity-40">Cognitive Market Analysis Active — Phase Market Intelligence-X</span>
                          </div>
                          <div className="text-right">
                             <span className="text-xs font-mono opacity-30">SIG_STRENGTH_{marketCore?.luxurySignalStrength || 0}%</span>
                             <p className="text-[7px] uppercase opacity-20">Market Intelligence Dashboard Hidden</p>
                          </div>
                       </header>
                       
                       <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-32">
                          <div className="space-y-32">
                            {marketCore && (
                              <div className="relative overflow-hidden bg-luxury-black text-white p-16 space-y-10 shadow-[0_0_50px_rgba(0,0,0,0.1)]">
                                 <motion.div 
                                    animate={{ 
                                      opacity: [0.1, 0.3, 0.1],
                                      scale: [1, 1.05, 1]
                                    }}
                                    transition={{ duration: 8, repeat: Infinity }}
                                    className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"
                                 />
                                 <div className="relative z-10 space-y-2">
                                    <span className="text-[8px] uppercase tracking-widest opacity-40">Global Market Sentiment</span>
                                    <p className="text-6xl font-serif italic leading-tight">{marketCore.marketSentiment}</p>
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
                                 <h6 className="text-[10px] font-bold tracking-[0.6em] uppercase opacity-40 border-b border-luxury-black/5 pb-4">Style Ranking Engine — Top Global Vectors</h6>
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

          {/* RUNWAY — EDITORIAL FLOW */}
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
                <EditorialPiece 
                  key={i} 
                  signal={signal} 
                  index={i} 
                  onClick={() => handlePerception(signal)} 
                />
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
                            handlePerception({ title: "Manual Scan", description: "", insight: "", sentiment: "", urgency: 0, imageUrl: reader.result as string });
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
        <p className="text-[10px] uppercase tracking-[1em] text-luxury-black/20">White Cosmos — Singularity SS30</p>
      </footer>

      {/* WHITE COSMOS CORE AI — LIVING BRAIN ENTRY */}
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

const EditorialPiece: React.FC<{ signal: IntelligenceSignal, index: number, onClick: () => void }> = ({ signal, index, onClick }) => {
  const isLarge = index % 5 === 0;
  const colSpan = isLarge ? "md:col-span-8" : "md:col-span-4";
  const aspectClass = isLarge ? "aspect-[16/9]" : "aspect-[3/4]";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      className={`editorial-card group cursor-pointer ${colSpan} flex flex-col gap-10`}
      onClick={onClick}
    >
      <motion.div 
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className={`editorial-image-wrapper ${aspectClass} overflow-hidden`}
      >
        <img src={signal.imageUrl} alt={signal.title} className="editorial-image w-full h-full object-cover" />
        <div className="absolute inset-0 bg-luxury-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      </motion.div>
      <div className="space-y-6 max-w-xl">
        <div className="flex items-center gap-4 mb-2">
          <span className="text-[7px] uppercase tracking-[0.4em] opacity-40 font-mono">SIGNAL VECTOR // {index+1}</span>
          <div className="h-px w-8 bg-luxury-black/10" />
          <span className="text-[7px] uppercase tracking-[0.4em] opacity-30 italic">{signal.sentiment}</span>
        </div>
        <h3 className="text-3xl font-serif italic text-luxury-black group-hover:text-luxury-black/70 transition-colors leading-[1.1]">{signal.title}</h3>
        <p className="text-[9px] uppercase tracking-[0.3em] font-medium opacity-0 group-hover:opacity-60 transition-all duration-1000 translate-y-2 group-hover:translate-y-0 italic">
          Analyzed Intelligence
        </p>
      </div>
    </motion.div>
  );
};

// --- Intelligence Logic Components ---

const AICoreIndicator: React.FC<{ status: string }> = ({ status }) => {
  return (
    <div className="relative w-20 h-20 group">
      {/* Neural Pulse Layer */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.4, 0.1]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-luxury-black/5 rounded-full blur-xl"
      />
      
      {/* Living Core */}
      <motion.div 
        animate={{ 
          scale: [1, 1.05, 1],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute inset-0 flex items-center justify-center p-4"
      >
        <div className="relative w-full h-full bg-white rounded-full shadow-[inset_0_2px_10px_rgba(0,0,0,0.05)] border border-luxury-black/10 flex items-center justify-center">
          <Brain className="w-6 h-6 text-luxury-black opacity-60" />
          
          {/* Status Indicators */}
          <div className="absolute top-1 right-1 flex space-x-1">
             <motion.div 
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`w-1 h-1 rounded-full ${status === "IDLE" ? "bg-luxury-black/30" : "bg-green-600"}`}
             />
             <motion.div 
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                className="w-1 h-1 rounded-full bg-luxury-black/30"
             />
          </div>

          {/* Neural Lines (Mocked via Ring) */}
          <motion.div 
             animate={{ rotate: 360 }}
             transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
             className="absolute inset-0 border border-t-luxury-black/20 border-r-transparent border-b-transparent border-l-transparent rounded-full"
          />
        </div>
      </motion.div>

      {/* Hover Status Text */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-luxury-black text-white text-[8px] tracking-[0.4em] uppercase px-8 py-2 pointer-events-none">
        {status.replace("_", " ")}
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
                  <h6 className="text-[10px] font-bold tracking-[0.6em] uppercase whitespace-nowrap">WHITE COSMOS CORE AI</h6>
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
    {data.bestseller && (
       <div className="relative overflow-hidden bg-luxury-black/5 p-16 space-y-12 backdrop-blur-3xl border border-luxury-black/10">
          <motion.div 
            initial={{ left: '-100%' }}
            animate={{ left: '200%' }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 5 }}
            className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 pointer-events-none"
          />
          <div className="flex justify-between items-end relative z-10">
             <div className="space-y-2">
                <h6 className="text-[9px] font-bold tracking-[0.8em] uppercase opacity-40">AI-01: Bestseller Prediction</h6>
                <p className="text-4xl font-serif italic text-luxury-black/90">{data.bestseller.verdict}</p>
             </div>
             <div className="text-right">
                <span className="text-5xl font-serif text-luxury-black">{data.bestseller.predictionScore}%</span>
                <p className="text-[8px] uppercase tracking-widest opacity-40 mt-1">Market Confidence</p>
             </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-8 border-t border-luxury-black/10">
             {data.bestseller.keyDrivers.map((driver, i) => (
                <div key={i} className="flex flex-col gap-1">
                   <div className="w-1 h-1 bg-luxury-black/40 rounded-full" />
                   <span className="text-[10px] uppercase tracking-widest opacity-60 font-medium">{driver}</span>
                </div>
             ))}
          </div>
          <div className="pt-4">
             <span className="text-[8px] uppercase tracking-widest opacity-40">Strategic Market Window</span>
             <p className="text-xs font-mono opacity-80 mt-1">{data.bestseller.marketWindow}</p>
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
        <h6 className="text-[9px] font-bold tracking-[0.8em] uppercase opacity-40">Fashion DNA Architecture</h6>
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
    <div className="space-y-48 border-t border-luxury-black/10 pt-32 mb-32">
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
