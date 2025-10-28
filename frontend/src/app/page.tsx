'use client';

import { useState, useEffect } from 'react';
import { SandpackProvider, useSandpack } from '@codesandbox/sandpack-react';
import { FileTree } from '@/components/FileTree';
import { Editor } from '@/components/Editor';
import { Preview } from '@/components/Preview';

interface FileNode {
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
  content?: string;
}

const HomeContent = () => {
  const { runSandpack } = useSandpack();
  const [files, setFiles] = useState<FileNode[]>([
    {
      name: 'src',
      type: 'folder',
      children: [
        {
          name: 'App.js',
          type: 'file',
          content: `import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to CipherStudio</h1>
        <p>Start building your React app!</p>
      </header>
    </div>
  );
}

export default App;`
        },
        {
          name: 'index.js',
          type: 'file',
          content: `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`
        },
        {
          name: 'App.css',
          type: 'file',
          content: `.App {
  text-align: center;
}

.App-header {
  background-color: #282c34;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: calc(10px + 2vmin);
  color: white;
}`
        }
      ]
    },
    {
      name: 'public',
      type: 'folder',
      children: [
        {
          name: 'index.html',
          type: 'file',
          content: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#000000" />
    <meta name="description" content="CipherStudio - Browser-based React IDE" />
    <title>CipherStudio</title>
  </head>
  <body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>
  </body>
</html>`
        }
      ]
    },
    {
      name: 'package.json',
      type: 'file',
      content: `{
  "name": "cipherstudio-project",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-scripts": "5.0.1"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app",
      "react-app/jest"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  }
}`
    }
  ]);

  const [selectedFile, setSelectedFile] = useState<string>('src/App.js');
  const [projectId, setProjectId] = useState<string>('');

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('projectId');
    if (id) {
      setProjectId(id);
      loadProject(id);
    } else {
      const newId = generateProjectId();
      setProjectId(newId);
      window.history.replaceState(null, '', `?projectId=${newId}`);
    }
  }, []);

  const generateProjectId = () => {
    return Math.random().toString(36).substr(2, 9);
  };

  const loadProject = (id: string) => {
    const saved = localStorage.getItem(`cipherstudio-${id}`);
    if (saved) {
      setFiles(JSON.parse(saved));
    }
  };

  const saveProject = () => {
    localStorage.setItem(`cipherstudio-${projectId}`, JSON.stringify(files));
  };

  const updateFileContent = (filePath: string, content: string) => {
    const updateFiles = (nodes: FileNode[], path: string[]): FileNode[] => {
      return nodes.map(node => {
        if (path.length === 1 && node.name === path[0] && node.type === 'file') {
          return { ...node, content };
        }
        if (node.type === 'folder' && node.children) {
          return { ...node, children: updateFiles(node.children, path.slice(1)) };
        }
        return node;
      });
    };

    const pathParts = filePath.split('/');
    setFiles(updateFiles(files, pathParts));
  };

  const getFileContent = (filePath: string): string => {
    const findFile = (nodes: FileNode[], path: string[]): string => {
      for (const node of nodes) {
        if (path.length === 1 && node.name === path[0] && node.type === 'file') {
          return node.content || '';
        }
        if (node.type === 'folder' && node.children) {
          const result = findFile(node.children, path.slice(1));
          if (result) return result;
        }
      }
      return '';
    };

    const pathParts = filePath.split('/');
    return findFile(files, pathParts);
  };

  const sandpackFiles = () => {
    const result: { [key: string]: { code: string } } = {};
    const traverse = (nodes: FileNode[], path: string = '') => {
      nodes.forEach(node => {
        const fullPath = path ? `${path}/${node.name}` : node.name;
        if (node.type === 'file') {
          result[fullPath] = { code: node.content || '' };
        } else if (node.children) {
          traverse(node.children, fullPath);
        }
      });
    };
    traverse(files);
    return result;
  };

  return (
    <div className="h-screen flex flex-col animate-fade-in">
      <header className="glass-effect px-6 py-4 flex items-center justify-between animate-slide-in">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center animate-pulse-glow shadow-lg">
            <span className="text-white font-bold text-lg">C</span>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-fade-in">
            CipherStudio
          </h1>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-text-muted glass-effect px-4 py-2 rounded-full border border-border-glass">
            Project ID: <span className="text-primary font-mono font-semibold">{projectId}</span>
          </div>
          <button
            onClick={runSandpack}
            className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 border border-green-500/20"
          >
            Run Code
          </button>
          <button
            onClick={saveProject}
            className="px-6 py-3 bg-gradient-to-r from-primary via-accent to-secondary text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 border border-primary/20"
          >
            Save Project
          </button>
        </div>
      </header>
      <div className="flex flex-1 overflow-hidden">
        <div className="w-72 glass-effect border-r border-border-glass shadow-2xl animate-slide-in">
          <FileTree
            files={files}
            selectedFile={selectedFile}
            onSelectFile={setSelectedFile}
            onUpdateFiles={setFiles}
          />
        </div>
        <div className="flex-1 flex flex-col">
          <div className="flex-1 glass-effect border border-border-glass shadow-inner animate-fade-in">
            <Editor
              file={selectedFile}
              content={getFileContent(selectedFile)}
              onChange={(content) => updateFileContent(selectedFile, content)}
            />
          </div>
          <div className="h-1/2 glass-effect border-t border-border-glass shadow-inner animate-fade-in">
            <Preview files={sandpackFiles()} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <SandpackProvider>
      <HomeContent />
    </SandpackProvider>
  );
}
