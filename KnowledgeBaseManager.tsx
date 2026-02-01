/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { Plus, Trash2, ChevronDown, X, ShieldCheck, MessageCircle } from 'lucide-react';
import { URLGroup, AppView } from './types';

interface KnowledgeBaseManagerProps {
  urls: string[];
  onAddUrl: (url: string) => void;
  onRemoveUrl: (url: string) => void;
  maxUrls?: number;
  urlGroups: URLGroup[];
  activeUrlGroupId: string;
  onSetGroupId: (id: string) => void;
  onCloseSidebar?: () => void;
  currentView: AppView;
  onSetView: (view: AppView) => void;
}

const KnowledgeBaseManager: React.FC<KnowledgeBaseManagerProps> = ({ 
  urls, 
  onAddUrl, 
  onRemoveUrl, 
  maxUrls = 20,
  urlGroups,
  activeUrlGroupId,
  onSetGroupId,
  onCloseSidebar,
  currentView,
  onSetView,
}) => {
  const [currentUrlInput, setCurrentUrlInput] = useState('');
  const [error, setError] = useState<string | null>(null);

  const isValidUrl = (urlString: string): boolean => {
    try {
      new URL(urlString);
      return true;
    } catch (e) {
      return false;
    }
  };

  const handleAddUrl = () => {
    if (!currentUrlInput.trim()) {
      setError('URL cannot be empty.');
      return;
    }
    if (!isValidUrl(currentUrlInput)) {
      setError('Invalid URL format.');
      return;
    }
    if (urls.length >= maxUrls) {
      setError(`Max ${maxUrls} URLs reached.`);
      return;
    }
    onAddUrl(currentUrlInput);
    setCurrentUrlInput('');
    setError(null);
  };

  const activeGroupName = urlGroups.find(g => g.id === activeUrlGroupId)?.name || "Unknown Group";

  return (
    <div className="p-4 bg-[#1E1E1E] shadow-md rounded-xl h-full flex flex-col border border-[rgba(255,255,255,0.05)]">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-[#E2E2E2]">Knowledge Base</h2>
        {onCloseSidebar && (
          <button onClick={onCloseSidebar} className="p-1 text-[#A8ABB4] hover:text-white md:hidden">
            <X size={24} />
          </button>
        )}
      </div>

      <nav className="flex flex-col gap-1 mb-6">
        <button
          onClick={() => onSetView('chat')}
          className={`flex items-center gap-2 p-2 rounded-lg transition-colors ${currentView === 'chat' ? 'bg-white/10 text-white' : 'text-[#A8ABB4] hover:bg-white/5'}`}
        >
          <MessageCircle size={18} />
          <span className="text-sm font-medium">Chat with Docs</span>
        </button>
        <button
          onClick={() => onSetView('verification')}
          className={`flex items-center gap-2 p-2 rounded-lg transition-colors ${currentView === 'verification' ? 'bg-white/10 text-white' : 'text-[#A8ABB4] hover:bg-white/5'}`}
        >
          <ShieldCheck size={18} />
          <span className="text-sm font-medium">Verify Site Ownership</span>
        </button>
      </nav>

      {currentView === 'chat' && (
        <>
          <div className="mb-4">
            <label className="block text-xs font-medium text-[#A8ABB4] mb-1.5 uppercase tracking-wider">Active Group</label>
            <div className="relative">
              <select
                value={activeUrlGroupId}
                onChange={(e) => onSetGroupId(e.target.value)}
                className="w-full py-2 pl-3 pr-8 appearance-none border border-[rgba(255,255,255,0.1)] bg-[#2C2C2C] text-[#E2E2E2] rounded-lg text-sm"
              >
                {urlGroups.map(group => (
                  <option key={group.id} value={group.id}>{group.name}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A8ABB4] pointer-events-none" />
            </div>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <input
              type="url"
              value={currentUrlInput}
              onChange={(e) => setCurrentUrlInput(e.target.value)}
              placeholder="https://..."
              className="flex-grow h-9 py-1 px-3 border border-[rgba(255,255,255,0.1)] bg-[#2C2C2C] text-[#E2E2E2] placeholder-[#777777] rounded-lg text-sm"
              onKeyPress={(e) => e.key === 'Enter' && handleAddUrl()}
            />
            <button onClick={handleAddUrl} className="h-9 w-9 p-1.5 bg-white/[.12] hover:bg-white/20 text-white rounded-lg flex items-center justify-center">
              <Plus size={18} />
            </button>
          </div>
          {error && <p className="text-xs text-[#f87171] mb-2">{error}</p>}
          
          <div className="flex-grow overflow-y-auto space-y-2 chat-container">
            {urls.length === 0 && (
              <p className="text-[#777777] text-center py-3 text-sm italic">No URLs in "{activeGroupName}"</p>
            )}
            {urls.map((url) => (
              <div key={url} className="flex items-center justify-between p-2.5 bg-[#2C2C2C] border border-[rgba(255,255,255,0.05)] rounded-lg hover:border-white/10 transition-colors">
                <a href={url} target="_blank" rel="noopener noreferrer" className="text-xs text-[#79B8FF] hover:underline truncate flex-grow">
                  {url}
                </a>
                <button onClick={() => onRemoveUrl(url)} className="p-1 text-[#A8ABB4] hover:text-[#f87171] ml-2">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </>
      )}
      
      {currentView === 'verification' && (
        <div className="flex-grow flex flex-col items-center justify-center text-center p-4">
          <ShieldCheck size={48} className="text-[#A8ABB4] mb-4 opacity-20" />
          <p className="text-sm text-[#A8ABB4]">Switching to the verification tool view. Use the main panel to complete verification.</p>
        </div>
      )}
    </div>
  );
};

export default KnowledgeBaseManager;