import { Quote } from "lucide-react";

const testimonials = [
  { quote: "Buzz Connect is the best for fast promotions. We achieved high visibility within a very short time at a low cost. Their service is excellent and truly results-driven.", author: "Valued Client", role: "Business Owner" },
  { quote: "They are especially effective for short-term marketing campaigns. By using multiple channels including Facebook, Findit.lk banners, SMS marketing, email marketing, and TikTok, they delivered wide reach across different audiences.", author: "Valued Client", role: "Marketing Manager" },
  { quote: "I just experienced possibly the very best customer service of all time. Mashi's approach and assistance made our job easy. We are so impressed with the results!", author: "Valued Client", role: "Corporate Marketing Manager" },
  { quote: "The BUZZ team is very customer friendly and efficient and provide us with a lot of useful and effective email campaigns which are very useful.", author: "Valued Client", role: "Business Executive" },
  { quote: "The team is very friendly and helpful. They provide a seamless and effective email marketing service which I recommend without any hesitation.", author: "Valued Client", role: "Marketing Professional" },
  { quote: "Buzz Connect completely changed the way we approach marketing. Their multi-channel strategy delivered results far beyond what we experienced with other agencies.", author: "Valued Client", role: "Business Owner" },
];

const TestimonialsSection = () => (
  <section className="home-testimonials">
    <div className="container mx-auto px-4">
      <div className="home-section-heading"><span className="home-eyebrow">Testimonials</span><h2>What Our Clients Say</h2><p>Real feedback from businesses we've helped grow.</p></div>
      <div className="home-quotes">{testimonials.map((t, i) => <figure key={i}><Quote size={28} aria-hidden="true" /><blockquote>“{t.quote}”</blockquote><figcaption><b>{t.author}</b><span>{t.role}</span></figcaption></figure>)}</div>
    </div>
  </section>
);
export default TestimonialsSection;
