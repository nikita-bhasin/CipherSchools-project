import React from 'react';
import { Sandpack, useSandpack } from '@codesandbox/sandpack-react';

interface PreviewProps {
  files: { [key: string]: { code: string } };
}

export const Preview: React.FC<PreviewProps> = ({ files }) => {
  return (
    <div className="h-full flex flex-col">
      <div className="glass-effect border-b border-border-glass px-4 py-3 text-sm font-semibold text-foreground flex items-center shadow-sm">
        <span className="w-3 h-3 bg-secondary rounded-full mr-3 animate-pulse-glow"></span>
        Live Preview
      </div>
      <div className="flex-1 relative">
        <div className="absolute inset-0 border border-border-glass rounded-b-lg overflow-hidden">
          <Sandpack
            template="react"
            files={files}
            options={{
              showNavigator: false,
              showTabs: false,
              showLineNumbers: false,
              showInlineErrors: true,
              showRefreshButton: true,
              autorun: false,
            }}
            customSetup={{
              dependencies: {
                react: '^18.2.0',
                'react-dom': '^18.2.0',
                'react-scripts': '5.0.1',
              },
            }}
            theme={{
              colors: {
                surface1: '#1a1a2e',
                surface2: '#16213e',
                surface3: '#0f3460',
                clickable: '#00e5ff',
                base: '#ffffff',
                disabled: '#b0b0b0',
                hover: '#37d5b7',
                accent: '#ff4757',
              },
              syntax: {
                plain: '#ffffff',
                comment: { color: '#b0b0b0', fontStyle: 'italic' },
                keyword: '#00e5ff',
                tag: '#37d5b7',
                punctuation: '#ffffff',
                definition: '#ff4757',
                property: '#37d5b7',
                static: '#ff4757',
                string: '#37d5b7',
              },
              font: {
                body: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                mono: '"JetBrains Mono", "Fira Code", "Monaco", "Consolas", monospace',
                size: '15px',
                lineHeight: '1.6',
              },
            }}
          />
        </div>
      </div>
    </div>
  );
};
