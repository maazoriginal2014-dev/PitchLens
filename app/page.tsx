import { Activity, ArrowUpRight, BarChart3, Bell, BriefcaseBusiness, Building2, ChevronDown, CircleHelp, Compass, CreditCard, Database, Eye, Filter, LayoutDashboard, Lightbulb, Search, Settings, ShieldCheck, Sparkles, Users, Youtube } from "lucide-react";

const nav = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Discover brands", icon: Compass },
  { label: "Creators", icon: Users },
  { label: "Sponsor matches", icon: Sparkles },
  { label: "Evidence library", icon: Database },
  { label: "Activity insights", icon: BarChart3 }
];

const signals = [
  { brand: "NordVPN", creator: "Tech With Tim", niche: "Technology", signal: "Paid promotion disclosure", date: "Today", confidence: 96, tone: "green" },
  { brand: "Skillshare", creator: "Maya Creates", niche: "Education", signal: "Tracked partner link", date: "Yesterday", confidence: 91, tone: "green" },
  { brand: "Notion", creator: "Ali Abdaal", niche: "Productivity", signal: "Sponsor mention + link", date: "Dec 10", confidence: 88, tone: "green" },
  { brand: "Audible", creator: "The Reading Room", niche: "Lifestyle", signal: "Promo code detected", date: "Dec 09", confidence: 74, tone: "amber" }
];

function Metric({ label, value, change, icon: Icon }: { label: string; value: string; change: string; icon: typeof Activity }) {
  return <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft">
    <div className="flex items-center justify-between"><span className="text-sm text-slate-500">{label}</span><span className="rounded-xl bg-violet-50 p-2 text-violet-600"><Icon size={18}/></span></div>
    <div className="mt-4 flex items-end justify-between"><strong className="text-3xl tracking-tight">{value}</strong><span className="text-xs font-semibold text-emerald-600">{change}</span></div>
  </div>;
}

export default function Home() {
  return <main className="min-h-screen lg:flex">
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white px-5 py-6 lg:flex lg:flex-col">
      <div className="mb-10 flex items-center gap-3 px-2"><div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-600 text-white"><Activity size={22}/></div><div><div className="text-lg font-bold tracking-tight">PitchLens</div><div className="text-[11px] text-slate-400">SPONSOR INTELLIGENCE</div></div></div>
      <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Workspace</div>
      <nav className="space-y-1">{nav.map(item => <a key={item.label} href="#" className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${item.active ? "bg-violet-50 text-violet-700" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"}`}><item.icon size={18}/>{item.label}{item.label === "Evidence library" && <span className="ml-auto rounded-md bg-slate-100 px-2 py-0.5 text-[10px]">New</span>}</a>)}</nav>
      <div className="mb-3 mt-9 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Manage</div>
      <nav className="space-y-1">{[{label:"Billing & plan",icon:CreditCard},{label:"Settings",icon:Settings},{label:"Help center",icon:CircleHelp}].map(item=><a key={item.label} href="#" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 hover:bg-slate-50"><item.icon size={18}/>{item.label}</a>)}</nav>
      <div className="mt-auto rounded-2xl bg-slate-900 p-4 text-white"><div className="mb-2 flex items-center gap-2 text-sm font-semibold"><Sparkles size={16} className="text-violet-300"/>Unlock more insights</div><p className="text-xs leading-5 text-slate-300">Upgrade your workspace to track more creators and uncover more sponsor signals.</p><button className="mt-4 w-full rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-900">Explore plans <ArrowUpRight size={13} className="inline"/></button></div>
      <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5"><div className="grid h-9 w-9 place-items-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">M</div><div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">Workspace owner</div><div className="text-xs text-slate-400">Free preview</div></div><ChevronDown size={16} className="text-slate-400"/></div>
    </aside>
    <section className="min-w-0 flex-1">
      <header className="flex h-[76px] items-center justify-between border-b border-slate-200 bg-white px-5 md:px-9">
        <div><div className="text-xs text-slate-400">Workspace / <span className="text-slate-600">Overview</span></div><div className="mt-1 text-sm font-semibold">Your intelligence overview</div></div>
        <div className="flex items-center gap-3"><button aria-label="Search" className="rounded-xl border border-slate-200 p-2.5 text-slate-500"><Search size={17}/></button><button aria-label="Notifications" className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500"><Bell size={17}/><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-violet-500"/></button><div className="hidden h-8 w-px bg-slate-200 sm:block"/><div className="hidden items-center gap-2 sm:flex"><div className="grid h-9 w-9 place-items-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">M</div><span className="text-sm font-medium">My workspace</span></div></div>
      </header>
      <div className="mx-auto max-w-7xl px-5 py-8 md:px-9">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><div className="mb-2 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700"><Sparkles size={13}/> Sponsorship intelligence</div><h1 className="text-3xl font-bold tracking-tight md:text-[34px]">Good morning. <span className="text-slate-400">Here’s your signal.</span></h1><p className="mt-2 text-sm text-slate-500">A clear view of brand activity and creator opportunities.</p></div><button className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 hover:bg-violet-700"><Search size={16}/> Start discovering</button></div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric label="Tracked sponsor signals" value="—" change="Connect data source" icon={Activity}/><Metric label="Brands discovered" value="—" change="Awaiting sync" icon={Building2}/><Metric label="Creators tracked" value="—" change="Awaiting sync" icon={Users}/><Metric label="New opportunities" value="—" change="Evidence required" icon={Lightbulb}/></div>
        <div className="mt-8 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft md:p-6"><div className="flex items-center justify-between"><div><h2 className="font-bold">Recent sponsorship signals</h2><p className="mt-1 text-xs text-slate-500">Evidence-backed mentions from tracked sources</p></div><button className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600"><Filter size={13} className="mr-1 inline"/> Filter</button></div>
            <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[570px] text-left text-sm"><thead><tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400"><th className="pb-3 font-semibold">Brand / Creator</th><th className="pb-3 font-semibold">Signal</th><th className="pb-3 font-semibold">Date</th><th className="pb-3 text-right font-semibold">Confidence</th></tr></thead><tbody>{signals.map(s=><tr key={s.brand} className="border-b border-slate-50 last:border-0"><td className="py-4"><div className="font-semibold text-slate-800">{s.brand}</div><div className="mt-1 text-xs text-slate-400">{s.creator} · {s.niche}</div></td><td className="py-4 text-xs text-slate-500">{s.signal}</td><td className="py-4 text-xs text-slate-500">{s.date}</td><td className="py-4 text-right"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${s.tone==="green"?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700"}`}>{s.confidence}%</span></td></tr>)}</tbody></table></div>
            <div className="mt-3 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-3 text-xs text-slate-500"><ShieldCheck size={14} className="mr-1 inline text-emerald-600"/> Sample interface rows only. Live evidence will appear after integrations are configured and verified.</div>
          </div>
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft"><div className="flex items-center justify-between"><h2 className="font-bold">Discovery pulse</h2><span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-500">Not connected</span></div><div className="mt-5 space-y-4"><div className="flex items-center gap-3"><div className="rounded-xl bg-red-50 p-2.5 text-red-600"><Youtube size={18}/></div><div className="flex-1"><div className="text-sm font-semibold">YouTube discovery</div><div className="text-xs text-slate-400">Video and channel signals</div></div><span className="text-xs text-slate-400">Setup</span></div><div className="flex items-center gap-3"><div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600"><Activity size={18}/></div><div className="flex-1"><div className="text-sm font-semibold">Instagram discovery</div><div className="text-xs text-slate-400">Public creator activity via Apify</div></div><span className="text-xs text-slate-400">Setup</span></div><div className="flex items-center gap-3"><div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600"><Database size={18}/></div><div className="flex-1"><div className="text-sm font-semibold">Notion evidence store</div><div className="text-xs text-slate-400">Sponsorship records</div></div><span className="text-xs text-slate-400">Setup</span></div></div></div>
            <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-600 to-indigo-700 p-5 text-white shadow-lg shadow-violet-600/10"><div className="flex items-center gap-2 text-sm font-semibold"><BriefcaseBusiness size={17}/> Opportunity workspace</div><h3 className="mt-3 text-xl font-bold">Turn signals into partnerships.</h3><p className="mt-2 text-xs leading-5 text-violet-100">Match creators with relevant brands using niche fit, recent activity and verified sponsorship evidence.</p><button className="mt-5 rounded-lg bg-white px-3 py-2 text-xs font-bold text-violet-700">Explore matching <ArrowUpRight size={13} className="inline"/></button></div>
          </div>
        </div>
        <div className="mt-6 flex flex-col justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-xs text-slate-500 sm:flex-row sm:items-center"><span><Eye size={14} className="mr-1 inline"/> Preview workspace · No live customer data is being shown.</span><span>PitchLens © 2026</span></div>
      </div>
    </section>
  </main>;
}
