import { Bot, Code2, GitPullRequest, FileDown, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative isolate overflow-hidden py-16 text-center md:py-24">
      <div aria-hidden="true" className="codelens-hero-glow absolute inset-0 -z-10" />
      <div className="mx-auto max-w-5xl px-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#ff6b58]/30 bg-[#ff6b58]/10 px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#ff6b58]">
          <Sparkles size={14} /> AI-Powered Developer Tool
        </span>

        <h1 className="mt-7 text-5xl font-semibold leading-[1.05] tracking-tight text-[#f4ede0] md:text-7xl">
          Review code smarter
          <br />
          <span className="text-[#ff6b58]">with CodeLens.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#b9c3d3] md:text-lg">
          Compare source code, visualize differences, analyze GitHub pull requests
          and receive AI-powered code reviews using Google Gemini — all from one
          intuitive platform.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          {[
            { Icon: Bot, label: "Gemini AI" },
            { Icon: Code2, label: "Monaco Editor" },
            { Icon: GitPullRequest, label: "GitHub PR Review" },
            { Icon: FileDown, label: "Export PDF" },
          ].map(({ Icon, label }) => (
            <div key={label} className="flex items-center gap-2 rounded-lg border border-[#415471] bg-[#1b2b49]/85 px-4 py-3 text-sm text-[#e3dcd2]">
              <Icon size={17} className="text-[#ff6b58]" /> {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
