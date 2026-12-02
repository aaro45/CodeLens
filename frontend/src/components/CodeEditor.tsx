import Editor from "@monaco-editor/react";

interface CodeEditorProps {
  title: string;
  code: string;
  setCode: React.Dispatch<React.SetStateAction<string>>;
  language: string;
}

const CodeEditor = ({ title, code, setCode, language }: CodeEditorProps) => {
  return (
    <div className="min-w-0 flex-1 overflow-hidden rounded-xl border border-[#415471] bg-[#1b2b49]">
      <h2 className="border-b border-[#415471] px-4 py-3 text-sm font-semibold text-[#f4ede0]">{title}</h2>

      <Editor
        height="500px"
        language={language}
        theme="vs-dark"
        value={code}
        onChange={(value) => setCode(value || "")}
      />
    </div>
  );
};

export default CodeEditor;
