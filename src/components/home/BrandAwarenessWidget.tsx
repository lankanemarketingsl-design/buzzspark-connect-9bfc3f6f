import { motion } from "framer-motion";
import { Mail, FolderOpen, RefreshCw, ArrowRight, CheckCircle2, Rocket, Sparkles, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  { icon: Mail, label: "Email Exposure", delay: 0.1 },
  { icon: FolderOpen, label: "Findit.lk Presence", delay: 0.25 },
  { icon: RefreshCw, label: "Repeat Visibility", delay: 0.4 },
];

const reasons = [
  "People trust brands they see often",
  "Your business appears where customers look",
  "Builds strong brand recall fast",
];

const BrandAwarenessWidget = () => (
  <section className="home-awareness">
    <div className="container mx-auto px-4 home-awareness-layout">
      <div><span className="home-eyebrow">Be Seen Everywhere</span><h2>Make Your Brand Impossible to Ignore</h2><p>Email + Findit.lk = Maximum Awareness</p><p>More visibility. More recognition. <strong>More trust.</strong></p><Button variant="hero" onClick={() => window.open("https://wa.me/94771437707?text=Hi%20Buzz%20Connect!%20I%20want%20to%20boost%20my%20brand%20awareness.", "_blank")}><Rocket size={16} />Boost My Brand</Button></div>
      <div className="home-awareness-flow">{steps.map((step, i) => <div key={step.label}><span><step.icon size={26} /></span><b>{step.label}</b>{i < steps.length - 1 && <ArrowRight className="home-flow-arrow" size={18} />}</div>)}</div>
      <div><h3>Why It Works</h3><ul>{reasons.map((r) => <li key={r}><CheckCircle2 size={18} />{r}</li>)}</ul></div>
    </div>
  </section>
);
export default BrandAwarenessWidget;
