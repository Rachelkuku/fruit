"use client";

import { use, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Copy, LogOut, Check } from "lucide-react";

// Server-Side Rendering을 피하기 위해 next/dynamic 사용 (Phaser는 window 객체 필요)
const GameCanvas = dynamic(() => import("@/components/GameCanvas"), { ssr: false });

export default function RoomPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const unwrappedParams = use(params);
  const roomId = unwrappedParams.id;
  
  const [copied, setCopied] = useState(false);
  const [character, setCharacter] = useState<any>(null);

  useEffect(() => {
    const name = searchParams.get("name");
    const fruit = searchParams.get("fruit");
    
    if (!name || !fruit) {
      // 직접 링크로 접근한 경우 캐릭터 생성 페이지로 이동 (방 ID 전달)
      router.push(`/?room=${roomId}`);
      return;
    }

    setCharacter({
      name,
      fruit,
      glasses: searchParams.get("glasses") || "transparent",
      expression: searchParams.get("expression") || "default",
      color: searchParams.get("color") || "#fff",
    });
  }, [roomId, searchParams, router]);

  const copyInviteLink = () => {
    const link = `${window.location.origin}/?room=${roomId}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLeave = () => {
    router.push("/");
  };

  if (!character) return <div className="min-h-screen bg-[#FDFBF7]" />;

  return (
    <div className="flex flex-col h-screen bg-[#FDFBF7] relative overflow-hidden">
      {/* 상단 오버레이 UI */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-10 pointer-events-none">
        
        <div className="bg-white/80 backdrop-blur-md px-4 py-2 rounded-2xl shadow-sm border border-white/50 pointer-events-auto flex items-center gap-3">
          <div className="bg-pink-100 text-pink-700 px-2 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">Room</div>
          <div className="font-mono text-sm font-semibold">{roomId}</div>
          <div className="w-px h-4 bg-gray-200"></div>
          <button 
            onClick={copyInviteLink}
            className="text-gray-500 hover:text-pink-500 transition-colors flex items-center text-sm font-medium gap-1 uppercase tracking-wider"
          >
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            {copied ? "Copied!" : "Invite"}
          </button>
        </div>

        <button 
          onClick={handleLeave}
          className="bg-white/80 backdrop-blur-md text-red-400 hover:text-red-600 hover:bg-white px-4 py-2 rounded-2xl shadow-sm border border-white/50 pointer-events-auto flex items-center gap-2 font-bold text-sm tracking-widest uppercase transition-all"
        >
          Leave <LogOut className="w-4 h-4" />
        </button>
      </div>

      {/* Phaser 기반 게임 화면 */}
      <div className="flex-1 w-full h-full">
        <GameCanvas roomId={roomId} character={character} />
      </div>
    </div>
  );
}
