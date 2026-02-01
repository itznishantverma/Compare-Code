import React from 'react';
import * as Diff from 'diff';

interface DiffViewerProps {
  code1: string;
  code2: string;
  label1: string;
  label2: string;
}

export const DiffViewer: React.FC<DiffViewerProps> = ({
  code1,
  code2,
  label1,
  label2,
}) => {
  const diff = Diff.diffLines(code1, code2);

  let line1 = 1;
  let line2 = 1;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
        <h3 className="font-semibold text-gray-800">Comparison Result</h3>
        <p className="text-sm text-gray-600 mt-1">
          Comparing: <span className="font-medium">{label1}</span> vs{' '}
          <span className="font-medium">{label2}</span>
        </p>
      </div>
      <div className="overflow-auto max-h-[600px]">
        <div className="flex">
          {/* Left side - Original */}
          <div className="flex-1 border-r border-gray-200">
            <div className="sticky top-0 bg-gray-100 px-4 py-2 border-b border-gray-200 font-medium text-sm text-gray-700">
              {label1}
            </div>
            <div className="font-mono text-sm">
              {diff.map((part, index) => {
                if (part.removed) {
                  const lines = part.value.split('\n').filter((_, i, arr) => i < arr.length - 1 || part.value.endsWith('\n'));
                  const startLine = line1;
                  line1 += lines.length;
                  return (
                    <div key={index} className="bg-red-50">
                      {lines.map((line, i) => (
                        <div key={i} className="flex hover:bg-red-100">
                          <span className="inline-block w-12 px-2 py-1 text-right text-gray-500 bg-red-100 border-r border-red-200 select-none">
                            {startLine + i}
                          </span>
                          <span className="px-4 py-1 flex-1 whitespace-pre-wrap break-all">
                            <span className="bg-red-200">{line || ' '}</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  );
                } else if (!part.added) {
                  const lines = part.value.split('\n').filter((_, i, arr) => i < arr.length - 1 || part.value.endsWith('\n'));
                  const startLine = line1;
                  line1 += lines.length;
                  return (
                    <div key={index}>
                      {lines.map((line, i) => (
                        <div key={i} className="flex hover:bg-gray-50">
                          <span className="inline-block w-12 px-2 py-1 text-right text-gray-400 bg-gray-50 border-r border-gray-200 select-none">
                            {startLine + i}
                          </span>
                          <span className="px-4 py-1 flex-1 text-gray-700 whitespace-pre-wrap break-all">
                            {line || ' '}
                          </span>
                        </div>
                      ))}
                    </div>
                  );
                } else {
                  const lines = part.value.split('\n').filter((_, i, arr) => i < arr.length - 1 || part.value.endsWith('\n'));
                  return (
                    <div key={index} className="bg-gray-50">
                      {lines.map((_, i) => (
                        <div key={i} className="flex">
                          <span className="inline-block w-12 px-2 py-1 text-right text-gray-300 bg-gray-100 border-r border-gray-200 select-none">

                          </span>
                          <span className="px-4 py-1 flex-1 text-gray-400 whitespace-pre-wrap break-all">

                          </span>
                        </div>
                      ))}
                    </div>
                  );
                }
              })}
            </div>
          </div>

          {/* Right side - Modified */}
          <div className="flex-1">
            <div className="sticky top-0 bg-gray-100 px-4 py-2 border-b border-gray-200 font-medium text-sm text-gray-700">
              {label2}
            </div>
            <div className="font-mono text-sm">
              {diff.map((part, index) => {
                if (part.added) {
                  const lines = part.value.split('\n').filter((_, i, arr) => i < arr.length - 1 || part.value.endsWith('\n'));
                  const startLine = line2;
                  line2 += lines.length;
                  return (
                    <div key={index} className="bg-green-50">
                      {lines.map((line, i) => (
                        <div key={i} className="flex hover:bg-green-100">
                          <span className="inline-block w-12 px-2 py-1 text-right text-gray-500 bg-green-100 border-r border-green-200 select-none">
                            {startLine + i}
                          </span>
                          <span className="px-4 py-1 flex-1 whitespace-pre-wrap break-all">
                            <span className="bg-green-200">{line || ' '}</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  );
                } else if (!part.removed) {
                  const lines = part.value.split('\n').filter((_, i, arr) => i < arr.length - 1 || part.value.endsWith('\n'));
                  const startLine = line2;
                  line2 += lines.length;
                  return (
                    <div key={index}>
                      {lines.map((line, i) => (
                        <div key={i} className="flex hover:bg-gray-50">
                          <span className="inline-block w-12 px-2 py-1 text-right text-gray-400 bg-gray-50 border-r border-gray-200 select-none">
                            {startLine + i}
                          </span>
                          <span className="px-4 py-1 flex-1 text-gray-700 whitespace-pre-wrap break-all">
                            {line || ' '}
                          </span>
                        </div>
                      ))}
                    </div>
                  );
                } else {
                  const lines = part.value.split('\n').filter((_, i, arr) => i < arr.length - 1 || part.value.endsWith('\n'));
                  return (
                    <div key={index} className="bg-gray-50">
                      {lines.map((_, i) => (
                        <div key={i} className="flex">
                          <span className="inline-block w-12 px-2 py-1 text-right text-gray-300 bg-gray-100 border-r border-gray-200 select-none">

                          </span>
                          <span className="px-4 py-1 flex-1 text-gray-400 whitespace-pre-wrap break-all">

                          </span>
                        </div>
                      ))}
                    </div>
                  );
                }
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 text-sm text-gray-600">
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-200 border border-green-300 rounded"></div>
            <span>Added</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-200 border border-red-300 rounded"></div>
            <span>Removed</span>
          </div>
        </div>
      </div>
    </div>
  );
};
