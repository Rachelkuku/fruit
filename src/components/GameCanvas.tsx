"use client";

import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { Send } from "lucide-react";

const MAP_W = 1800;
const MAP_H = 1200;

export default function GameCanvas({ roomId, character }: { roomId: string; character: any }) {
  const gameRef = useRef<HTMLDivElement>(null);
  const socketRef = useRef<any>(null);
  const gameRef2 = useRef<any>(null);
  const [chatMessage, setChatMessage] = useState("");

  useEffect(() => {
    if (!gameRef.current || gameRef2.current) return;
    const el = gameRef.current;

    import("phaser").then((Phaser) => {
      if (gameRef2.current) return;

      let playerG: any = null;
      let playerLabel: any = null;
      let playerX = 900;
      let playerY = 600;
      const others: Record<string, { g: any; label: any }> = {};
      const bubbles: Record<string, any> = {};
      let cursors: any;
      let wasd: any;
      let socket: any;

      // ── 캐릭터 비주얼 (설정한 것과 동일하게) ──────────────
      function makeChar(sc: any, char: any, x: number, y: number) {
        const hex = (char.color || "#FFD3B6").replace("#", "");
        const color = parseInt(hex || "FFD3B6", 16);

        const g = sc.add.graphics();
        g.setDepth(5);

        // 동그란 과일 몸통
        g.fillStyle(color, 1);
        g.fillCircle(0, 0, 28);

        // 광택
        g.fillStyle(0xffffff, 0.35);
        g.fillEllipse(-9, -12, 12, 8);

        // 꼭지
        g.fillStyle(0x4CAF50, 1);
        g.fillRect(-3, -31, 6, 10);

        // 눈
        const eyeY = -6;
        const eyeColor = 0x3B2010;
        if (char.expression === "sleepy") {
          // 반쯤 감긴 눈 (아래쪽 반원)
          g.lineStyle(3, eyeColor, 1);
          g.beginPath(); g.arc(-10, eyeY, 7, 0, Math.PI, false); g.strokePath();
          g.beginPath(); g.arc(10, eyeY, 7, 0, Math.PI, false); g.strokePath();
        } else {
          g.fillStyle(eyeColor, 1);
          g.fillCircle(-10, eyeY, 4);
          g.fillCircle(10, eyeY, 4);
          // 눈 반짝임
          g.fillStyle(0xffffff, 0.9);
          g.fillCircle(-8, eyeY - 1.5, 1.5);
          g.fillCircle(12, eyeY - 1.5, 1.5);
        }

        // 입
        const mouthY = 8;
        g.lineStyle(2.5, eyeColor, 0.9);
        if (char.expression === "smile") {
          g.beginPath(); g.arc(0, mouthY, 9, 0.3, Math.PI - 0.3, false); g.strokePath();
        } else if (char.expression === "sleepy") {
          g.beginPath(); g.moveTo(-5, mouthY+2); g.lineTo(5, mouthY+2); g.strokePath();
        } else if (char.expression === "blank") {
          g.beginPath(); g.moveTo(-7, mouthY); g.lineTo(7, mouthY); g.strokePath();
        } else {
          // default: 살짝 미소
          g.beginPath(); g.arc(0, mouthY - 1, 6, 0.5, Math.PI - 0.5, false); g.strokePath();
        }

        // 안경 (Graphics)
        const gl = sc.add.graphics();
        gl.setDepth(7);
        if (char.glasses && char.glasses !== "transparent") {
          const lx = -13, rx = 13, ey = -2;
          switch (char.glasses) {
            case "round":
              gl.lineStyle(2.5, 0xDC2626, 1);
              gl.strokeCircle(lx, ey, 11.5); gl.strokeCircle(rx, ey, 11.5);
              gl.beginPath(); gl.moveTo(lx+11.5, ey); gl.lineTo(rx-11.5, ey); gl.strokePath(); break;
            case "geek":
              gl.lineStyle(2.5, 0x111111, 1);
              gl.strokeRoundedRect(lx-12, ey-10, 24, 20, 3);
              gl.strokeRoundedRect(rx-12, ey-10, 24, 20, 3);
              gl.beginPath(); gl.moveTo(lx+12, ey); gl.lineTo(rx-12, ey); gl.strokePath(); break;
            case "black":
              gl.fillStyle(0x111111, 0.9);
              gl.fillRoundedRect(lx-12, ey-10, 24, 20, 3);
              gl.fillRoundedRect(rx-12, ey-10, 24, 20, 3);
              gl.lineStyle(1, 0, 1); gl.beginPath(); gl.moveTo(lx+12, ey); gl.lineTo(rx-12, ey); gl.strokePath(); break;
            case "oversize":
              gl.lineStyle(2.5, 0xF472B6, 1);
              gl.strokeRoundedRect(lx-14, ey-12, 28, 26, 6);
              gl.strokeRoundedRect(rx-14, ey-12, 28, 26, 6);
              gl.beginPath(); gl.moveTo(lx+14, ey); gl.lineTo(rx-14, ey); gl.strokePath(); break;
            case "half_rim":
              gl.lineStyle(2.5, 0x1E3A8A, 1);
              gl.beginPath(); gl.arc(lx, ey+2, 11.5, Math.PI, 0, false); gl.strokePath();
              gl.beginPath(); gl.arc(rx, ey+2, 11.5, Math.PI, 0, false); gl.strokePath();
              gl.beginPath(); gl.moveTo(lx+11.5, ey-4); gl.lineTo(rx-11.5, ey-4); gl.strokePath(); break;
            case "tinted":
              gl.fillStyle(0xEAB308, 0.4);
              gl.fillRoundedRect(lx-12, ey-10, 24, 20, 6);
              gl.fillRoundedRect(rx-12, ey-10, 24, 20, 6);
              gl.lineStyle(1.5, 0xB45309, 0.9);
              gl.strokeRoundedRect(lx-12, ey-10, 24, 20, 6);
              gl.strokeRoundedRect(rx-12, ey-10, 24, 20, 6);
              gl.beginPath(); gl.moveTo(lx+12, ey); gl.lineTo(rx-12, ey); gl.strokePath(); break;
            case "vintage":
              gl.lineStyle(2.5, 0x7E22CE, 1);
              gl.strokeEllipse(lx, ey, 24, 20); gl.strokeEllipse(rx, ey, 24, 20);
              gl.beginPath(); gl.moveTo(lx+12, ey); gl.lineTo(rx-12, ey); gl.strokePath(); break;
          }
        }

        // 이름표
        const label = sc.add.text(0, 38, char.name || "과일", {
          fontSize: "11px", color: "#333333", fontStyle: "bold",
          backgroundColor: "#ffffffcc", padding: { x: 5, y: 2 },
        }).setOrigin(0.5).setDepth(6);

        // 컨테이너로 묶기
        const container = sc.add.container(x, y, [g, gl, label]);
        container.setDepth(5);
        return container;
      }

      // ── 나무 ──────────────────────────────────────────────
      function drawTree(g: any, x: number, y: number, s = 1) {
        g.fillStyle(0x8B6340, 1); g.fillRect(x-s*5, y, s*10, s*22);
        g.fillStyle(0x4CAF50, 1); g.fillCircle(x, y-s*28, s*30);
        g.fillStyle(0x66BB6A, 0.6);
        g.fillCircle(x-s*18, y-s*14, s*20);
        g.fillCircle(x+s*18, y-s*14, s*20);
        g.fillStyle(0x388E3C, 0.45); g.fillCircle(x, y-s*48, s*18);
      }

      // ── 맵 ───────────────────────────────────────────────
      function drawMap(sc: any) {
        const g = sc.add.graphics();
        g.setDepth(0);
        g.fillStyle(0xC8DFA0, 1); g.fillRect(0, 0, MAP_W, MAP_H);
        g.fillStyle(0xB8CF90, 0.5);
        for (let x=0;x<MAP_W;x+=80) for (let y=0;y<MAP_H;y+=80) g.fillRect(x,y,40,40);
        g.fillStyle(0xC8A870, 0.7);
        g.fillRect(MAP_W/2-35, 0, 70, MAP_H);
        g.fillRect(0, MAP_H/2-35, MAP_W, 70);
        g.lineStyle(8, 0x8B6340, 1); g.strokeRect(8,8,MAP_W-16,MAP_H-16);

        [[130,130,1.1],[280,100,0.9],[100,300,1.0],[420,150,0.8],
         [MAP_W-130,130,1.0],[MAP_W-280,90,1.1],[MAP_W-100,300,0.9],
         [130,MAP_H-130,0.9],[280,MAP_H-100,1.0],[100,MAP_H-300,1.1],
         [MAP_W-130,MAP_H-130,1.0],[200,560,0.75],[MAP_W-200,560,0.75],
         [700,180,0.7],[MAP_W-700,180,0.7]].forEach(([x,y,s])=>drawTree(g,x,y,s));

        g.fillStyle(0x7EC8E3,0.85); g.fillEllipse(260,MAP_H-220,200,130);
        g.fillStyle(0xA8D8EA,0.5); g.fillEllipse(255,MAP_H-225,150,90);
        g.lineStyle(2,0x5BA8C9,0.7); g.strokeEllipse(260,MAP_H-220,200,130);
        g.fillStyle(0x7EC8E3,0.85); g.fillEllipse(MAP_W-260,220,180,120);
        g.fillStyle(0xA8D8EA,0.5); g.fillEllipse(MAP_W-255,215,130,85);
        g.lineStyle(2,0x5BA8C9,0.7); g.strokeEllipse(MAP_W-260,220,180,120);

        const fcol=[0xFF69B4,0xFFD700,0xFF6347,0x9370DB];
        [[MAP_W/2+100,MAP_H/2+100],[MAP_W/2-100,MAP_H/2-100],
         [MAP_W/2+100,MAP_H/2-100],[MAP_W/2-100,MAP_H/2+100]].forEach(([fx,fy],i)=>{
          for(let a=0;a<6;a++){
            const ang=(a/6)*Math.PI*2;
            g.fillStyle(fcol[i],0.85); g.fillCircle(fx+Math.cos(ang)*11,fy+Math.sin(ang)*11,7);
          }
          g.fillStyle(0xFFFF88,1); g.fillCircle(fx,fy,6);
        });
      }

      // ── 말풍선 ────────────────────────────────────────────
      function showBubble(sc: any, userId: string, text: string) {
        bubbles[userId]?.destroy(); delete bubbles[userId];
        const src = userId === socket.id
          ? { x: playerX, y: playerY }
          : others[userId]?.g;
        if (!src) return;
        const textObj = sc.add.text(0, 0, text, {
          fontFamily:"sans-serif", fontSize:"13px", color:"#1A1A1A", padding:{x:12,y:8},
        }).setOrigin(0.5);
        const b = textObj.getBounds();
        const bg = sc.add.graphics();
        bg.fillStyle(0xffffff,0.96); bg.fillRoundedRect(b.x-2,b.y-2,b.width+4,b.height+4,12);
        bg.lineStyle(1,0xdddddd,1); bg.strokeRoundedRect(b.x-2,b.y-2,b.width+4,b.height+4,12);
        const bub = sc.add.container(src.x, src.y-60, [bg,textObj]);
        bub.setDepth(10); bub.setScale(0);
        sc.tweens.add({targets:bub,scale:1,duration:200,ease:"Back.out"});
        bubbles[userId] = bub;
        sc.time.delayedCall(4000,()=>{
          sc.tweens.add({targets:bub,alpha:0,y:bub.y-10,duration:200,
            onComplete:()=>{ bub.destroy(); delete bubbles[userId]; }});
        });
      }

      // ── Phaser Scene ──────────────────────────────────────
      function preload(this: any) {}

      function create(this: any) {
        const sc = this;
        sc.cameras.main.setBounds(0, 0, MAP_W, MAP_H);
        drawMap(sc);

        cursors = sc.input.keyboard.createCursorKeys();
        wasd = sc.input.keyboard.addKeys({ up:"W", left:"A", down:"S", right:"D" });

        // 소켓 연결 (scene 안에서)
        socket = io("http://localhost:3001");
        socketRef.current = socket;

        socket.on("connect", () => {
          socket.emit("user_join", { roomId, character });
        });

        socket.on("room_state", (state: any) => {
          state.users.forEach((u: any) => {
            const pos = state.positions[u.id] || { x:900, y:600 };
            if (u.id === socket.id) {
              playerX = pos.x; playerY = pos.y;
              playerG = makeChar(sc, character, playerX, playerY);
              sc.cameras.main.startFollow(playerG, true, 0.1, 0.1);
            } else {
              others[u.id] = { g: makeChar(sc, u, pos.x, pos.y), label: null };
            }
          });
        });

        socket.on("user_joined", (d: any) => {
          if (!others[d.id])
            others[d.id] = { g: makeChar(sc, d.character, d.position.x, d.position.y), label: null };
        });

        socket.on("user_moved", (d: any) => {
          const o = others[d.id];
          if (o) sc.tweens.add({ targets: o.g, x: d.position.x, y: d.position.y, duration: 80 });
        });

        socket.on("user_leave", (d: any) => {
          others[d.id]?.g.destroy(); delete others[d.id];
          bubbles[d.id]?.destroy(); delete bubbles[d.id];
        });

        socket.on("chat_message", (m: any) => showBubble(sc, m.userId, m.message));
      }

      function update(this: any) {
        if (!playerG) return;

        const spd = 4;
        let dx = 0, dy = 0;
        if (cursors.left.isDown  || wasd.left.isDown)  dx = -spd;
        if (cursors.right.isDown || wasd.right.isDown) dx = spd;
        if (cursors.up.isDown    || wasd.up.isDown)    dy = -spd;
        if (cursors.down.isDown  || wasd.down.isDown)  dy = spd;

        if (dx || dy) {
          playerX = Math.max(40, Math.min(MAP_W-40, playerX + dx));
          playerY = Math.max(40, Math.min(MAP_H-40, playerY + dy));
          playerG.setPosition(playerX, playerY);
          socket?.emit("user_move", { x: Math.round(playerX), y: Math.round(playerY) });
        }

        // 말풍선 위치 동기화
        Object.keys(bubbles).forEach(uid => {
          const bub = bubbles[uid];
          if (!bub) return;
          if (uid === socket?.id) { bub.x = playerX; bub.y = playerY - 60; }
          else if (others[uid]) { bub.x = others[uid].g.x; bub.y = others[uid].g.y - 60; }
        });
      }

      const game = new Phaser.Game({
        type: Phaser.AUTO,
        parent: el,
        width: window.innerWidth,
        height: window.innerHeight,
        backgroundColor: "#C8DFA0",
        scene: { preload, create, update },
      });
      gameRef2.current = game;

      const onResize = () => game.scale.resize(window.innerWidth, window.innerHeight);
      window.addEventListener("resize", onResize);
      game.events.once("destroy", () => window.removeEventListener("resize", onResize));

    }).catch(console.error);

    return () => {
      socketRef.current?.disconnect();
      if (gameRef2.current) { gameRef2.current.destroy(true); gameRef2.current = null; }
    };
  }, []);

  const sendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = chatMessage.trim();
    if (!msg || !socketRef.current) return;
    socketRef.current.emit("user_chat", { message: msg });
    setChatMessage("");
  };

  return (
    <div className="w-full h-full relative">
      <div ref={gameRef} className="w-full h-full" />
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-lg px-4 pointer-events-none">
        <form onSubmit={sendChat}
          className="bg-white/90 backdrop-blur-md p-2 rounded-2xl shadow-xl border border-white flex items-center gap-2 pointer-events-auto"
        >
          <input type="text" value={chatMessage}
            onChange={(e) => setChatMessage(e.target.value)}
            placeholder="동료 과일들에게 인사해보세요!"
            className="flex-1 bg-transparent px-4 py-2 focus:outline-none text-gray-700 font-medium placeholder-gray-400"
            maxLength={100}
          />
          <button type="submit"
            className="bg-gradient-to-r from-orange-400 to-pink-500 text-white p-3 rounded-xl shadow-md active:scale-95"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
