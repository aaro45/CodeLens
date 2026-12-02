import Editor from "@monaco-editor/react";

interface CodeEditorProps {
  title: string;
  code: string;
  setCode: React.Dispatch<React.SetStateAction<string>>;
  language: string;
}

const CodeEditor = ({ title, code, setCode, language }: CodeEditorProps) => {
  return (
    <div className="min-w-0 flex-1 overflow-hidden rounded-xl border border-[#363b2e] bg-[#141510]">
      <h2 className="border-b border-[#363b2e] px-4 py-3 text-sm font-semibold text-white">{title}</h2>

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
