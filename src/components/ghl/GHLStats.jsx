import { motion } from "framer-motion";

const STATS = [
  { value: "7M+", label: "AI Voice Calls" },
  { value: "7.3B", label: "Leads Generated" },
  { value: "179M", label: "Appointments Booked" },
  { value: "$5.2B+", label: "Sales Facilitated" },
];

export default function GHLStats() {
  return (
    <section className="border-y border-border/50 py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <p className="text-3xl font-extrabold tracking-tight text-ghl-cyan lg:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm uppercase tracking-wider text-muted-foreground">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
