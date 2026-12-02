import { useEffect, useState } from "react";
import { diffLines } from "diff";
import ComparisonResult from "./ComparisonResult";
import CodeEditor from "./CodeEditor";
import DiffViewer from "./DiffViewer";
import { analyzeCode, reviewPullRequest } from "../services/gemini";
import { exportPDF } from "../utils/exportPdf";
import type { Comparison } from "../pages/Home";
import { fetchPullRequest } from "../services/github";

interface Props {
  selectedComparison: Comparison | null;
}

const EditorSection = ({ selectedComparison }: Props) => {
  const [originalCode, setOriginalCode] = useState(
    "// Write your code here...",
  );
  const [modifiedCode, setModifiedCode] = useState(
    "// Write your code here...",
  );
  const [result, setResult] = useState<{
    similarity: number;
    added: number;
    removed: number;
    modified: number;
  } | null>(null);
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("cpp");
  const [prUrl, setPrUrl] = useState("");

  type GitHubFile = {
    filename: string;
    originalContent: string;
    modifiedContent: string;
  };

  const [githubFiles, setGithubFiles] = useState<GitHubFile[]>([]);
  const openGithubFile = (file: GitHubFile) => {
    setOriginalCode(file.originalContent);
    setModifiedCode(file.modifiedContent);
  };

  const [loadingPR, setLoadingPR] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    if (!selectedComparison) return;

    setOriginalCode(selectedComparison.originalCode);
    setModifiedCode(selectedComparison.modifiedCode);
    setLanguage(selectedComparison.language);
    setAnalysis(selectedComparison.aiResponse);

    const changes = diffLines(
      selectedComparison.originalCode,
      selectedComparison.modifiedCode,
    );

    let added = 0;
    let removed = 0;
    let modified = 0;

    for (let i = 0; i < changes.length; i++) {
      if (changes[i].added) {
        added += changes[i].count || 0;
      } else if (changes[i].removed) {
        removed += changes[i].count || 0;

        if (i + 1 < changes.length && changes[i + 1].added) {
          modified += Math.min(
            changes[i].count || 0,
            changes[i + 1].count || 0,
          );
        }
      }
    }

    const totalLines = Math.max(
      selectedComparison.originalCode.split("\n").length,
      selectedComparison.modifiedCode.split("\n").length,
    );

    const similarity = Math.max(
      0,
      Math.round(((totalLines - added - removed) / totalLines) * 100),
    );

    setResult({
      similarity,
      added,
      removed,
      modified,
    });
  }, [selectedComparison]);
  const handleFetchPR = async () => {
    if (!prUrl.trim()) {
      alert("Enter GitHub PR URL");
      return;
    }

    try {
      setLoadingPR(true);

      const data = await fetchPullRequest(prUrl);

      setGithubFiles(data.files);

      if (data.files.length > 0) {
        setOriginalCode(data.files[0].originalContent);
        setModifiedCode(data.files[0].modifiedContent);
      } else {
        console.log("No files returned!");
      }
    } catch (err) {
      console.error("FETCH PR ERROR");
      console.error(err);
      alert("Failed to fetch Pull Request");
    } finally {
      setLoadingPR(false);
    }
  };
  const handleCompare = async () => {
    const changes = diffLines(originalCode, modifiedCode);

    let added = 0;
    let removed = 0;
    let modified = 0;

    for (let i = 0; i < changes.length; i++) {
      if (changes[i].added) {
        added += changes[i].count || 0;
      } else if (changes[i].removed) {
        removed += changes[i].count || 0;

        if (i + 1 < changes.length && changes[i + 1].added) {
          modified += Math.min(
            changes[i].count || 0,
            changes[i + 1].count || 0,
          );
        }
      }
    }

    const totalLines = Math.max(
      originalCode.split("\n").length,
      modifiedCode.split("\n").length,
    );

    const similarity = Math.max(
      0,
      Math.round(((totalLines - added - removed) / totalLines) * 100),
    );

    setResult({
      similarity,
      added,
      removed,
      modified,
    });
    setLoading(true);

    try {
      const aiResponse = await analyzeCode(
        originalCode,
        modifiedCode,
        language,
      );
      setAnalysis(aiResponse);
    } catch (error) {
      console.error(error);
      setAnalysis("Failed to generate AI analysis.");
    } finally {
      setLoading(false);
    }
  };
  const handleReviewPR = async () => {
    if (githubFiles.length === 0) {
      alert("Fetch a Pull Request first.");
      return;
    }

    setLoading(true);

    try {
      const response = await reviewPullRequest(githubFiles);

      setAnalysis(response);
    } catch (err) {
      console.error("Review PR Error:");
      console.error(err);

      setAnalysis("Failed to review PR.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-8 rounded-xl border border-[#344763] bg-[#1b2b49] p-5">
        <h2 className="mb-4 text-xl font-bold text-[#f4ede0]">
          GitHub Pull Request
        </h2>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={prUrl}
            onChange={(e) => setPrUrl(e.target.value)}
            placeholder="https://github.com/owner/repo/pull/1"
            className="min-w-0 flex-1 rounded-lg border border-[#415471] bg-[#14213d] px-4 py-3 text-[#f4ede0]"
          />

          <button
            onClick={handleFetchPR}
            disabled={loadingPR}
            className="rounded-lg bg-[#ff6b58] px-6 py-3 font-semibold text-[#14213d] transition hover:bg-[#ff8c79] disabled:opacity-50"
          >
            {loadingPR ? "Fetching..." : "Fetch PR"}
          </button>
        </div>
      </div>
      <div className="mb-6 flex justify-end">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="rounded-lg border border-[#415471] bg-[#1b2b49] px-4 py-2 text-[#f4ede0]"
        >
          <option value="cpp">C++</option>
          <option value="java">Java</option>
          <option value="python">Python</option>
          <option value="javascript">JavaScript</option>
        </select>
      </div>
      <div className="flex flex-col lg:flex-row gap-6">
        <CodeEditor
          title="Original Code"
          code={originalCode}
          setCode={setOriginalCode}
          language={language}
        />

        <CodeEditor
          title="Modified Code"
          code={modifiedCode}
          setCode={setModifiedCode}
          language={language}
        />
      </div>
      {githubFiles.length > 0 && (
        <div className="mt-8 rounded-xl border border-[#344763] bg-[#1b2b49] p-5">
          <h2 className="mb-4 text-xl font-bold text-[#f4ede0]">Changed Files</h2>

          <div className="space-y-2">
            {githubFiles.map((file) => (
              <button
                key={file.filename}
                onClick={() => openGithubFile(file)}
                className="w-full rounded-lg border border-[#415471] bg-[#14213d] p-3 text-left text-[#f4ede0] transition hover:border-[#ff6b58] hover:bg-[#233553]"
              >
                📄 {file.filename}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
        <button
          onClick={handleCompare}
          disabled={loading}
          className="group w-full sm:w-auto rounded-xl bg-[#ff6b58] px-8 py-4 text-lg font-semibold text-[#14213d] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff8c79] hover:shadow-[#ff6b58]/20 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="h-5 w-5 animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
              Comparing...
            </span>
          ) : (
            "🚀 Compare Code"
          )}
        </button>
        <button
          onClick={handleReviewPR}
          disabled={loading || githubFiles.length === 0}
          className="rounded-xl border border-[#82545b] bg-[#233553] px-8 py-4 text-lg font-semibold text-[#ff6b58] transition hover:bg-[#38405a] disabled:opacity-50"
        >
          {loading ? "Reviewing..." : "Review Entire PR"}
        </button>
        <button
          onClick={() =>
            result &&
            exportPDF({
              similarity: result.similarity,
              added: result.added,
              removed: result.removed,
              modified: result.modified,
              analysis,
              language,
              originalCode,
              modifiedCode,
            })
          }
          className="rounded-xl border border-[#415471] bg-[#1b2b49] px-8 py-4 text-lg font-semibold text-[#f4ede0] transition hover:border-[#ff6b58]"
        >
          Export PDF
        </button>
      </div>
      {result && (
        <ComparisonResult
          similarity={result.similarity}
          added={result.added}
          removed={result.removed}
          modified={result.modified}
          analysis={analysis}
          loading={loading}
        />
      )}
      {result && (
        <DiffViewer
          original={originalCode}
          modified={modifiedCode}
          language={language}
        />
      )}
    </section>
  );
};

export default EditorSection;
