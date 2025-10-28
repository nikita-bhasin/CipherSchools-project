'use client';

import React from 'react';
import { ChevronRight, ChevronDown, File, Folder, FolderOpen, Plus, Trash2 } from 'lucide-react';

interface FileNode {
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
  content?: string;
}

interface FileTreeProps {
  files: FileNode[];
  selectedFile: string;
  onSelectFile: (file: string) => void;
  onUpdateFiles: (files: FileNode[]) => void;
}

export const FileTree: React.FC<FileTreeProps> = ({
  files,
  selectedFile,
  onSelectFile,
  onUpdateFiles,
}) => {
  const [expandedFolders, setExpandedFolders] = React.useState<Set<string>>(new Set(['src', 'public']));

  const toggleFolder = (folderName: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderName)) {
      newExpanded.delete(folderName);
    } else {
      newExpanded.add(folderName);
    }
    setExpandedFolders(newExpanded);
  };

  const getFullPath = (node: FileNode, parentPath: string = ''): string => {
    const currentPath = parentPath ? `${parentPath}/${node.name}` : node.name;
    return currentPath;
  };

  const addFile = (parentPath: string) => {
    const fileName = prompt('Enter file name:');
    if (!fileName) return;

    const updateFiles = (nodes: FileNode[], path: string[]): FileNode[] => {
      if (path.length === 0) {
        return [...nodes, { name: fileName, type: 'file', content: '' }];
      }

      return nodes.map(node => {
        if (node.name === path[0] && node.type === 'folder') {
          return {
            ...node,
            children: updateFiles(node.children || [], path.slice(1))
          };
        }
        return node;
      });
    };

    const pathParts = parentPath.split('/');
    onUpdateFiles(updateFiles(files, pathParts));
  };

  const deleteFile = (filePath: string) => {
    if (!confirm('Are you sure you want to delete this file?')) return;

    const updateFiles = (nodes: FileNode[], path: string[]): FileNode[] => {
      if (path.length === 1) {
        return nodes.filter(node => node.name !== path[0]);
      }

      return nodes.map(node => {
        if (node.name === path[0] && node.type === 'folder') {
          return {
            ...node,
            children: updateFiles(node.children || [], path.slice(1))
          };
        }
        return node;
      });
    };

    const pathParts = filePath.split('/');
    onUpdateFiles(updateFiles(files, pathParts));
  };

  const renderNode = (node: FileNode, parentPath: string = '') => {
    const fullPath = getFullPath(node, parentPath);
    const isExpanded = expandedFolders.has(fullPath);
    const isSelected = selectedFile === fullPath;

    return (
      <div key={fullPath} className="animate-slide-in">
        <div
          className={`flex items-center py-3 px-4 rounded-xl hover:bg-surface-hover cursor-pointer transition-all duration-300 group glass-effect hover:shadow-lg ${
            isSelected ? 'bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/40 shadow-lg shadow-primary/20' : 'hover:border-border-glass'
          }`}
          onClick={() => {
            if (node.type === 'folder') {
              toggleFolder(fullPath);
            } else {
              onSelectFile(fullPath);
            }
          }}
        >
          {node.type === 'folder' ? (
            <>
              <div className={`transition-transform duration-300 ${isExpanded ? 'rotate-90' : ''}`}>
                <ChevronRight size={18} className="text-accent" />
              </div>
              {isExpanded ? <FolderOpen size={18} className="mr-2 text-accent" /> : <Folder size={18} className="mr-2 text-accent" />}
            </>
          ) : (
            <>
              <File size={18} className="mr-2 text-primary" />
            </>
          )}
          <span className="text-sm font-medium">{node.name}</span>
          <div className="ml-auto flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
            {node.type === 'folder' && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addFile(fullPath);
                }}
                className="p-2 hover:bg-accent/20 rounded-lg text-accent transition-all duration-200 hover:scale-110 hover:shadow-md"
                title="Add file"
              >
                <Plus size={14} />
              </button>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteFile(fullPath);
              }}
              className="p-2 hover:bg-secondary/20 rounded-lg text-secondary transition-all duration-200 hover:scale-110 hover:shadow-md"
              title="Delete"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
        {node.type === 'folder' && isExpanded && node.children && (
          <div className="ml-6 mt-2 space-y-1 animate-fade-in">
            {node.children.map(child => renderNode(child, fullPath))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="p-4 h-full">
      <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center">
        <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
        Project Files
      </h3>
      <div className="space-y-1">
        {files.map(node => renderNode(node))}
      </div>
    </div>
  );
};
