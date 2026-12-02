import { Loader2, Sparkles, Plus, Minus, Pencil, Percent } from "lucide-react";

interface ComparisonResultProps {
  similarity: number;
  added: number;
  removed: number;
  modified: number;
  analysis: string;
  loading: boolean;
}

const ComparisonResult = ({
  similarity,
  added,
  removed,
  modified,
  analysis,
  loading,
}: ComparisonResultProps) => {
  return (
    <div className="mt-10 rounded-2xl border border-[#344763] bg-[#1b2b49] shadow-xl p-6">
      <h2 className="mb-6 text-3xl font-bold text-[#f4ede0]">Comparison Result</h2>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-green-500/20 bg-[#233553] p-5 transition hover:scale-105">
          <div className="flex items-center gap-2 text-green-400">
            <Percent size={20} />
            <p className="text-sm">Similarity</p>
          </div>
          <p className="mt-2 text-3xl font-bold text-[#f4ede0]">{similarity}%</p>
        </div>

        <div className="rounded-xl border border-emerald-500/20 bg-[#233553] p-5 transition hover:scale-105">
          <div className="flex items-center gap-2 text-emerald-400">
            <Plus size={20} />
            <p className="text-sm">Added</p>
          </div>
          <p className="mt-2 text-3xl font-bold text-[#f4ede0]">{added}</p>
        </div>

        <div className="rounded-xl border border-red-500/20 bg-[#233553] p-5 transition hover:scale-105">
          <div className="flex items-center gap-2 text-red-400">
            <Minus size={20} />
            <p className="text-sm">Removed</p>
          </div>
          <p className="mt-2 text-3xl font-bold text-[#f4ede0]">{removed}</p>
        </div>

        <div className="rounded-xl border border-yellow-500/20 bg-[#233553] p-5 transition hover:scale-105">
          <div className="flex items-center gap-2 text-yellow-400">
            <Pencil size={20} />
            <p className="text-sm">Modified</p>
          </div>
          <p className="mt-2 text-3xl font-bold text-[#f4ede0]">{modified}</p>
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-[#415471] bg-[#233553] p-6">
        <div className="mb-5 flex items-center gap-2">
          <Sparkles className="text-[#ff6b58]" size={22} />
          <h3 className="text-xl font-semibold text-[#f4ede0]">AI Code Review</h3>
        </div>

        {loading ? (
          <div className="flex flex-col items-center py-8">
            <Loader2 className="mb-4 animate-spin text-[#ff6b58]" size={40} />

            <p className="text-lg font-semibold text-[#f4ede0]">
              AI is reviewing your code...
            </p>

            <p className="mt-3 text-center text-[#b9c3d3]">
              Analyzing code structure...
              <br />
              Comparing logic...
              <br />
              Finding improvements...
              <br />
              Generating review...
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-[#415471] bg-[#1b2b49] p-6">
            {analysis ? (
              <div className="space-y-4">
                {analysis.split("\n").map((line, index) => {
                  const text = line.trim();

                  if (!text) return null;

                  if (
                    text.startsWith("Summary") ||
                    text.startsWith("Strength") ||
                    text.startsWith("Issue") ||
                    text.startsWith("Suggestion") ||
                    text.startsWith("Best Practice") ||
                    text.startsWith("Conclusion")
                  ) {
                    return (
                      <h4
                        key={index}
                        className="mt-4 border-l-4 border-[#ff6b58] pl-3 text-lg font-semibold text-[#ffb2a6]"
                      >
                        {text}
                      </h4>
                    );
                  }

                  if (
                    text.startsWith("-") ||
                    text.startsWith("•") ||
                    /^\d+\./.test(text)
                  ) {
                    return (
                      <div
                        key={index}
                        className="rounded-lg bg-[#233553] p-3 text-[#e3dcd2]"
                      >
                        {text}
                      </div>
                    );
                  }

                  return (
                    <p key={index} className="leading-7 text-[#e3dcd2]">
                      {text}
                    </p>
                  );
                })}
              </div>
            ) : (
              <div className="py-10 text-center text-[#a2aec2]">
                Click{" "}
                <span className="font-semibold text-[#ff6b58]">
                  Compare Code
                </span>{" "}
                to generate an AI review.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparisonResult;
