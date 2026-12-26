import { Link } from "react-router-dom";
import { Building2, GraduationCap, Landmark, UtensilsCrossed, Home, Shirt, Calendar, Briefcase, ArrowRight } from "lucide-react";

const industries = [
  { name: "Hotels & Tourism", tagline: "Fill rooms & boost bookings", icon: Building2, path: "/hotel-marketing-sri-lanka", color: "from-blue-500 to-cyan-400" },
  { name: "Restaurants & Cafes", tagline: "Get more customers daily", icon: UtensilsCrossed, path: "/restaurant-marketing-sri-lanka", color: "from-orange-500 to-amber-400" },
  { name: "Real Estate", tagline: "Generate quality leads", icon: Home, path: "/real-estate-marketing-sri-lanka", color: "from-emerald-500 to-teal-400" },
  { name: "Fashion & Clothing", tagline: "Increase sales & traffic", icon: Shirt, path: "/fashion-marketing-sri-lanka", color: "from-pink-500 to-rose-400" },
  { name: "Finance & Banking", tagline: "Reach decision makers", icon: Landmark, path: "/finance-marketing-sri-lanka", color: "from-amber-500 to-yellow-400" },
  { name: "Education", tagline: "Drive student enrollments", icon: GraduationCap, path: "/education-marketing-sri-lanka", color: "from-purple-500 to-violet-400" },
  { name: "Events & Conferences", tagline: "Maximize event attendance", icon: Calendar, path: "/event-marketing-sri-lanka", color: "from-violet-500 to-purple-400" },
  { name: "Staff Recruitment", tagline: "Hire faster & smarter", icon: Briefcase, path: "/staff-recruitment-campaigns-sri-lanka", color: "from-sky-500 to-indigo-400" },
];

const IndustriesSection = () => (
  <section className="home-industries">
    <div className="container mx-auto px-4 home-industries-layout">
      <div className="home-section-heading home-heading-left">
        <span className="home-eyebrow">Industry Solutions</span>
        <h2>Industry-Specific Marketing Campaigns</h2>
        <p>Targeted packages built for your industry with proven strategies that deliver results.</p>
      </div>
      <div className="home-industry-list">{industries.map((industry) => <Link key={industry.name} to={industry.path}><industry.icon size={28} /><div><h3>{industry.name}</h3><p>{industry.tagline}</p></div><ArrowRight size={20} /></Link>)}</div>
    </div>
  </section>
);
export default IndustriesSection;
