import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Lock, Cpu, Layers, FileCheck, Wallet, BarChart3, Scale } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/StatCard";
import { SectionHeading } from "@/components/SectionHeading";
import { useReveal } from "@/hooks/use-reveal";
import { LineChart, Line, ResponsiveContainer, Area, AreaChart } from "recharts";

const apySeries = Array.from({ length: 24 }, (_, i) => ({
  i,
  v: 80 + Math.sin(i / 2.4) * 14 + i * 1.6 + (i > 18 ? 8 : 0),
}));

const features = [
  { icon: ShieldCheck, title: "Audited Contracts", body: "CertiK-audited, immutable smart contracts with on-chain verification." },
  { icon: Cpu, title: "Algorithmic Yield", body: "Liquidity routed across pools by an optimization engine — not guesswork." },
  { icon: Layers, title: "Cross-Chain Ready", body: "Bridges to Ethereum and Polygon land in Phase 3 of the roadmap." },
  { icon: Scale, title: "DAO Governed", body: "$VLTC holders vote on treasury allocation and protocol upgrades." },
];

const Index = () => {
  const heroRef = useReveal<HTMLDivElement>();
  return (
    <>
      <SEO
        title="VaultChain — Institutional Yield on BNB Chain"
        description="VaultChain ($VLTC) delivers sustainable staking returns on BNB Chain through algorithmic liquidity optimization, audited contracts, and DAO governance."
      />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 h-[520px] bg-gradient-radial" />
        <div className="container relative grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div ref={heroRef} className="reveal lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-3 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Live on BNB Chain · Mainnet
              </span>
            </div>
            <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Institutional-Grade Yield Generation on{" "}
              <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                BNB Chain
              </span>
              .
            </h1>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted-foreground">
              VaultChain delivers sustainable staking returns through algorithmic liquidity optimization.
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground/85">
              Non-custodial vault architecture. Real-time cross-chain monitoring. DAO-governed treasury management. Built for holders who understand compound interest.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="glow-cta h-11 px-6 text-sm font-semibold">
                <Link to="/dashboard">
                  Stake Now <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-11 border-border bg-surface-2 px-6 text-sm font-medium hover:bg-surface-3">
                <Link to="/dashboard">View Dashboard</Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="h-11 px-4 text-sm font-medium text-muted-foreground hover:text-foreground">
                <a href="https://vaultchain.gitbook.io/docs" target="_blank" rel="noreferrer">
                  Read Whitepaper →
                </a>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              {[
                { icon: ShieldCheck, label: "CertiK Audited" },
                { icon: Lock, label: "LP Locked 365d" },
                { icon: FileCheck, label: "Contract Verified" },
                { icon: Wallet, label: "Non-Custodial" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Icon className="h-3.5 w-3.5 text-primary" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* Vault Dashboard Mock */}
          <div className="lg:col-span-5">
            <VaultDashboardMock />
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="container -mt-4">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard label="Total Value Locked" value={4.8} prefix="$" suffix="M" decimals={1} icon={Lock} delta="+12.4%" />
          <StatCard label="Active Stakers" value={2400} icon={Wallet} hint="Across 18 vaults" />
          <StatCard label="Current APY" value={120} suffix="%" icon={BarChart3} delta="Live" />
          <StatCard label="Chains Supported Soon" value={3} icon={Layers} hint="BNB · ETH · Polygon" />
        </div>
      </section>

      {/* APY HIGHLIGHT */}
      <section className="container mt-20">
        <div className="panel grid gap-0 overflow-hidden lg:grid-cols-5">
          <div className="p-8 lg:col-span-2">
            <div className="eyebrow">Vault Performance</div>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">Compounding rewards, transparent on-chain.</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Auto-compounding strategies route emissions back into the vault every 8 hours, with full settlement on the BSC explorer.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Base APY</div>
                <div className="font-mono text-2xl font-semibold text-primary">120.00%</div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Compound</div>
                <div className="font-mono text-2xl font-semibold text-foreground">8h</div>
              </div>
            </div>
          </div>
          <div className="relative h-56 border-t border-border lg:col-span-3 lg:h-auto lg:border-l lg:border-t-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={apySeries} margin={{ top: 16, right: 16, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="apyFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="v" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#apyFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="container mt-24">
        <SectionHeading
          eyebrow="Why VaultChain"
          title="Designed like a treasury, not a casino."
          description="Every component of the protocol is engineered for capital preservation first, growth second."
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mt-24">
        <div className="panel relative overflow-hidden p-10 text-center sm:p-14">
          <div className="absolute inset-0 bg-gradient-radial opacity-60" />
          <div className="relative">
            <div className="eyebrow">Ready to compound</div>
            <h3 className="mx-auto mt-2 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Lock once. Earn for 365 days. Govern forever.
            </h3>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="glow-cta">
                <Link to="/dashboard">Open Dashboard <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-surface-2">
                <Link to="/how-to-buy">How To Buy</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

const FeatureCard = ({ icon: Icon, title, body }: { icon: typeof ShieldCheck; title: string; body: string }) => {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="reveal panel panel-hover p-5">
      <div className="grid h-9 w-9 place-items-center rounded-md border border-border bg-surface-2 text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <h4 className="mt-4 text-[15px] font-semibold tracking-tight text-foreground">{title}</h4>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
};

const VaultDashboardMock = () => {
  const ref = useReveal<HTMLDivElement>();
  const spark = Array.from({ length: 18 }, (_, i) => ({ i, v: 50 + Math.sin(i / 2) * 18 + i * 2 }));
  return (
    <div ref={ref} className="reveal panel relative overflow-hidden p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Active Vault</div>
          <div className="mt-1 text-sm font-semibold">VLTC-BNB · LP Vault</div>
        </div>
        <div className="rounded-full border border-success/30 bg-success/10 px-2 py-0.5 font-mono text-[10px] text-success">
          ● LIVE
        </div>
      </div>

      {/* APY ring */}
      <div className="mt-6 flex items-center gap-5">
        <div className="relative h-28 w-28">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            <circle cx="50" cy="50" r="42" stroke="hsl(var(--border))" strokeWidth="8" fill="none" />
            <circle
              cx="50" cy="50" r="42"
              stroke="hsl(var(--primary))" strokeWidth="8" fill="none"
              strokeDasharray={`${2 * Math.PI * 42}`}
              strokeDashoffset={`${2 * Math.PI * 42 * 0.18}`}
              strokeLinecap="round"
              className="drop-shadow-[0_0_8px_hsl(45_92%_49%/0.5)]"
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center">
              <div className="font-mono text-xl font-semibold text-foreground">120%</div>
              <div className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">APY</div>
            </div>
          </div>
        </div>
        <div className="flex-1 space-y-3">
          <Row label="TVL" value="$4,812,433" />
          <Row label="Stakers" value="2,418" />
          <Row label="Lock" value="365d" mono />
        </div>
      </div>

      {/* Sparkline */}
      <div className="mt-5 rounded-md border border-border bg-surface-2 p-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">7d Yield</span>
          <span className="font-mono text-xs text-success">+2.31%</span>
        </div>
        <div className="mt-2 h-14">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={spark}>
              <Line type="monotone" dataKey="v" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-md border border-border bg-surface-2 px-3 py-2.5">
        <div className="flex items-center gap-2">
          <Lock className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs text-foreground">LP Locked</span>
        </div>
        <span className="font-mono text-xs text-muted-foreground">365 days · 0d elapsed</span>
      </div>
    </div>
  );
};

const Row = ({ label, value, mono }: { label: string; value: string; mono?: boolean }) => (
  <div className="flex items-center justify-between border-b border-border/60 pb-1.5 last:border-0">
    <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{label}</span>
    <span className={`text-sm ${mono ? "font-mono" : "font-semibold"} text-foreground`}>{value}</span>
  </div>
);

export default Index;
