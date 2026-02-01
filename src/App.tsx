import React, { useState } from 'react';
import { Plus, GitCompare, FileCode } from 'lucide-react';
import { CodeEditor } from './components/CodeEditor';
import { DiffViewer } from './components/DiffViewer';
import { CodeInput } from './types';

function App() {
  const [codeInputs, setCodeInputs] = useState<CodeInput[]>([
    { id: '1', label: 'Code 1', content: '' },
    { id: '2', label: 'Code 2', content: '' },
  ]);
  const [showComparison, setShowComparison] = useState(false);

  const handleCodeChange = (id: string, content: string) => {
    setCodeInputs((prev) =>
      prev.map((input) =>
        input.id === id ? { ...input, content } : input
      )
    );
  };

  const addCodeInput = () => {
    const newId = (Math.max(...codeInputs.map((i) => parseInt(i.id))) + 1).toString();
    setCodeInputs((prev) => [
      ...prev,
      { id: newId, label: `Code ${newId}`, content: '' },
    ]);
  };

  const removeCodeInput = (id: string) => {
    if (codeInputs.length > 2) {
      setCodeInputs((prev) => prev.filter((input) => input.id !== id));
    }
  };

  const handleCompare = () => {
    const hasContent = codeInputs.some((input) => input.content.trim());
    if (hasContent) {
      setShowComparison(true);
    }
  };

  const handleReset = () => {
    setCodeInputs([
      { id: '1', label: 'Code 1', content: '' },
      { id: '2', label: 'Code 2', content: '' },
    ]);
    setShowComparison(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md">
              <FileCode className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Code Diff Analyzer</h1>
              <p className="text-gray-600 mt-1">Compare code snippets and visualize differences instantly</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Code Editors Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Code Inputs</h2>
            <div className="flex gap-3">
              {codeInputs.length < 5 && (
                <button
                  onClick={addCodeInput}
                  className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition-all shadow-sm hover:shadow"
                >
                  <Plus size={18} />
                  Add Code Block
                </button>
              )}
              <button
                onClick={handleCompare}
                disabled={codeInputs.length < 2}
                className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 font-medium transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <GitCompare size={18} />
                Compare Code
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium transition-all shadow-sm hover:shadow"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {codeInputs.map((input, index) => (
              <div key={input.id} className="h-[400px]">
                <CodeEditor
                  id={input.id}
                  label={input.label}
                  value={input.content}
                  onChange={(content) => handleCodeChange(input.id, content)}
                  onRemove={() => removeCodeInput(input.id)}
                  canRemove={codeInputs.length > 2}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Results */}
        {showComparison && codeInputs.length >= 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">Comparison Results</h2>

            {/* Pairwise comparisons */}
            {codeInputs.slice(0, -1).map((input, index) => (
              <DiffViewer
                key={`${input.id}-${codeInputs[index + 1].id}`}
                code1={input.content}
                code2={codeInputs[index + 1].content}
                label1={input.label}
                label2={codeInputs[index + 1].label}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 py-6 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600 text-sm">
          <p>Paste, upload, or type your code to compare and find differences</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
