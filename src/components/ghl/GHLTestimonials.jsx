import { motion } from "framer-motion";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Marcus Rivera",
    role: "Founder, RiverFlow Marketing",
    avatar: "MR",
    color: "#4F46E5",
    quote:
      "HighLevel replaced 7 tools we were paying for separately. Our SaaS bill dropped and we do more now than before.",
  },
  {
    name: "Ashley Chen",
    role: "CEO, Apex Digital Agency",
    avatar: "AC",
    color: "#0EA5E9",
    quote:
      "We onboarded 14 new clients in 3 months using the white-label SaaS model. It became a real recurring revenue stream.",
  },
  {
    name: "Tyler Brooks",
    role: "Owner, Brooks Roofing Co.",
    avatar: "TB",
    color: "#10B981",
    quote:
      "The AI appointment setter books jobs while I sleep. Last month it helped book thousands in new contracts.",
  },
  {
    name: "Priya Nair",
    role: "Director of Growth, Lumino Studios",
    avatar: "PN",
    color: "#F59E0B",
    quote:
      "The unified inbox saved our team hours a day. Leads no longer fall through the cracks.",
  },
  {
    name: "David Okafor",
    role: "Partner, Peak Performance Gym",
    avatar: "DO",
    color: "#EF4444",
    quote:
      "Memberships, payments, email sequences, reviews: we canceled six subscriptions the week we signed up.",
  },
  {
    name: "Samantha Walsh",
    role: "CMO, Clearwater Spa Group",
    avatar: "SW",
    color: "#8B5CF6",
    quote:
      "The automated review request workflow is simple, but the impact on local SEO has been enormous.",
  },
];

export default function GHLTestimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <motion.div
          className="mx-auto mb-16 max-w-2xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-ghl-cyan">
            Real results
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground lg:text-5xl">
            Businesses that scaled with HighLevel
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              className="flex flex-col gap-4 rounded-xl border border-border/60 bg-card p-6 transition-colors hover:border-border"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              viewport={{ once: true }}
            >
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, si) => (
                  <Star key={si} className="h-4 w-4 text-yellow-400" fill="#facc15" />
                ))}
              </div>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3 border-t border-border/50 pt-2">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                  style={{ background: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
