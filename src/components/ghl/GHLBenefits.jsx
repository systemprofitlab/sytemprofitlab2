import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const AGENCY_IMG =
  "https://media.base44.com/images/public/69f3b248c4cccb36854c1c70/2ae5fa4fc_generated_image.png";

const COMPARE = [
  "CRM & Pipeline",
  "Two-way SMS & Email",
  "AI Voice Agents",
  "Website & Funnel Builder",
  "Reputation Management",
  "Membership & Courses",
  "White-Label Reselling",
  "Unified Conversation Inbox",
];

export default function GHLBenefits() {
  return (
    <section id="benefits" className="bg-card/30 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="mb-24 flex flex-col items-center gap-14 lg:flex-row">
          <motion.div
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="overflow-hidden rounded-2xl border border-border/50">
              <img
                src={AGENCY_IMG}
                alt="Agency owner using HighLevel platform"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
          <motion.div
            className="space-y-6 lg:w-1/2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-ghl-cyan">
              Built for agencies
            </p>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-foreground lg:text-4xl">
              Grow your agency.
              <br />
              Scale your clients.
              <br />
              Keep more of the profits.
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              White-label the platform, resell it to your clients, and create a
              recurring revenue stream that compounds month over month.
            </p>
            <ul className="space-y-3">
              {[
                "White-label the platform as your own brand",
                "Charge clients monthly for software you do not maintain",
                "Unlimited sub-accounts on agency plans",
                "Agency dashboard with client performance reporting",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-ghl-cyan" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground lg:text-4xl">
              HighLevel vs. the rest
            </h2>
            <p className="mt-3 text-muted-foreground">
              Why pay for 10 tools when one does it all?
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-border/60">
            <table className="w-full min-w-[480px]">
              <thead>
                <tr className="border-b border-border/60 bg-card">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-muted-foreground">
                    Feature
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-ghl-cyan">
                    HighLevel
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-muted-foreground">
                    Other Tools
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((feature, i) => (
                  <tr
                    key={feature}
                    className={`border-b border-border/40 ${i % 2 === 0 ? "bg-card/40" : ""}`}
                  >
                    <td className="px-6 py-3.5 text-sm text-foreground">
                      {feature}
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <Check className="mx-auto h-4 w-4 text-ghl-cyan" />
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <X className="mx-auto h-4 w-4 text-muted-foreground/40" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
