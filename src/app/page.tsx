"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Palette, Sparkles, User, LogIn } from "lucide-react";

const FRUITS = ["banana", "grape", "strawberry", "apple", "peach", "orange", "kiwi", "cherry"] as const;
const GLASSES = ["geek", "round", "black", "oversize", "tinted", "vintage"] as const;
const EXPRESSIONS = ["default", "smile", "sleepy", "blank"] as const;

type FruitType = typeof FRUITS[number];
type GlassType = typeof GLASSES[number];
type Expression = typeof EXPRESSIONS[number];

const FRUIT_COLORS: Record<FruitType, string> = {
  banana: "#FFE66D",
  grape: "#D7B4F3",
  strawberry: "#FFB3BA",
  apple: "#FFDFBA",
  peach: "#FFD3B6",
  orange: "#FFDFA6",
  kiwi: "#E2F0CB",
  cherry: "#FF9AA2",
};

const DEFAULT_NICKNAME = "과일";

// Avatar Face layout
const lx = 32; const rx = 68; const ey = 55;

function FruitBody({ fruit, color }: { fruit: FruitType; color: string }) {
  const commonBg = <circle cx="50" cy="50" r="45" fill="currentColor" />;
  let shape = commonBg;

  if (fruit === 'apple') {
    shape = (
      <>
        <path d="M 50 12 Q 80 5 90 40 Q 95 85 60 90 Q 50 95 40 90 Q 5 85 10 40 Q 20 5 50 12 Z" fill="currentColor" />
        <path d="M50 8 Q60 -5 70 10 Q60 15 50 8Z" fill="#86EFAC" />
        <path d="M52 15 Q50 5 48 0" stroke="#78350F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </>
    );
  } else if (fruit === 'strawberry') {
    shape = (
      <>
        <path d="M 50 95 Q 15 90 10 40 Q 10 10 35 15 Q 50 20 50 25 Q 50 20 65 15 Q 90 10 90 40 Q 85 90 50 95 Z" fill="currentColor" />
        <circle cx="25" cy="40" r="2.5" fill="#FECACA" opacity="0.8" />
        <circle cx="75" cy="40" r="2.5" fill="#FECACA" opacity="0.8" />
        <circle cx="50" cy="25" r="2.5" fill="#FECACA" opacity="0.8" />
        <circle cx="15" cy="65" r="2.5" fill="#FECACA" opacity="0.8" />
        <circle cx="85" cy="65" r="2.5" fill="#FECACA" opacity="0.8" />
        <circle cx="35" cy="75" r="2.5" fill="#FECACA" opacity="0.8" />
        <circle cx="65" cy="75" r="2.5" fill="#FECACA" opacity="0.8" />
        <circle cx="50" cy="85" r="2.5" fill="#FECACA" opacity="0.8" />
        <path d="M30 15 Q50 25 70 15 Q60 5 50 15 Q40 5 30 15Z" fill="#86EFAC" />
      </>
    );
  } else if (fruit === 'peach') {
    shape = (
      <>
        <path d="M 50 90 Q 10 80 10 40 Q 10 5 35 15 Q 50 25 50 30 Q 50 25 65 15 Q 90 5 90 40 Q 90 80 50 90 Z" fill="currentColor" />
        <path d="M50 5 Q50 30 45 40" stroke="#FDA4AF" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.5" />
        <path d="M48 5 Q38 -5 30 5 Q40 10 48 5Z" fill="#86EFAC" />
      </>
    );
  } else if (fruit === 'grape') {
    shape = (
      <>
        <circle cx="30" cy="25" r="23" fill="currentColor" opacity="0.95" />
        <circle cx="70" cy="25" r="23" fill="currentColor" opacity="0.95" />
        <circle cx="18" cy="55" r="22" fill="currentColor" opacity="0.95" />
        <circle cx="82" cy="55" r="22" fill="currentColor" opacity="0.95" />
        <circle cx="35" cy="75" r="20" fill="currentColor" opacity="0.95" />
        <circle cx="65" cy="75" r="20" fill="currentColor" opacity="0.95" />
        <circle cx="50" cy="48" r="32" fill="currentColor" /> 
        <path d="M52 15 Q50 5 45 -5" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    );
  } else if (fruit === 'banana') {
    shape = (
      <>
        <path d="M 20 90 Q 50 110 80 90 Q 95 60 80 15 Q 50 35 20 15 Q 5 60 20 90 Z" fill="currentColor" />
        <path d="M 20 15 L 26 12 L 32 17 Z" fill="#D97706" />
        <path d="M 80 15 L 74 12 L 68 17 Z" fill="#D97706" />
        <path d="M 50 35 Q 50 70 50 95" stroke="#FBBF24" strokeWidth="2" fill="none" opacity="0.7" />
      </>
    );
  } else if (fruit === 'kiwi') {
    shape = (
      <>
        <ellipse cx="50" cy="50" rx="42" ry="46" fill="#A16207" opacity="0.2" />
        <ellipse cx="50" cy="50" rx="35" ry="38" fill="currentColor" />
        <ellipse cx="50" cy="50" rx="15" ry="18" fill="#FEF08A" opacity="0.6" />
        <circle cx="50" cy="25" r="2" fill="#4B5563" />
        <circle cx="75" cy="50" r="2" fill="#4B5563" />
        <circle cx="25" cy="50" r="2" fill="#4B5563" />
        <circle cx="50" cy="75" r="2" fill="#4B5563" />
      </>
    );
  } else if (fruit === 'orange') {
    shape = (
      <>
        {commonBg}
        <circle cx="25" cy="25" r="2.5" fill="#FDBA74" opacity="0.6" />
        <circle cx="82" cy="38" r="2.5" fill="#FDBA74" opacity="0.6" />
        <circle cx="70" cy="80" r="2.5" fill="#FDBA74" opacity="0.6" />
        <circle cx="20" cy="70" r="2.5" fill="#FDBA74" opacity="0.6" />
        <path d="M50 5 Q60 0 70 15 Q55 15 50 5Z" fill="#86EFAC" />
      </>
    );
  } else if (fruit === 'cherry') {
    shape = (
      <>
        {commonBg}
        <path d="M52 5 Q60 -20 80 -10 Q50 -10 52 5Z" fill="#86EFAC" />
        <path d="M50 5 Q60 -20 80 -15" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    );
  }

  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-md transition-colors duration-500 pointer-events-none z-0" style={{ color }}>
      {shape}
    </svg>
  );
}

function ExpressionOverlay({ type }: { type: Expression }) {
  if (type === 'sleepy') {
    return (
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-sm pointer-events-none text-[#2e1e0e] z-10">
        <path d={`M${lx-9} ${ey-1} Q${lx} ${ey+4} ${lx+9} ${ey-1}`} fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
        <path d={`M${rx-9} ${ey-1} Q${rx} ${ey+4} ${rx+9} ${ey-1}`} fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
        <path d={`M46 ${ey+15} Q50 ${ey+18} 54 ${ey+15}`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  
  const mouth = type === 'blank' ? 
    <line x1="45" y1={ey+15} x2="55" y2={ey+15} stroke="currentColor" strokeWidth="3" strokeLinecap="round" /> :
    type === 'smile' ?
    <path d={`M43 ${ey+13} Q50 ${ey+24} 57 ${ey+13}`} fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" /> :
    <line x1="47" y1={ey+14} x2="53" y2={ey+14} stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />; 

  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)] pointer-events-none text-[#2e1e0e] z-10">
      {/* Blush */}
      <ellipse cx={lx-12} cy={ey+5} rx="6" ry="3" fill="#FDA4AF" opacity="0.6" filter="blur(1px)" />
      <ellipse cx={rx+12} cy={ey+5} rx="6" ry="3" fill="#FDA4AF" opacity="0.6" filter="blur(1px)" />

      {/* Eyebrows */}
      <path d={`M${lx-6} ${ey-14} Q${lx} ${ey-15} ${lx+6} ${ey-13}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d={`M${rx-6} ${ey-13} Q${rx} ${ey-15} ${rx+6} ${ey-14}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />

      {/* Left Eye - Round and cute anime core */}
      <circle cx={lx} cy={ey} r="11" fill="currentColor" />
      <circle cx={lx-3} cy={ey-4} r="4" fill="white" />
      <circle cx={lx+4} cy={ey-2} r="1.5" fill="white" />
      <circle cx={lx+2} cy={ey+4} r="2.5" fill="white" opacity="0.8" />
      <circle cx={lx-3} cy={ey+3} r="1" fill="white" opacity="0.6" />
      
      {/* Right Eye */}
      <circle cx={rx} cy={ey} r="11" fill="currentColor" />
      <circle cx={rx-3} cy={ey-4} r="4" fill="white" />
      <circle cx={rx+4} cy={ey-2} r="1.5" fill="white" />
      <circle cx={rx+2} cy={ey+4} r="2.5" fill="white" opacity="0.8" />
      <circle cx={rx-3} cy={ey+3} r="1" fill="white" opacity="0.6" />

      {mouth}
    </svg>
  );
}

function GlassesOverlay({ type }: { type: GlassType }) {
  const baseClass = "absolute inset-0 w-full h-full pointer-events-none drop-shadow-md z-20";
  const lensWidth = 28;
  const lensHeight = 25;
  const lensR = 14.5; // Slightly larger than r=11 eye 

  if (type === 'round') {
    return (
      <svg viewBox="0 0 100 100" className={`${baseClass} text-red-600`}>
        <circle cx={lx} cy={ey} r={lensR} fill="none" stroke="currentColor" strokeWidth="4.5"/>
        <circle cx={rx} cy={ey} r={lensR} fill="none" stroke="currentColor" strokeWidth="4.5"/>
        <path d={`M${lx+lensR} ${ey} Q50 ${ey-4} ${rx-lensR} ${ey}`} fill="none" stroke="currentColor" strokeWidth="3.5"/>
      </svg>
    );
  }
  if (type === 'geek') {
    return (
      <svg viewBox="0 0 100 100" className={`${baseClass} text-black`}>
        <rect x={lx-lensWidth/2} y={ey-lensHeight/2} width={lensWidth} height={lensHeight} rx="5" fill="none" stroke="currentColor" strokeWidth="5"/>
        <rect x={rx-lensWidth/2} y={ey-lensHeight/2} width={lensWidth} height={lensHeight} rx="5" fill="none" stroke="currentColor" strokeWidth="5"/>
        <line x1={lx+lensWidth/2} y1={ey-2} x2={rx-lensWidth/2} y2={ey-2} stroke="currentColor" strokeWidth="5"/>
      </svg>
    );
  }
  if (type === 'black') {
    return (
      <svg viewBox="0 0 100 100" className={`${baseClass} text-gray-900`}>
        <rect x={lx-lensWidth/2} y={ey-lensHeight/2} width={lensWidth} height={lensHeight} rx="5" fill="currentColor"/>
        <rect x={rx-lensWidth/2} y={ey-lensHeight/2} width={lensWidth} height={lensHeight} rx="5" fill="currentColor"/>
        <line x1={lx+lensWidth/2} y1={ey-4} x2={rx-lensWidth/2} y2={ey-4} stroke="currentColor" strokeWidth="5"/>
      </svg>
    );
  }
  if (type === 'oversize') {
    return (
      <svg viewBox="0 0 100 100" className={`${baseClass} text-pink-400`}>
        <rect x={lx-lensWidth/2 - 2} y={ey-lensHeight/2 - 5} width={lensWidth+4} height={lensHeight+10} rx="8" fill="none" stroke="currentColor" strokeWidth="4.5"/>
        <rect x={rx-lensWidth/2 - 2} y={ey-lensHeight/2 - 5} width={lensWidth+4} height={lensHeight+10} rx="8" fill="none" stroke="currentColor" strokeWidth="4.5"/>
        <line x1={lx+lensWidth/2+2} y1={ey} x2={rx-lensWidth/2-2} y2={ey} stroke="currentColor" strokeWidth="3.5"/>
      </svg>
    );
  }
  if (type === 'tinted') {
    return (
      <svg viewBox="0 0 100 100" className={`${baseClass} text-yellow-500`}>
        <rect x={lx-lensWidth/2+1} y={ey-lensHeight/2+1} width={lensWidth-2} height={lensHeight-2} rx="8" fill="currentColor" fillOpacity="0.5" stroke="#B45309" strokeWidth="2.5"/>
        <rect x={rx-lensWidth/2+1} y={ey-lensHeight/2+1} width={lensWidth-2} height={lensHeight-2} rx="8" fill="currentColor" fillOpacity="0.5" stroke="#B45309" strokeWidth="2.5"/>
        <line x1={lx+lensWidth/2-1} y1={ey-2} x2={rx-lensWidth/2+1} y2={ey-2} stroke="#B45309" strokeWidth="3.5"/>
      </svg>
    );
  }
  if (type === 'vintage') {
    const vW = 34; const vH = 30; // 렌즈 확대
    return (
      <svg viewBox="0 0 100 100" className={`${baseClass} text-purple-700`}>
        <path d={`M${lx-vW/2} ${ey+4} L${lx+vW/2} ${ey-vH/2} L${lx+vW/2} ${ey+vH/2} Z`} fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round"/>
        <path d={`M${rx+vW/2} ${ey+4} L${rx-vW/2} ${ey-vH/2} L${rx-vW/2} ${ey+vH/2} Z`} fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round"/>
        <line x1={lx+vW/2} y1={ey} x2={rx-vW/2} y2={ey} stroke="currentColor" strokeWidth="3.5"/>
      </svg>
    );
  }
  return null;
}

function CharacterCreator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const inviteRoomId = searchParams.get("room");

  const [nickname, setNickname] = useState("");
  const [fruit, setFruit] = useState<FruitType>("peach");
  const [glasses, setGlasses] = useState<GlassType>("round");
  const [expression, setExpression] = useState<Expression>("smile");

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = nickname.trim() || DEFAULT_NICKNAME;
    const roomId = inviteRoomId || Math.random().toString(36).substring(2, 8);
    
    const params = new URLSearchParams({
      name: finalName,
      fruit,
      glasses,
      expression,
      color: FRUIT_COLORS[fruit],
    });

    router.push(`/room/${roomId}?${params.toString()}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#FDFBF7]">
      <div className="absolute w-[500px] h-[500px] bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 top-[-100px] left-[-100px] animate-pulse"></div>
      <div className="absolute w-[400px] h-[400px] bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 bottom-[-50px] right-[-50px] animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-md w-full bg-white/60 backdrop-blur-xl border border-white/80 shadow-2xl rounded-[2rem] p-8 relative z-10">
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500 mb-2 drop-shadow-sm">
            Fruit Office
          </h1>
          <p className="text-sm text-gray-500 font-medium">나만의 과일을 커스텀하고 플레이스페이스에 참여하세요!</p>
          {inviteRoomId && (
            <div className="mt-3 inline-flex items-center px-4 py-1.5 rounded-full bg-green-100 border border-green-200 text-green-700 text-xs font-bold shadow-sm">
              <LogIn className="w-3 h-3 mr-1.5" />
              초대받은 방 입장 대기 중
            </div>
          )}
        </div>

        <form onSubmit={handleJoin} className="space-y-6">
          <div className="flex justify-center mb-6">
            <div className="relative w-40 h-40 group hover:scale-105 transition-transform duration-300">
              <div 
                className="absolute inset-0 rounded-full shadow-[inset_0_-10px_20px_rgba(0,0,0,0.1),_0_10px_20px_rgba(0,0,0,0.05)] transition-colors duration-500 will-change-auto"
                style={{ backgroundColor: FRUIT_COLORS[fruit] }}
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-green-400 rounded-full blur-[2px] opacity-60"></div>
                <ExpressionOverlay type={expression} />
                <GlassesOverlay type={glasses} />
              </div>
              <Sparkles className="absolute -top-2 -right-4 w-8 h-8 text-yellow-400 rotate-12 drop-shadow-sm opacity-80" />
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-gray-400" /> Nickname
              </label>
              <input
                type="text"
                placeholder={DEFAULT_NICKNAME}
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                maxLength={10}
                className="w-full px-5 py-3.5 rounded-2xl bg-white/80 border border-white focus:outline-none focus:ring-4 focus:ring-pink-100 transition-all shadow-sm text-gray-800 font-bold"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Palette className="w-3.5 h-3.5 text-gray-400" /> Fruit Color
                </label>
                <div className="relative">
                  <select
                    value={fruit}
                    onChange={(e) => setFruit(e.target.value as FruitType)}
                    className="w-full pl-5 pr-10 py-3.5 rounded-2xl bg-white/80 border border-white focus:outline-none focus:ring-4 focus:ring-pink-100 transition-all shadow-sm appearance-none cursor-pointer font-semibold text-gray-700"
                  >
                    {FRUITS.map(f => <option key={f} value={f}>{f.charAt(0).toUpperCase() + f.slice(1)}</option>)}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border border-gray-200 shadow-sm" style={{ backgroundColor: FRUIT_COLORS[fruit] }}></div>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
                  Glasses
                </label>
                <select
                  value={glasses}
                  onChange={(e) => setGlasses(e.target.value as GlassType)}
                  className="w-full px-5 py-3.5 rounded-2xl bg-white/80 border border-white focus:outline-none focus:ring-4 focus:ring-pink-100 transition-all shadow-sm appearance-none cursor-pointer font-semibold text-gray-700"
                >
                  {GLASSES.map(g => <option key={g} value={g}>{g.replace('_', ' ').charAt(0).toUpperCase() + g.replace('_', ' ').slice(1)}</option>)}
                </select>
              </div>

              <div className="col-span-2 mt-1">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 block">
                  Expression
                </label>
                <div className="flex gap-2">
                  {EXPRESSIONS.map(expr => (
                    <button
                      key={expr}
                      type="button"
                      onClick={() => setExpression(expr)}
                      className={`flex-1 py-3 text-sm rounded-2xl font-bold flex flex-col items-center justify-center gap-1 transition-all ${
                        expression === expr 
                          ? 'bg-gray-800 text-white shadow-lg transform scale-105 border border-gray-700' 
                          : 'bg-white/80 text-gray-500 border border-white shadow-sm hover:bg-white hover:scale-105'
                      }`}
                    >
                      <span className="text-lg leading-none">{expr === 'smile' ? '^◡^' : expr === 'sleepy' ? '- Ⱉ -' : expr === 'blank' ? '• Ⱉ •' : '• ◡ •'}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-6 py-4 px-6 bg-[#333] hover:bg-black text-white font-extrabold text-lg rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] transform transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2"
          >
            {inviteRoomId ? "Join Workspace" : "Start Office"}
            <LogIn className="w-5 h-5 ml-1" />
          </button>
        </form>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-pink-200 border-t-pink-500"></div>
      </div>
    }>
      <CharacterCreator />
    </Suspense>
  );
}
