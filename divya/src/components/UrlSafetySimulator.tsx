import { useState, useEffect } from 'react';
import { Shield, ShieldAlert, ShieldCheck, ArrowRight, Activity, Terminal, RefreshCw } from 'lucide-react';

interface URLFeature {
  name: string;
  value: string | number;
  score: number;
  description: string;
  isSuspicious: boolean;
}

export default function UrlSafetySimulator() {
  const [urlInput, setUrlInput] = useState('');
  const [activeStep, setActiveStep] = useState<number>(-1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [mlScore, setMlScore] = useState<number>(0);
  const [isSafe, setIsSafe] = useState<boolean | null>(null);
  const [features, setFeatures] = useState<URLFeature[]>([]);

  // Sample templates
  const samples = [
    { label: 'Google', url: 'https://www.google.com' },
    { label: 'PayPal Spoof', url: 'http://paypal-security-update.net/login/paypal/verify' },
    { label: 'GitHub Trending', url: 'https://github.com/trending' },
    { label: 'Insecure Bank IP', url: 'http://192.168.1.104/bank/signin.php' },
    { label: 'Amazon Promo Scam', url: 'http://amazon-giftcard-claim-now.xyz/active' }
  ];

  // Heuristic-based Machine Learning analysis simulation
  const analyzeURL = (url: string) => {
    if (!url) return;

    setIsProcessing(true);
    setActiveStep(0); // Preprocessing

    const pipelineSteps = [
      () => setActiveStep(1), // Data Preprocessing
      () => setActiveStep(2), // Feature Extraction
      () => setActiveStep(3), // Machine Learning Model Scoring
      () => setActiveStep(4), // Prediction State
      () => { // Final results
        setActiveStep(5);
        setIsProcessing(false);

        // Perform actual static analysis for the "ML features"
        const lowerUrl = url.toLowerCase();
        const extractedFeatures: URLFeature[] = [];
        let totalScore = 0;

        // 1. Protocol check
        const isHttp = lowerUrl.startsWith('http://');
        const hasHttps = lowerUrl.startsWith('https://');
        const protocolValue = isHttp ? 'HTTP (Insecure)' : hasHttps ? 'HTTPS (Secure)' : 'None (Assumed Insecure)';
        const protocolScore = isHttp ? 25 : hasHttps ? 0 : 15;
        totalScore += protocolScore;
        extractedFeatures.push({
          name: 'Protocol Security',
          value: protocolValue,
          score: protocolScore,
          description: 'Secure connections (HTTPS) are standard. Raw HTTP protocol is heavily penalized.',
          isSuspicious: isHttp
        });

        // 2. Length check
        const len = url.length;
        const isLong = len > 50;
        const lenScore = isLong ? Math.min(20, Math.floor((len - 50) / 2)) : 0;
        totalScore += lenScore;
        extractedFeatures.push({
          name: 'URL String Length',
          value: `${len} chars`,
          score: lenScore,
          description: 'Phishing websites often use long URLs to hide suspicious subdomains.',
          isSuspicious: isLong
        });

        // 3. Raw IP check
        const ipRegex = /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/;
        const hasIp = ipRegex.test(url);
        const ipScore = hasIp ? 30 : 0;
        totalScore += ipScore;
        extractedFeatures.push({
          name: 'IP Address Host',
          value: hasIp ? 'Detected' : 'None',
          score: ipScore,
          description: 'Legitimate sites use domain names. Raw IP hosts bypass DNS verification.',
          isSuspicious: hasIp
        });

        // 4. Suspicious TLD check
        const suspiciousTLDs = ['.xyz', '.club', '.info', '.top', '.win', '.bid'];
        const activeTLD = suspiciousTLDs.find(tld => lowerUrl.includes(tld)) || 'Standard';
        const tldScore = activeTLD !== 'Standard' ? 20 : 0;
        totalScore += tldScore;
        extractedFeatures.push({
          name: 'Top Level Domain (TLD)',
          value: activeTLD,
          score: tldScore,
          description: 'Scammers frequently register cheap top-level domains like .xyz or .info.',
          isSuspicious: activeTLD !== 'Standard'
        });

        // 5. Keyword analysis
        const phishingKeywords = ['login', 'signin', 'verify', 'paypal', 'bank', 'secure', 'giftcard', 'claim', 'free', 'update', 'account'];
        const activeKeywords = phishingKeywords.filter(keyword => lowerUrl.includes(keyword));
        const keywordScore = activeKeywords.length * 15;
        totalScore += keywordScore;
        extractedFeatures.push({
          name: 'Suspicious Keywords',
          value: activeKeywords.length > 0 ? activeKeywords.join(', ') : 'None',
          score: keywordScore,
          description: 'Presence of brand names or words demanding high urgency suggests social engineering.',
          isSuspicious: activeKeywords.length > 0
        });

        // Final prediction calculation
        // Cap the total score between 0 and 100
        const finalMlScore = Math.min(100, Math.max(0, totalScore));
        setMlScore(finalMlScore);
        setIsSafe(finalMlScore < 40);
        setFeatures(extractedFeatures);
      }
    ];

    // Cascade animation timers to represent ML processing pipeline
    let currentTimer = 0;
    pipelineSteps.forEach((stepFn, index) => {
      setTimeout(() => {
        stepFn();
      }, currentTimer + 600);
      currentTimer += 600;
    });
  };

  const handleClear = () => {
    setUrlInput('');
    setActiveStep(-1);
    setIsSafe(null);
    setMlScore(0);
    setFeatures([]);
  };

  const loadSample = (sampleUrl: string) => {
    setUrlInput(sampleUrl);
    analyzeURL(sampleUrl);
  };

  return (
    <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-sm p-5 md:p-6 hover:border-[var(--color-coral)]/35 transition-colors duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[var(--line)] pb-4 mb-5">
        <div>
          <span className="font-mono text-[10px] text-[var(--color-coral)] font-bold tracking-widest block mb-1">
            MACHINE LEARNING PIPELINE
          </span>
          <h3 className="text-xl text-[var(--text)] font-bold">Malicious URL Detection</h3>
        </div>
        <div className="flex items-center gap-2">
          <Activity size={14} className="text-[var(--color-teal)] animate-pulse" />
          <span className="text-[10px] font-mono text-[var(--text-dim)] uppercase tracking-wider">Classifier Engine v1.02</span>
        </div>
      </div>

      <p className="font-sans text-xs text-[var(--text-dim)] leading-relaxed mb-6">
        This model analyzes syntactic URL characteristics in real-time to identify phishing, spam, and malicious links. Input your custom address below or select from our verified test cases to watch the features get parsed, scored, and classified through the machine learning pipeline.
      </p>

      {/* Input section */}
      <div className="flex flex-col gap-3 mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Enter or paste a URL (e.g., http://scam-bank-login.xyz)"
            className="flex-1 bg-[var(--bg)] text-[var(--text)] border border-[var(--card-border)] rounded-sm px-3.5 py-2 text-xs font-mono focus:ring-1 focus:ring-[var(--color-coral)] outline-none"
            disabled={isProcessing}
          />
          <button
            onClick={() => analyzeURL(urlInput)}
            disabled={isProcessing || !urlInput}
            className={`px-4.5 py-2 font-mono text-[10px] font-bold tracking-wider rounded-sm transition-colors cursor-pointer shrink-0 ${isProcessing || !urlInput ? 'bg-[var(--card-border)] text-gray-500 cursor-not-allowed' : 'bg-[var(--color-coral)] text-white hover:bg-[var(--color-coral)]/90'}`}
          >
            {isProcessing ? 'CLASSIFYING...' : 'RUN ANALYZER'}
          </button>
          {urlInput && !isProcessing && (
            <button
              onClick={handleClear}
              className="px-3 border border-[var(--card-border)] text-[var(--text-dim)] rounded-sm hover:text-[var(--text)] hover:bg-[var(--bg-panel)] transition-colors flex items-center justify-center cursor-pointer"
              title="Reset state"
            >
              <RefreshCw size={12} />
            </button>
          )}
        </div>

        {/* Predefined templates */}
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className="text-[9px] font-mono text-[var(--text-dim)] uppercase tracking-wide mr-1.5">Samples:</span>
          {samples.map((sample, idx) => (
            <button
              key={idx}
              onClick={() => loadSample(sample.url)}
              disabled={isProcessing}
              className="text-[9px] font-mono px-2 py-1 bg-[var(--bg-panel)] border border-[var(--card-border)] rounded-sm text-[var(--text-dim)] hover:text-[var(--text)] hover:border-[var(--color-coral)]/30 cursor-pointer transition-all uppercase tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {sample.label}
            </button>
          ))}
        </div>
      </div>

      {/* ML Pipeline workflow tracking */}
      <div className="bg-[var(--bg-panel)] border border-[var(--card-border)] rounded-sm p-4 mb-6">
        <div className="flex items-center gap-2 mb-4 text-[9px] font-mono text-[var(--text-dim)] uppercase tracking-wider border-b border-[var(--line)] pb-2">
          <Terminal size={12} />
          <span>Active Pipeline Operations</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-2 text-center text-[10px] font-mono">
          {[
            { id: 0, label: '01 // Input' },
            { id: 1, label: '02 // Clean' },
            { id: 2, label: '03 // Extract' },
            { id: 3, label: '04 // Scoring' },
            { id: 4, label: '05 // Predict' },
            { id: 5, label: '06 // Outcome' }
          ].map((step) => {
            const isActive = activeStep === step.id;
            const isPassed = activeStep > step.id;
            return (
              <div
                key={step.id}
                className={`p-2 border rounded-sm transition-all duration-300 ${isActive ? 'bg-[var(--color-coral)]/10 border-[var(--color-coral)] text-[var(--color-coral)] font-bold scale-[1.03] shadow-sm shadow-[var(--color-coral)]/5' : isPassed ? 'bg-[var(--color-teal)]/5 border-[var(--color-teal)]/30 text-[var(--color-teal)]' : 'bg-[var(--bg)] border-[var(--card-border)] text-gray-500 opacity-60'}`}
              >
                {step.label}
              </div>
            );
          })}
        </div>
      </div>

      {/* ML Decision results & explanations */}
      {activeStep >= 4 && (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_250px] gap-5 items-stretch">
          {/* Detailed feature metrics table */}
          <div className="bg-[var(--bg)] border border-[var(--card-border)] rounded-sm p-4.5 flex flex-col justify-between">
            <div>
              <div className="font-mono text-[9px] text-[var(--text-dim)] uppercase tracking-wider mb-2.5">
                Feature Extraction Report &amp; Classifier Coefficients
              </div>
              <div className="space-y-2">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex justify-between items-start text-xs border-b border-[var(--line)] pb-2 last:border-none">
                    <div className="flex-1">
                      <span className="font-semibold text-[var(--text)] block mb-0.5">{feature.name}</span>
                      <span className="text-[10px] text-[var(--text-dim)] leading-relaxed block">{feature.description}</span>
                    </div>
                    <div className="text-right shrink-0 ml-4">
                      <span className={`font-mono font-bold block ${feature.isSuspicious ? 'text-[var(--color-coral)]' : 'text-[var(--color-teal)]'}`}>
                        {feature.value}
                      </span>
                      <span className="font-mono text-[9px] text-gray-500 block">WEIGHT: +{feature.score} pts</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Glowing prediction badge */}
          <div className={`rounded-sm border p-5 flex flex-col justify-center items-center text-center relative overflow-hidden ${isSafe ? 'bg-green-500/5 border-green-500/30' : 'bg-red-500/5 border-red-500/30'}`}>
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none opacity-[0.03] -translate-y-12 translate-x-12" style={{ backgroundColor: isSafe ? '#10b981' : '#ef4444' }} />
            
            <div className="mb-4">
              {isSafe ? (
                <div className="w-14 h-14 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/5 border border-green-500/20">
                  <ShieldCheck size={32} />
                </div>
              ) : (
                <div className="w-14 h-14 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center shadow-lg shadow-red-500/5 border border-red-500/20">
                  <ShieldAlert size={32} />
                </div>
              )}
            </div>

            <div className="font-mono text-[9px] text-[var(--text-dim)] uppercase tracking-wider mb-1">
              DECISION CLASSIFICATION
            </div>
            <h4 className={`text-xl font-bold uppercase tracking-wider mb-2 font-mono ${isSafe ? 'text-green-500' : 'text-red-500'}`}>
              {isSafe ? 'LEGITIMATE URL' : 'MALICIOUS URL'}
            </h4>

            <div className="w-full bg-[var(--line)] h-1.5 rounded-full overflow-hidden mb-3 relative">
              <div 
                className={`h-full transition-all duration-1000 ${isSafe ? 'bg-green-500' : 'bg-red-500'}`}
                style={{ width: `${mlScore}%` }}
              />
            </div>

            <div className="flex justify-between w-full text-[10px] font-mono text-[var(--text-dim)] mb-4">
              <span>SAFE (0)</span>
              <span className={`font-bold ${isSafe ? 'text-green-500' : 'text-red-500'}`}>{mlScore}% RISK</span>
              <span>SUSPICIOUS (100)</span>
            </div>

            <p className="text-[10px] text-[var(--text-dim)] leading-relaxed">
              {isSafe 
                ? 'Syntactic URL markers correspond safely within normal bounds. Secure validation layers are fully intact.' 
                : 'Scoring threshold breached. Suspicious subdomain, token weight, or protocol indicators classified this URL as highly unsafe.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
