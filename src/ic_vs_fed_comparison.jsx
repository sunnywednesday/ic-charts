import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell, Legend
} from "recharts";

// Grade distribution comparison - mapped to same buckets
const gradeData = [
  { 
    grade: "GS-6 & Below",
    ic: 0.6,
    fed: 12.7,
  },
  { 
    grade: "GS 7-10",
    ic: 8.6,
    fed: 20.9,
  },
  { 
    grade: "GS 11-12",
    ic: 22.7,
    fed: 35.2,
  },
  { 
    grade: "GS 13-14",
    ic: 35.3,
    fed: 27.0,
  },
  { 
    grade: "GS-15",
    ic: 9.9,
    fed: 4.2,
  },
];

// Age distribution comparison
const ageData = [
  { range: "20-24", fed: 1.3, usLabor: 5.5 },
  { range: "25-29", fed: 4.8, usLabor: 10.4 },
  { range: "30-34", fed: 9.8, usLabor: 10.8 },
  { range: "35-39", fed: 13.0, usLabor: 10.3 },
  { range: "40-44", fed: 12.0, usLabor: 10.0 },
  { range: "45-49", fed: 14.0, usLabor: 10.4 },
  { range: "50-54", fed: 15.9, usLabor: 10.9 },
  { range: "55-59", fed: 15.4, usLabor: 10.6 },
  { range: "60-64", fed: 9.4, usLabor: 7.6 },
  { range: "65+", fed: 4.5, usLabor: 6.5 },
];

// Summary stats
const summaryData = [
  { metric: "Avg Age", ic: "~42", fed: "47.5", delta: "Fed is ~5 yrs older" },
  { metric: "Avg LOS", ic: "~12 yrs", fed: "13.5 yrs", delta: "Similar" },
  { metric: "Avg Grade", ic: "~13", fed: "10.4", delta: "IC is ~3 grades higher" },
  { metric: "Under 30", ic: "~5%", fed: "6.2%", delta: "Both very low" },
  { metric: "Over 50", ic: "~30%", fed: "45.1%", delta: "Fed much older tail" },
  { metric: "% at GS 13+", ic: "45.2%", fed: "31.2%", delta: "IC more top-heavy" },
  { metric: "Ret. Eligible", ic: "N/A", fed: "18.2%", delta: "" },
  { metric: "Workforce Size", ic: "~83,000", fed: "~2,000,000", delta: "24x larger" },
];

const COLORS = {
  bg: "#0a0f1a",
  card: "#111827",
  cardBorder: "#1e293b",
  ic: "#f59e0b",
  fed: "#3b82f6",
  usLabor: "#6366f1",
  textPrimary: "#e2e8f0",
  textSecondary: "#94a3b8",
  textMuted: "#64748b",
  grid: "#1e293b",
  green: "#10b981",
  red: "#ef4444",
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "#1e293b",
      border: `1px solid ${COLORS.cardBorder}`,
      padding: "10px 14px",
      borderRadius: 6,
      fontSize: 12,
      fontFamily: "'IBM Plex Mono', monospace",
    }}>
      <div style={{ color: COLORS.textPrimary, fontWeight: 600, marginBottom: 6 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.fill || p.color || p.stroke, marginBottom: 2 }}>
          {p.name}: <span style={{ fontWeight: 600 }}>{p.value}%</span>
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
      position: "absolute", top: 12, right: 16,
      fontSize: 56, fontWeight: 800, color: COLORS.cardBorder,
      fontFamily: "'IBM Plex Mono', monospace", lineHeight: 1, userSelect: "none",
    }}>{number}</div>
    <div style={{ marginBottom: 20 }}>
      <h2 style={{
        fontSize: 16, fontWeight: 700, color: COLORS.textPrimary, margin: 0,
        fontFamily: "'IBM Plex Sans', sans-serif", letterSpacing: "-0.01em",
      }}>{title}</h2>
      <p style={{
        fontSize: 11, color: COLORS.textMuted, margin: "4px 0 0",
        fontFamily: "'IBM Plex Mono', monospace",
      }}>{subtitle}</p>
    </div>
    {children}
  </div>
);

const LegendDot = ({ color, label }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, marginRight: 16, fontSize: 11, fontFamily: "'IBM Plex Mono', monospace", color: COLORS.textMuted }}>
    <span style={{ width: 10, height: 10, borderRadius: 2, background: color, display: "inline-block" }} />
    {label}
  </span>
);

export default function ICvsFedComparison() {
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
            fontSize: 11, fontFamily: "'IBM Plex Mono', monospace",
            color: COLORS.ic, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 8,
          }}>
            Intelligence Community vs. General Federal Workforce
          </div>
          <h1 style={{
            fontSize: 26, fontWeight: 700, color: COLORS.textPrimary,
            margin: 0, lineHeight: 1.2, letterSpacing: "-0.02em",
          }}>
            Two Very Different Workforces
          </h1>
          <p style={{
            fontSize: 12, color: COLORS.textSecondary, margin: "8px 0 0",
            lineHeight: 1.5, maxWidth: 580,
          }}>
            The IC civilian workforce (FY2011, Snowden leak) compared to the general federal workforce (FY2018, OPM/Partnership for Public Service). Both exclude contractors. OPM data excludes CIA, NSA, DIA, and NGA by policy.
          </p>
        </div>

        {/* Chart 1: Grade Distribution */}
        <ChartCard
          number="01"
          title="Where does each workforce sit on the GS scale?"
          subtitle="% of GS employees by grade band — IC skews dramatically higher"
        >
          <div style={{ marginBottom: 10 }}>
            <LegendDot color={COLORS.ic} label="Intelligence Community" />
            <LegendDot color={COLORS.fed} label="General Federal" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={gradeData} margin={{ top: 8, right: 8, bottom: 20, left: 8 }} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} vertical={false} />
              <XAxis
                dataKey="grade"
                tick={{ fontSize: 10, fill: COLORS.textMuted, fontFamily: "'IBM Plex Mono', monospace" }}
                axisLine={{ stroke: COLORS.grid }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: COLORS.textMuted, fontFamily: "'IBM Plex Mono', monospace" }}
                axisLine={false} tickLine={false} width={35}
                tickFormatter={v => `${v}%`}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
              <Bar dataKey="ic" name="Intelligence Community" fill={COLORS.ic} radius={[3, 3, 0, 0]} fillOpacity={0.85} />
              <Bar dataKey="fed" name="General Federal" fill={COLORS.fed} radius={[3, 3, 0, 0]} fillOpacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{
            marginTop: 14, padding: "10px 14px",
            background: "rgba(245,158,11,0.06)", borderRadius: 6,
            borderLeft: `3px solid ${COLORS.ic}`,
            fontSize: 11.5, color: COLORS.textSecondary, lineHeight: 1.55,
            fontFamily: "'IBM Plex Mono', monospace",
          }}>
            The crossover point is GS 11-12. Below that, the general federal workforce dominates — it has 21x more GS-6-and-below employees (12.7% vs 0.6%). Above that, the IC pulls ahead: 35.3% of IC employees are GS 13-14 vs 27% federal, and GS-15s are 2.4x overrepresented in the IC.
          </div>
        </ChartCard>

        {/* Chart 2: Age Distribution */}
        <ChartCard
          number="02"
          title="How does the federal workforce age compare to the private sector?"
          subtitle="% of workforce by age band — government is far older than the U.S. labor force"
        >
          <div style={{ marginBottom: 10 }}>
            <LegendDot color={COLORS.fed} label="Federal Government" />
            <LegendDot color={COLORS.usLabor} label="U.S. Labor Force" />
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={ageData} margin={{ top: 8, right: 8, bottom: 20, left: 8 }} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} vertical={false} />
              <XAxis
                dataKey="range"
                tick={{ fontSize: 10, fill: COLORS.textMuted, fontFamily: "'IBM Plex Mono', monospace" }}
                axisLine={{ stroke: COLORS.grid }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: COLORS.textMuted, fontFamily: "'IBM Plex Mono', monospace" }}
                axisLine={false} tickLine={false} width={35}
                tickFormatter={v => `${v}%`}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
              <Bar dataKey="fed" name="Federal Government" fill={COLORS.fed} radius={[3, 3, 0, 0]} fillOpacity={0.85} />
              <Bar dataKey="usLabor" name="U.S. Labor Force" fill={COLORS.usLabor} radius={[3, 3, 0, 0]} fillOpacity={0.5} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{
            marginTop: 14, padding: "10px 14px",
            background: "rgba(59,130,246,0.06)", borderRadius: 6,
            borderLeft: `3px solid ${COLORS.fed}`,
            fontSize: 11.5, color: COLORS.textSecondary, lineHeight: 1.55,
            fontFamily: "'IBM Plex Mono', monospace",
          }}>
            Only 6.2% of federal employees are under 30 vs 23.9% of the U.S. labor force — a 4x gap. The federal workforce peaks at 50-54 (15.9%), while the private sector distributes more evenly. 45.1% of feds are over 50 vs 33.5% nationally. The IC is younger than the general fed (~42 avg vs ~47.5) but still older than the private sector.
          </div>
        </ChartCard>

        {/* Chart 3: Summary Comparison Table */}
        <ChartCard
          number="03"
          title="Head-to-head: IC vs. General Federal"
          subtitle="Key metrics compared — same government, very different profiles"
        >
          <div style={{ overflowX: "auto" }}>
            <table style={{
              width: "100%", borderCollapse: "collapse",
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 12,
            }}>
              <thead>
                <tr style={{ borderBottom: `2px solid ${COLORS.cardBorder}` }}>
                  <th style={{ textAlign: "left", padding: "8px 12px", color: COLORS.textMuted, fontWeight: 600, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Metric</th>
                  <th style={{ textAlign: "center", padding: "8px 12px", color: COLORS.ic, fontWeight: 600, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>IC</th>
                  <th style={{ textAlign: "center", padding: "8px 12px", color: COLORS.fed, fontWeight: 600, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>General Fed</th>
                  <th style={{ textAlign: "left", padding: "8px 12px", color: COLORS.textMuted, fontWeight: 600, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Takeaway</th>
                </tr>
              </thead>
              <tbody>
                {summaryData.map((row, i) => (
                  <tr key={i} style={{
                    borderBottom: `1px solid ${COLORS.cardBorder}`,
                    background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)",
                  }}>
                    <td style={{ padding: "10px 12px", color: COLORS.textPrimary, fontWeight: 600 }}>{row.metric}</td>
                    <td style={{ padding: "10px 12px", color: COLORS.ic, textAlign: "center", fontWeight: 600 }}>{row.ic}</td>
                    <td style={{ padding: "10px 12px", color: COLORS.fed, textAlign: "center", fontWeight: 600 }}>{row.fed}</td>
                    <td style={{ padding: "10px 12px", color: COLORS.textSecondary, fontSize: 11 }}>{row.delta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{
            marginTop: 18, padding: "10px 14px",
            background: "rgba(16,185,129,0.06)", borderRadius: 6,
            borderLeft: `3px solid ${COLORS.green}`,
            fontSize: 11.5, color: COLORS.textSecondary, lineHeight: 1.55,
            fontFamily: "'IBM Plex Mono', monospace",
          }}>
            The IC workforce is smaller, younger, and significantly higher-graded than the general federal workforce. This reflects the IC's mission profile: analyst-heavy, technically specialized, few administrative/clerical roles, and the security clearance barrier that filters out entry-level churn. The general fed includes huge populations of VA nurses (GS 5-9), DoD admin staff, SSA claims processors, and DHS officers that pull the grade center of gravity down.
          </div>
        </ChartCard>

        {/* Footer */}
        <div style={{
          fontSize: 10, color: COLORS.textMuted,
          fontFamily: "'IBM Plex Mono', monospace",
          borderTop: `1px solid ${COLORS.cardBorder}`,
          paddingTop: 16, lineHeight: 1.6,
        }}>
          Sources: IC data from FY2013 Congressional Budget Justification (Snowden Archive), reflecting FY2011 workforce. Federal workforce data from Partnership for Public Service / OurPublicService.org, FY2018 OPM data. Grade percentages are for GS-scale employees only; 27%+ of the general federal workforce is on non-GS pay plans. U.S. labor force data from BLS Current Population Survey, 2018.
        </div>
      </div>
    </div>
  );
}
