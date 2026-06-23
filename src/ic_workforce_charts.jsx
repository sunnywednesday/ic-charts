import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend, ScatterChart, Scatter, ZAxis, Cell,
  ComposedChart, Area
} from "recharts";

const data = [
  { grade: "GS-6 & Below", headcount: 500, avgAge: 25, avgYOS: 5, category: "GS" },
  { grade: "GS 7-10", headcount: 7200, avgAge: 35, avgYOS: 7, category: "GS" },
  { grade: "GS 11-12", headcount: 19000, avgAge: 37, avgYOS: 8, category: "GS" },
  { grade: "GS 13-14", headcount: 29500, avgAge: 45, avgYOS: 14, category: "GS" },
  { grade: "GS-15", headcount: 8300, avgAge: 50, avgYOS: 13, category: "GS" },
  { grade: "Payband 1", headcount: 300, avgAge: 40, avgYOS: 10, category: "PB" },
  { grade: "Payband 2", headcount: 800, avgAge: 37, avgYOS: 5, category: "PB" },
  { grade: "Payband 3", headcount: 4300, avgAge: 43, avgYOS: 10, category: "PB" },
  { grade: "Payband 4", headcount: 5000, avgAge: 47, avgYOS: 12, category: "PB" },
  { grade: "Payband 5", headcount: 2100, avgAge: 52, avgYOS: 14, category: "PB" },
  { grade: "SES", headcount: 2100, avgAge: 52, avgYOS: 20, category: "SES" },
];

const totalWorkforce = data.reduce((s, d) => s + d.headcount, 0);

const COLORS = {
  bg: "#0a0f1a",
  card: "#111827",
  cardBorder: "#1e293b",
  accent1: "#3b82f6",
  accent2: "#f59e0b",
  accent3: "#10b981",
  textPrimary: "#e2e8f0",
  textSecondary: "#94a3b8",
  textMuted: "#64748b",
  grid: "#1e293b",
  tooltipBg: "#1e293b",
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: COLORS.tooltipBg,
      border: `1px solid ${COLORS.cardBorder}`,
      padding: "10px 14px",
      borderRadius: 6,
      fontSize: 13,
      fontFamily: "'IBM Plex Mono', monospace",
    }}>
      <div style={{ color: COLORS.textPrimary, fontWeight: 600, marginBottom: 6 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, marginBottom: 2 }}>
          {p.name}: <span style={{ fontWeight: 600 }}>{typeof p.value === 'number' ? p.value.toLocaleString() : p.value}</span>
        </div>
      ))}
    </div>
  );
};

const ChartCard = ({ title, subtitle, children, number }) => (
  <div style={{
    background: COLORS.card,
    border: `1px solid ${COLORS.cardBorder}`,
    borderRadius: 8,
    padding: "28px 24px 20px",
    marginBottom: 24,
    position: "relative",
  }}>
    <div style={{
      position: "absolute",
      top: 12,
      right: 16,
      fontSize: 64,
      fontWeight: 800,
      color: COLORS.cardBorder,
      fontFamily: "'IBM Plex Mono', monospace",
      lineHeight: 1,
      userSelect: "none",
    }}>{number}</div>
    <div style={{ marginBottom: 20 }}>
      <h2 style={{
        fontSize: 17,
        fontWeight: 700,
        color: COLORS.textPrimary,
        margin: 0,
        fontFamily: "'IBM Plex Sans', sans-serif",
        letterSpacing: "-0.01em",
      }}>{title}</h2>
      <p style={{
        fontSize: 12,
        color: COLORS.textMuted,
        margin: "4px 0 0",
        fontFamily: "'IBM Plex Mono', monospace",
      }}>{subtitle}</p>
    </div>
    {children}
  </div>
);

const barColors = data.map(d =>
  d.category === "GS" ? COLORS.accent1 :
  d.category === "PB" ? COLORS.accent3 :
  COLORS.accent2
);

export default function ICWorkforceCharts() {
  const [activeChart, setActiveChart] = useState(null);

  return (
    <div style={{
      background: COLORS.bg,
      minHeight: "100vh",
      padding: "32px 24px",
      fontFamily: "'IBM Plex Sans', sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&family=IBM+Plex+Sans:wght@400;600;700&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div style={{
            fontSize: 11,
            fontFamily: "'IBM Plex Mono', monospace",
            color: COLORS.accent1,
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            marginBottom: 8,
          }}>
            FY 2011 · Intelligence Community · Civilian Workforce
          </div>
          <h1 style={{
            fontSize: 28,
            fontWeight: 700,
            color: COLORS.textPrimary,
            margin: 0,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
          }}>
            Grade Distribution Analysis
          </h1>
          <p style={{
            fontSize: 13,
            color: COLORS.textSecondary,
            margin: "8px 0 0",
            lineHeight: 1.5,
            maxWidth: 560,
          }}>
            Three views of the same dataset — headcount, age demographics, and tenure — each with a single axis and a clear question to answer.
          </p>

          {/* Summary stats */}
          <div style={{
            display: "flex",
            gap: 24,
            marginTop: 20,
            flexWrap: "wrap",
          }}>
            {[
              { label: "Total Civilians", value: totalWorkforce.toLocaleString(), color: COLORS.accent1 },
              { label: "Largest Cohort", value: "GS 13-14", color: COLORS.accent2 },
              { label: "Avg Age (Overall)", value: "~42", color: COLORS.accent3 },
            ].map((stat, i) => (
              <div key={i} style={{
                borderLeft: `2px solid ${stat.color}`,
                paddingLeft: 12,
              }}>
                <div style={{
                  fontSize: 11,
                  fontFamily: "'IBM Plex Mono', monospace",
                  color: COLORS.textMuted,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}>{stat.label}</div>
                <div style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: COLORS.textPrimary,
                  fontFamily: "'IBM Plex Mono', monospace",
                }}>{stat.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 1: Headcount */}
        <ChartCard
          number="01"
          title="Where is the workforce concentrated?"
          subtitle="Headcount by grade — the 1990s drawdown created a mid-grade bulge"
        >
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data} margin={{ top: 8, right: 8, bottom: 40, left: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} vertical={false} />
              <XAxis
                dataKey="grade"
                tick={{ fontSize: 10, fill: COLORS.textMuted, fontFamily: "'IBM Plex Mono', monospace" }}
                angle={-35}
                textAnchor="end"
                axisLine={{ stroke: COLORS.grid }}
                tickLine={false}
                height={60}
              />
              <YAxis
                tick={{ fontSize: 10, fill: COLORS.textMuted, fontFamily: "'IBM Plex Mono', monospace" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={v => v >= 1000 ? `${v / 1000}k` : v}
                width={40}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(59,130,246,0.08)" }} />
              <Bar dataKey="headcount" name="Headcount" radius={[3, 3, 0, 0]}>
                {data.map((entry, i) => (
                  <Cell key={i} fill={barColors[i]} fillOpacity={entry.grade === "GS 13-14" ? 1 : 0.6} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div style={{
            display: "flex", gap: 16, marginTop: 8, justifyContent: "center",
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: COLORS.textMuted,
          }}>
            <span><span style={{ color: COLORS.accent1, fontSize: 14 }}>●</span> GS Scale</span>
            <span><span style={{ color: COLORS.accent3, fontSize: 14 }}>●</span> Payband</span>
            <span><span style={{ color: COLORS.accent2, fontSize: 14 }}>●</span> SES</span>
          </div>
          <div style={{
            marginTop: 14,
            padding: "10px 14px",
            background: "rgba(59,130,246,0.06)",
            borderRadius: 6,
            borderLeft: `3px solid ${COLORS.accent1}`,
            fontSize: 12,
            color: COLORS.textSecondary,
            lineHeight: 1.55,
            fontFamily: "'IBM Plex Mono', monospace",
          }}>
            GS 13-14 alone accounts for ~38% of the entire civilian IC workforce. The thin GS 7-10 band reflects years of suppressed entry-level hiring during the post-Cold War drawdown.
          </div>
        </ChartCard>

        {/* Chart 2: Average Age */}
        <ChartCard
          number="02"
          title="How old is each grade cohort?"
          subtitle="Average age by grade — steady climb with a plateau at senior levels"
        >
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={data} margin={{ top: 8, right: 8, bottom: 40, left: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} vertical={false} />
              <XAxis
                dataKey="grade"
                tick={{ fontSize: 10, fill: COLORS.textMuted, fontFamily: "'IBM Plex Mono', monospace" }}
                angle={-35}
                textAnchor="end"
                axisLine={{ stroke: COLORS.grid }}
                tickLine={false}
                height={60}
              />
              <YAxis
                domain={[20, 60]}
                tick={{ fontSize: 10, fill: COLORS.textMuted, fontFamily: "'IBM Plex Mono', monospace" }}
                axisLine={false}
                tickLine={false}
                width={30}
                label={{
                  value: "Years",
                  angle: -90,
                  position: "insideLeft",
                  style: { fontSize: 10, fill: COLORS.textMuted, fontFamily: "'IBM Plex Mono', monospace" },
                  offset: 0,
                }}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: COLORS.accent2, strokeDasharray: "3 3" }} />
              <Area
                type="monotone"
                dataKey="avgAge"
                fill={COLORS.accent2}
                fillOpacity={0.08}
                stroke="none"
              />
              <Line
                type="monotone"
                dataKey="avgAge"
                name="Avg Age"
                stroke={COLORS.accent2}
                strokeWidth={2.5}
                dot={{ fill: COLORS.accent2, r: 5, strokeWidth: 0 }}
                activeDot={{ r: 7, fill: COLORS.accent2, stroke: COLORS.bg, strokeWidth: 2 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
          <div style={{
            marginTop: 14,
            padding: "10px 14px",
            background: "rgba(245,158,11,0.06)",
            borderRadius: 6,
            borderLeft: `3px solid ${COLORS.accent2}`,
            fontSize: 12,
            color: COLORS.textSecondary,
            lineHeight: 1.55,
            fontFamily: "'IBM Plex Mono', monospace",
          }}>
            Average age climbs from ~25 at entry level to ~52 at SES/Payband 5. The GS 13-14 bulge averages 45 — meaning the IC's largest cohort is mid-career with 15-20 years until retirement eligibility.
          </div>
        </ChartCard>

        {/* Chart 3: Years of Service */}
        <ChartCard
          number="03"
          title="How experienced is each cohort?"
          subtitle="Average years of service — SES tenure stands out sharply"
        >
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={data} margin={{ top: 8, right: 8, bottom: 40, left: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} vertical={false} />
              <XAxis
                dataKey="grade"
                tick={{ fontSize: 10, fill: COLORS.textMuted, fontFamily: "'IBM Plex Mono', monospace" }}
                angle={-35}
                textAnchor="end"
                axisLine={{ stroke: COLORS.grid }}
                tickLine={false}
                height={60}
              />
              <YAxis
                domain={[0, 25]}
                tick={{ fontSize: 10, fill: COLORS.textMuted, fontFamily: "'IBM Plex Mono', monospace" }}
                axisLine={false}
                tickLine={false}
                width={30}
                label={{
                  value: "Years",
                  angle: -90,
                  position: "insideLeft",
                  style: { fontSize: 10, fill: COLORS.textMuted, fontFamily: "'IBM Plex Mono', monospace" },
                  offset: 0,
                }}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: COLORS.accent3, strokeDasharray: "3 3" }} />
              <Area
                type="monotone"
                dataKey="avgYOS"
                fill={COLORS.accent3}
                fillOpacity={0.08}
                stroke="none"
              />
              <Line
                type="monotone"
                dataKey="avgYOS"
                name="Avg Years of Service"
                stroke={COLORS.accent3}
                strokeWidth={2.5}
                dot={{ fill: COLORS.accent3, r: 5, strokeWidth: 0 }}
                activeDot={{ r: 7, fill: COLORS.accent3, stroke: COLORS.bg, strokeWidth: 2 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
          <div style={{
            marginTop: 14,
            padding: "10px 14px",
            background: "rgba(16,185,129,0.06)",
            borderRadius: 6,
            borderLeft: `3px solid ${COLORS.accent3}`,
            fontSize: 12,
            color: COLORS.textSecondary,
            lineHeight: 1.55,
            fontFamily: "'IBM Plex Mono', monospace",
          }}>
            SES averages ~20 years of service — nearly double most other grades. The GS-15 and GS 13-14 cohorts cluster around 13-14 years, suggesting many hit a ceiling rather than promoting to SES. Payband 2 at only ~5 years implies recent lateral hires or conversions.
          </div>
        </ChartCard>

        {/* Footer */}
        <div style={{
          fontSize: 10,
          color: COLORS.textMuted,
          fontFamily: "'IBM Plex Mono', monospace",
          borderTop: `1px solid ${COLORS.cardBorder}`,
          paddingTop: 16,
          lineHeight: 1.6,
        }}>
          Source: FY 2013 Congressional Budget Justification, Vol. I — National Intelligence Program Summary (Snowden Archive). Data reflects FY 2011 IC civilian workforce. Values approximated from original chart.
        </div>
      </div>
    </div>
  );
}
