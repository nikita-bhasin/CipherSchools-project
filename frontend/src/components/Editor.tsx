import React from 'react';
import MonacoEditor from '@monaco-editor/react';

interface EditorProps {
  file: string;
  content: string;
  onChange: (content: string) => void;
}

export const Editor: React.FC<EditorProps> = ({ file, content, onChange }) => {
  const getLanguage = (filename: string): string => {
    const ext = filename.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'js':
      case 'jsx':
        return 'javascript';
      case 'ts':
      case 'tsx':
        return 'typescript';
      case 'css':
        return 'css';
      case 'html':
        return 'html';
      case 'json':
        return 'json';
      default:
        return 'plaintext';
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="glass-effect border-b border-border-glass px-4 py-3 text-sm font-semibold text-foreground flex items-center shadow-sm">
        <span className="w-3 h-3 bg-accent rounded-full mr-3 animate-pulse-glow"></span>
        <span className="font-mono">{file}</span>
      </div>
      <div className="flex-1 relative">
        <div className="absolute inset-0 border border-border-glass rounded-b-lg overflow-hidden">
          <MonacoEditor
            height="100%"
            language={getLanguage(file)}
            value={content}
            onChange={(value) => onChange(value || '')}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 15,
              lineNumbers: 'on',
              roundedSelection: false,
              scrollBeyondLastLine: false,
              automaticLayout: true,
              padding: { top: 20, bottom: 20 },
              fontFamily: "'JetBrains Mono', 'Fira Code', 'Monaco', 'Consolas', monospace",
              fontLigatures: true,
              smoothScrolling: true,
              cursorBlinking: 'smooth',
              renderWhitespace: 'selection',
              bracketPairColorization: { enabled: true },
              wordWrap: 'on',
              folding: true,
              lineDecorationsWidth: 10,
              lineNumbersMinChars: 3,
            }}
          />
        </div>
      </div>
    </div>
  );
};
