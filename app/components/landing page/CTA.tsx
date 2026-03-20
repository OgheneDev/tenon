import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto bg-emerald-600 rounded-4xl p-12 text-center relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:scale-110 transition-transform duration-700" />
        <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
          Ready to simplify your billing?
        </h2>
        <p className="text-black text-lg mb-10 max-w-xl mx-auto font-medium">
          Join hundreds of SaaS companies scaling with Tenon's infrastructure.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href={"/signup"}>
            <button className="bg-black text-white cursor-pointer px-8 py-4 rounded-xl text-sm hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2">
              Get Started Now <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
          <button className="bg-emerald-500/20 cursor-pointer font-semibold text-emerald-950 border border-black px-8 py-4 rounded-xl text-sm hover:bg-emerald-500/30 transition-colors">
            Contact Sales
          </button>
        </div>
      </div>
    </section>
  );
}
