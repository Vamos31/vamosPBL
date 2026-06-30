"use client";

import { useState, useEffect, useRef } from "react";
 
const ORANGE = "#FF4500";
const LIME = "#C8FF00";
const DARK = "#08080F";
const CARD = "#0F101A";
const CARD2 = "#13141F";
const MUTED = "#555670";
const DIM = "#9395A8";
 
function useCountUp(target, duration = 1200, start = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const p = Math.min((ts - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(ease * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return val;
}
 
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}
 
function StatCard({ value, unit, label, color, delay = 0, started }) {
  const count = useCountUp(value, 1000, started);
  return (
    <div style={{
      background: CARD,
      border: `1px solid #1C1D2E`,
      borderRadius: 16,
      padding: "20px 24px",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      opacity: started ? 1 : 0,
      transform: started ? "translateY(0)" : "translateY(20px)",
      transition: `opacity 0.5s ${delay}ms, transform 0.5s ${delay}ms`,
    }}>
      <div style={{ fontSize: 13, color: MUTED, fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase" }}>
        {label}
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
        <span style={{ fontSize: 36, fontWeight: 800, color, lineHeight: 1 }}>
          {count.toLocaleString()}
        </span>
        <span style={{ fontSize: 14, color: DIM, fontWeight: 600 }}>{unit}</span>
      </div>
    </div>
  );
}
 
function FeatureCard({ icon, titleEn, titleJa, desc, accent, delay = 0, visible }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? CARD2 : CARD,
        border: `1px solid ${hovered ? accent + "55" : "#1C1D2E"}`,
        borderRadius: 20,
        padding: "32px 28px",
        cursor: "pointer",
        transition: `all 0.25s ease`,
        transform: visible ? (hovered ? "translateY(-6px)" : "translateY(0)") : "translateY(30px)",
        opacity: visible ? 1 : 0,
        transitionDelay: `${delay}ms`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{
        position: "absolute",
        top: 0, left: 0,
        width: "100%",
        height: 3,
        background: accent,
        transform: hovered ? "scaleX(1)" : "scaleX(0)",
        transformOrigin: "left",
        transition: "transform 0.25s ease",
        borderRadius: "20px 20px 0 0",
      }} />
 
      <div style={{
        width: 52, height: 52,
        borderRadius: 14,
        background: accent + "18",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 24,
        marginBottom: 20,
        border: `1px solid ${accent}30`,
      }}>
        {icon}
      </div>
 
      <div style={{ fontSize: 11, color: accent, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>
        {titleEn}
      </div>
      <div style={{ fontSize: 22, fontWeight: 800, color: "#E8E9F5", marginBottom: 12, lineHeight: 1.2 }}>
        {titleJa}
      </div>
      <div style={{ fontSize: 14, color: DIM, lineHeight: 1.7 }}>
        {desc}
      </div>
 
      <div style={{
        marginTop: 24,
        display: "flex",
        alignItems: "center",
        gap: 6,
        fontSize: 13,
        color: accent,
        fontWeight: 600,
        opacity: hovered ? 1 : 0,
        transform: hovered ? "translateX(0)" : "translateX(-8px)",
        transition: "all 0.2s ease",
      }}>
        記録する <span style={{ fontSize: 16 }}>→</span>
      </div>
    </div>
  );
}
 
function WeeklyBar({ day, pct, active }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flex: 1 }}>
      <div style={{
        width: "100%",
        height: 60,
        background: "#1A1B2E",
        borderRadius: 6,
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
      }}>
        <div style={{
          width: "100%",
          height: `${pct}%`,
          background: active ? ORANGE : "#2A2B40",
          borderRadius: 6,
          transition: "height 1s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }} />
      </div>
      <span style={{ fontSize: 11, color: active ? ORANGE : MUTED, fontWeight: active ? 700 : 400 }}>{day}</span>
    </div>
  );
}
 
const TIPS = [
  "今日の一歩が、未来の自分を作る",
  "限界は、超えるためにある",
  "継続こそが、最強の武器だ",
  "汗は裏切らない",
  "昨日より、今日強く",
];
 
export default function GymLogHome() {
  const [heroRef, heroVisible] = useInView(0.1);
  const [statsRef, statsVisible] = useInView(0.2);
  const [featRef, featVisible] = useInView(0.15);
  const [weekRef, weekVisible] = useInView(0.2);
  const [tipIndex, setTipIndex] = useState(0);
  const [barsAnimated, setBarsAnimated] = useState(false);
 
  useEffect(() => {
    const t = setInterval(() => setTipIndex(i => (i + 1) % TIPS.length), 3000);
    return () => clearInterval(t);
  }, []);
 
  useEffect(() => {
    if (weekVisible) setTimeout(() => setBarsAnimated(true), 200);
  }, [weekVisible]);
 
  const weekData = [
    { day: "月", pct: 75, active: false },
    { day: "火", pct: 90, active: false },
    { day: "水", pct: 0,  active: false },
    { day: "木", pct: 60, active: false },
    { day: "金", pct: 85, active: false },
    { day: "土", pct: 100, active: false },
    { day: "日", pct: 40, active: true },
  ];
 
  return (
    <div style={{
      minHeight: "100vh",
      background: DARK,
      color: "#E8E9F5",
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      overflowX: "hidden",
    }}>
 
      {/* Nav */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: DARK + "EE",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #1C1D2E",
        padding: "0 32px",
        height: 60,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 32, height: 32,
            background: `linear-gradient(135deg, ${ORANGE}, #FF6B35)`,
            borderRadius: 8,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16,
          }}>💪</div>
          <span style={{ fontWeight: 800, fontSize: 16, letterSpacing: "0.05em" }}>GYM LOG</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["トレーニング", "食事", "進捗"].map((t, i) => (
            <a key={i} href="#" style={{
              padding: "6px 14px",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 500,
              color: DIM,
              textDecoration: "none",
              border: "1px solid transparent",
              transition: "all 0.15s",
            }}
            onMouseEnter={e => { e.target.style.color = "#E8E9F5"; e.target.style.background = "#1A1B2E"; }}
            onMouseLeave={e => { e.target.style.color = DIM; e.target.style.background = "transparent"; }}
            >{t}</a>
          ))}
          <a href="/workout" style={{
            padding: "6px 18px",
            borderRadius: 8,
            background: ORANGE,
            color: "#fff",
            fontSize: 13,
            fontWeight: 700,
            textDecoration: "none",
            transition: "opacity 0.15s",
          }}>記録を開始</a>
        </div>
      </nav>
 
      {/* Hero */}
      <section ref={heroRef} style={{
        minHeight: "90vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 32px 60px",
        textAlign: "center",
        position: "relative",
      }}>
        {/* Background decoration */}
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(ellipse 60% 50% at 50% 0%, ${ORANGE}12 0%, transparent 70%)`,
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute",
          bottom: 0, left: 0, right: 0,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${ORANGE}30, transparent)`,
        }} />
 
        {/* Rotating motivational tip */}
        <div style={{
          marginBottom: 32,
          padding: "8px 20px",
          borderRadius: 100,
          background: LIME + "15",
          border: `1px solid ${LIME}40`,
          fontSize: 13,
          color: LIME,
          fontWeight: 600,
          letterSpacing: "0.03em",
          transition: "opacity 0.4s",
          maxWidth: 420,
        }}>
          {TIPS[tipIndex]}
        </div>
 
        <div style={{
          fontSize: 11,
          letterSpacing: "0.2em",
          color: ORANGE,
          fontWeight: 700,
          textTransform: "uppercase",
          marginBottom: 20,
          opacity: heroVisible ? 1 : 0,
          transition: "opacity 0.6s 0.1s",
        }}>
          Track · Improve · Dominate
        </div>
 
        <h1 style={{
          fontSize: "clamp(52px, 8vw, 88px)",
          fontWeight: 900,
          lineHeight: 1,
          margin: "0 0 12px",
          letterSpacing: "-0.03em",
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? "translateY(0)" : "translateY(24px)",
          transition: "all 0.7s 0.15s",
        }}>
          GYM <span style={{ color: ORANGE }}>LOG</span>
        </h1>
 
        <p style={{
          fontSize: "clamp(18px, 3vw, 26px)",
          color: DIM,
          marginBottom: 48,
          fontWeight: 400,
          lineHeight: 1.5,
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.7s 0.25s",
        }}>
          トレーニング・食事・成長を一元管理。<br />
          <span style={{ color: "#E8E9F5", fontWeight: 600 }}>自分史上最高の身体</span>を目指そう。
        </p>
 
        <div style={{
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
          justifyContent: "center",
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? "translateY(0)" : "translateY(16px)",
          transition: "all 0.7s 0.35s",
        }}>
          <a href="/workout" style={{
            padding: "16px 36px",
            borderRadius: 12,
            background: ORANGE,
            color: "#fff",
            fontWeight: 800,
            fontSize: 16,
            textDecoration: "none",
            letterSpacing: "0.02em",
            transition: "transform 0.15s, box-shadow 0.15s",
            boxShadow: `0 0 32px ${ORANGE}50`,
          }}
          onMouseEnter={e => { e.target.style.transform = "scale(1.03)"; e.target.style.boxShadow = `0 0 48px ${ORANGE}70`; }}
          onMouseLeave={e => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = `0 0 32px ${ORANGE}50`; }}
          >
            今すぐ始める →
          </a>
          <a href="/progress" style={{
            padding: "16px 36px",
            borderRadius: 12,
            background: "transparent",
            color: "#E8E9F5",
            fontWeight: 700,
            fontSize: 16,
            textDecoration: "none",
            border: "1px solid #2C2D45",
            transition: "all 0.15s",
          }}
          onMouseEnter={e => { e.target.style.background = "#1A1B2E"; e.target.style.borderColor = "#3C3D55"; }}
          onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = "#2C2D45"; }}
          >
            進捗を見る
          </a>
        </div>
      </section>
 
      {/* Stats strip */}
      <section ref={statsRef} style={{
        maxWidth: 960,
        margin: "0 auto",
        padding: "0 24px 80px",
      }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
          <StatCard value={128} unit="回" label="今月のセッション" color={ORANGE} delay={0} started={statsVisible} />
          <StatCard value={4820} unit="kg" label="今月の総重量" color={LIME} delay={80} started={statsVisible} />
          <StatCard value={21} unit="日" label="連続記録" color="#7B8EFF" delay={160} started={statsVisible} />
          <StatCard value={96} unit="%" label="目標達成率" color="#FF6B9D" delay={240} started={statsVisible} />
        </div>
      </section>
 
      {/* Features */}
      <section ref={featRef} style={{
        maxWidth: 960,
        margin: "0 auto",
        padding: "0 24px 80px",
      }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontSize: 11, color: LIME, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
            Features
          </div>
          <h2 style={{ fontSize: 36, fontWeight: 900, margin: 0, letterSpacing: "-0.02em" }}>
            あなたの成長を支える3つの柱
          </h2>
        </div>
 
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          <FeatureCard
            icon="💪"
            titleEn="Workout Log"
            titleJa="トレーニング記録"
            desc="ベンチプレス・スクワット・デッドリフト。種目ごとに重量・セット・回数を細かく管理。前回の記録と比較して確実に強くなれ。"
            accent={ORANGE}
            delay={0}
            visible={featVisible}
          />
          <FeatureCard
            icon="🥗"
            titleEn="Meal Tracker"
            titleJa="食事管理"
            desc="タンパク質・脂質・炭水化物をグラムレベルで追跡。バルクアップも減量も、食事の精度が体を変える。"
            accent={LIME}
            delay={100}
            visible={featVisible}
          />
          <FeatureCard
            icon="📊"
            titleEn="Progress Analytics"
            titleJa="成長グラフ"
            desc="週・月・年のスパンで成長を可視化。グラフが上がる快感が、次のトレーニングへの最大のモチベーションになる。"
            accent="#7B8EFF"
            delay={200}
            visible={featVisible}
          />
        </div>
      </section>
 
      {/* Weekly tracker preview */}
      <section ref={weekRef} style={{
        maxWidth: 960,
        margin: "0 auto",
        padding: "0 24px 80px",
      }}>
        <div style={{
          background: CARD,
          border: "1px solid #1C1D2E",
          borderRadius: 24,
          padding: "40px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 40,
          alignItems: "center",
          opacity: weekVisible ? 1 : 0,
          transform: weekVisible ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.6s ease",
        }}>
          <div>
            <div style={{ fontSize: 11, color: ORANGE, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
              Today's Session
            </div>
            <h2 style={{ fontSize: 32, fontWeight: 900, margin: "0 0 16px", letterSpacing: "-0.02em" }}>
              今週の記録
            </h2>
            <p style={{ fontSize: 14, color: DIM, lineHeight: 1.7, margin: "0 0 28px" }}>
              毎日の積み重ねが体を変える。<br />
              今日も記録して、昨日の自分を超えよう。
            </p>
 
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { name: "ベンチプレス", sets: "4セット", weight: "80kg", color: ORANGE },
                { name: "スクワット", sets: "3セット", weight: "100kg", color: LIME },
                { name: "デッドリフト", sets: "3セット", weight: "120kg", color: "#7B8EFF" },
              ].map((ex, i) => (
                <div key={i} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "12px 16px",
                  background: CARD2,
                  borderRadius: 12,
                  border: "1px solid #1C1D2E",
                }}>
                  <div style={{ width: 4, height: 36, borderRadius: 4, background: ex.color, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#E8E9F5" }}>{ex.name}</div>
                    <div style={{ fontSize: 12, color: MUTED }}>{ex.sets}</div>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: ex.color }}>{ex.weight}</div>
                </div>
              ))}
            </div>
          </div>
 
          <div>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 12, color: MUTED, marginBottom: 4 }}>今週のアクティビティ</div>
              <div style={{ fontSize: 28, fontWeight: 900 }}>6 / 7 <span style={{ fontSize: 14, color: DIM, fontWeight: 400 }}>日達成</span></div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 80 }}>
              {weekData.map((d, i) => (
                <WeeklyBar key={i} day={d.day} pct={barsAnimated ? d.pct : 0} active={d.active} />
              ))}
            </div>
 
            <div style={{
              marginTop: 28,
              padding: "16px 20px",
              background: DARK,
              borderRadius: 12,
              border: `1px solid ${LIME}30`,
            }}>
              <div style={{ fontSize: 12, color: LIME, fontWeight: 700, marginBottom: 6 }}>🔥 今週のベスト</div>
              <div style={{ fontSize: 13, color: DIM }}>
                デッドリフト <span style={{ color: "#E8E9F5", fontWeight: 700 }}>120kg × 5rep</span> — 自己ベスト更新！
              </div>
            </div>
          </div>
        </div>
      </section>
 
      {/* CTA */}
      <section style={{
        maxWidth: 960,
        margin: "0 auto",
        padding: "0 24px 100px",
      }}>
        <div style={{
          background: `linear-gradient(135deg, ${ORANGE}22 0%, #7B8EFF22 100%)`,
          border: `1px solid ${ORANGE}30`,
          borderRadius: 24,
          padding: "60px 40px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute",
            top: -60, right: -60,
            width: 200, height: 200,
            borderRadius: "50%",
            background: ORANGE + "10",
          }} />
          <div style={{
            position: "absolute",
            bottom: -40, left: -40,
            width: 160, height: 160,
            borderRadius: "50%",
            background: "#7B8EFF10",
          }} />
 
          <div style={{ fontSize: 13, color: LIME, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>
            Build Your Best Self
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, margin: "0 0 16px", letterSpacing: "-0.02em" }}>
            最強の自分は、<br />今日から始まる。
          </h2>
          <p style={{ fontSize: 15, color: DIM, marginBottom: 36, lineHeight: 1.7 }}>
            トレーニング記録・食事管理・成長グラフ。<br />
            すべてが一つのアプリで完結する。
          </p>
 
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/workout" style={{
              padding: "16px 40px",
              borderRadius: 12,
              background: ORANGE,
              color: "#fff",
              fontWeight: 800,
              fontSize: 16,
              textDecoration: "none",
              boxShadow: `0 0 32px ${ORANGE}50`,
              transition: "all 0.15s",
            }}
            onMouseEnter={e => { e.target.style.transform = "scale(1.04)"; }}
            onMouseLeave={e => { e.target.style.transform = "scale(1)"; }}
            >
              📝 トレーニングを記録
            </a>
            <a href="/meal" style={{
              padding: "16px 32px",
              borderRadius: 12,
              background: "transparent",
              color: "#E8E9F5",
              fontWeight: 700,
              fontSize: 16,
              textDecoration: "none",
              border: "1px solid #2C2D45",
              transition: "all 0.15s",
            }}
            onMouseEnter={e => { e.target.style.background = "#1A1B2E"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; }}
            >
              🥗 食事を記録
            </a>
          </div>
        </div>
      </section>
 
      {/* Footer */}
      <footer style={{
        borderTop: "1px solid #1C1D2E",
        padding: "32px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 24, height: 24,
            background: ORANGE,
            borderRadius: 6,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12,
          }}>💪</div>
          <span style={{ fontWeight: 700, fontSize: 13 }}>GYM LOG</span>
        </div>
        <p style={{ fontSize: 12, color: MUTED, margin: 0 }}>
          継続こそ最強。毎日の積み重ねが未来の自分を作る。
        </p>
      </footer>
    </div>
  );
}
