import { FileCode, Tag } from 'lucide-react';

const PolicyCodeViewer = ({ policy }) => {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200">
      {/* Policy Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{policy.name}</h3>
            <p className="text-sm text-gray-600 mt-1">{policy.description}</p>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
            {policy.status}
          </span>
        </div>

        {/* CIS Controls */}
        <div className="mt-4">
          <div className="flex items-center gap-2 mb-2">
            <Tag className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">
              CIS Controls:
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {policy.controls.map((control) => (
              <span
                key={control}
                className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800"
              >
                {control}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Code Viewer */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <FileCode className="w-5 h-5 text-gray-700" />
          <h4 className="text-sm font-semibold text-gray-700">Rego Policy Code</h4>
        </div>
        <div className="bg-gray-900 rounded-lg overflow-hidden">
          <div className="px-4 py-3 bg-gray-800 border-b border-gray-700">
            <span className="text-xs text-gray-400 font-mono">policy.rego</span>
          </div>
          <div className="p-4 overflow-x-auto">
            <pre className="text-sm font-mono">
              <code className="text-gray-300">
                {policy.code.split('\n').map((line, index) => {
                  // Simple syntax highlighting
                  let highlightedLine = line;
                  
                  // Keywords
                  highlightedLine = highlightedLine
                    .replace(/\b(package|import|deny|if|not|contains)\b/g, '<span class="text-purple-400">$1</span>')
                    .replace(/\b(future\.keywords\.if)\b/g, '<span class="text-purple-400">$1</span>');
                  
                  // Strings
                  highlightedLine = highlightedLine
                    .replace(/"([^"]*)"/g, '<span class="text-green-400">"$1"</span>');
                  
                  // Comments
                  highlightedLine = highlightedLine
                    .replace(/#(.*)$/, '<span class="text-gray-500">#$1</span>');
                  
                  // Functions and variables
                  highlightedLine = highlightedLine
                    .replace(/\b(msg|input|arr|elem|mount|key)\b/g, '<span class="text-blue-300">$1</span>');
                  
                  // Operators
                  highlightedLine = highlightedLine
                    .replace(/(:=|!=|==|>|<|\[|\]|\{|\})/g, '<span class="text-yellow-400">$1</span>');

                  return (
                    <div key={index} className="leading-relaxed">
                      <span
                        className="inline-block w-8 text-right mr-4 text-gray-600 select-none"
                      >
                        {index + 1}
                      </span>
                      <span dangerouslySetInnerHTML={{ __html: highlightedLine }} />
                    </div>
                  );
                })}
              </code>
            </pre>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">About Rego:</span> Rego is the policy
            language used by Open Policy Agent (OPA). These policies define the
            security controls that must be met for CIS Benchmark compliance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PolicyCodeViewer;
