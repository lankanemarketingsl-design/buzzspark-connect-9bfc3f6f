import { useState } from "react";
import { Link } from "react-router-dom";
import { Copy, Mail, ArrowRight } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { readChoice, saveChoices } from "@/lib/consent";
import {
  advertisingChoicesContent,
  privacyPolicyContent,
  unsubscribeMailto,
  unsubscribeEmailText,
} from "@/data/privacyPolicy";

type UnsubscribeToolsProps = {
  copied: boolean;
  copyError: boolean;
  onCopy: () => void;
};

function UnsubscribeTools({ copied, copyError, onCopy }: UnsubscribeToolsProps) {
  return <div className="rounded-lg border border-border bg-card p-5 space-y-5">
    <h3 className="font-heading text-lg font-semibold text-foreground">Unsubscribe tools</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <article className="min-w-0">
        <h4 className="font-heading font-semibold text-foreground mb-3">Email your request</h4>
        <p className="mb-4">Email <a href={unsubscribeMailto} className="text-accent hover:underline">buzzunsubscribe@gmail.com</a> with the email address and/or mobile number you’d like removed.</p>
        <Button asChild className="w-full h-auto py-3 whitespace-normal"><a href={unsubscribeMailto}><Mail className="w-4 h-4 shrink-0 mr-2" />Email buzzunsubscribe@gmail.com</a></Button>
        <div className="bg-muted p-4 mt-4 rounded-md"><p className="text-sm whitespace-pre-wrap">{unsubscribeEmailText}</p><Button variant="outline" size="sm" className="mt-3" onClick={onCopy}><Copy className="w-4 h-4 mr-2" />{copied ? "Copied!" : "Copy text"}</Button>{copyError && <p role="status" className="text-sm mt-2">Please select and copy the sample email above.</p>}</div>
      </article>
      <article className="min-w-0">
        <h4 className="font-heading font-semibold text-foreground mb-3">Use the unsubscribe page</h4>
        <p className="mb-4">Visit <Link to="/unsubscribe" className="text-accent hover:underline">buzzconnect.lk/unsubscribe</Link>, enter your email or number, and choose which messages to stop.</p>
        <Button asChild variant="outline" className="w-full h-auto py-3 whitespace-normal"><Link to="/unsubscribe">Go to the unsubscribe page<ArrowRight className="w-4 h-4 shrink-0 ml-2" /></Link></Button>
      </article>
    </div>
  </div>;
}

function AdvertisingChoices({ denied, onOptOut }: { denied: boolean; onOptOut: () => void }) {
  return <div id="advertising-choices" className="scroll-mt-24 rounded-lg border border-border bg-card p-5">
    <h3 className="font-heading text-lg font-semibold text-foreground mb-3">Advertising choices</h3>
    <p className="mb-4">{advertisingChoicesContent.body}</p>
    <Button variant="outline" onClick={onOptOut} disabled={denied}>{denied ? "Facebook tracking is off" : "Turn off Facebook tracking"}</Button>
    <p className="mt-4 text-sm">{advertisingChoicesContent.note}</p>
  </div>;
}

export default function PrivacyPolicy() {
  const [denied, setDenied] = useState(readChoice("advertising") === "denied");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(unsubscribeEmailText);
      setCopied(true); setCopyError(false);
      window.setTimeout(() => setCopied(false), 2000);
    } catch { setCopyError(true); }
  };
  const optOut = () => {
    saveChoices({ advertising: "denied" });
    try {
      localStorage.setItem("buzz_privacy_notice_record", JSON.stringify({
        purpose: "advertising", choice: "denied", at: Date.now(), notice: "meta-pageview-v1",
        recipient: "Meta", purposes: ["measurement", "remarketing", "advertising optimization"],
      }));
    } catch { /* The shared gate retains a refusal even if storage is unavailable. */ }
    setDenied(true);
  };
  return <main className="container mx-auto px-4 pt-24 pb-16 max-w-4xl overflow-x-hidden">
    <SEOHead title="Privacy Policy | Buzz Connect" description="Buzz Connect privacy notice issued by Digipromo (Pvt) Ltd: personal data, direct marketing, cookies, analytics, your rights and how to unsubscribe." canonical="/privacy-policy" />
    <h1 className="font-heading text-3xl font-bold mb-4">Buzz Connect Privacy Policy</h1>
    <div className="space-y-2 text-muted-foreground leading-relaxed mb-8" dangerouslySetInnerHTML={{ __html: privacyPolicyContent.intro }} />
    <aside className="border-l-4 border-accent bg-accent/10 p-5 mb-10">
      <h2 className="font-heading text-xl font-semibold mb-3">Summary</h2>
      <div className="space-y-3 text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: privacyPolicyContent.summary }} />
    </aside>
    <div className="space-y-10 text-muted-foreground leading-relaxed break-words">
      {privacyPolicyContent.sections.map((section) => <section key={section.id} id={section.id} className="scroll-mt-24">
        <h2 className="font-heading text-xl font-semibold text-foreground mb-4">{section.heading}</h2>
        <div className="space-y-4" dangerouslySetInnerHTML={{ __html: section.html }} />
        {section.id === "unsubscribe" && <div className="mt-6"><UnsubscribeTools copied={copied} copyError={copyError} onCopy={copyText} /></div>}
        {section.id === "our-website" && <div className="mt-6"><AdvertisingChoices denied={denied} onOptOut={optOut} /></div>}
      </section>)}
    </div>
  </main>;
}
