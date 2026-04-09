/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { FunctionCall, useSettings, useTools } from '@/lib/state';
import { DEFAULT_LIVE_API_MODEL, AVAILABLE_VOICES } from '@/lib/constants';
import { useLiveAPIContext } from '@/contexts/LiveAPIContext';
import { useState } from 'react';
import ToolEditorModal from './ToolEditorModal';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

const AVAILABLE_MODELS = [
  DEFAULT_LIVE_API_MODEL
];

export default function Sidebar() {
  const { systemPrompt, model, voice, setSystemPrompt, setModel, setVoice } =
    useSettings();
  const { tools, toggleTool, addTool, removeTool, updateTool } = useTools();
  const { connected } = useLiveAPIContext();

  const [editingTool, setEditingTool] = useState<FunctionCall | null>(null);

  const handleSaveTool = (updatedTool: FunctionCall) => {
    if (editingTool) {
      updateTool(editingTool.name, updatedTool);
    }
    setEditingTool(null);
  };

  return (
    <ScrollArea className="h-full p-4">
      <h3 className="text-lg font-semibold mb-4">Settings</h3>
      <div className="space-y-4">
        <fieldset disabled={connected} className="space-y-2">
          <label className="block text-sm font-medium">
            System Prompt
            <textarea
              value={systemPrompt}
              onChange={e => setSystemPrompt(e.target.value)}
              rows={5}
              className="w-full p-2 mt-1 bg-gray-800 rounded-md text-sm"
              placeholder="Describe the role and personality of the AI..."
            />
          </label>
          <label className="block text-sm font-medium">
            Model
            <select value={model} onChange={e => setModel(e.target.value)} className="w-full p-2 mt-1 bg-gray-800 rounded-md text-sm">
              {AVAILABLE_MODELS.map(m => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium">
            Voice
            <select value={voice} onChange={e => setVoice(e.target.value)} className="w-full p-2 mt-1 bg-gray-800 rounded-md text-sm">
              {AVAILABLE_VOICES.map(v => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        </fieldset>
      </div>
      <Separator className="my-4 bg-gray-800" />
      <div className="space-y-4">
        <h4 className="text-sm font-semibold">Tools</h4>
        <div className="space-y-2">
          {tools.map(tool => (
            <div key={tool.name} className="flex items-center gap-2 p-2 bg-gray-800 rounded-md">
              <input
                type="checkbox"
                checked={tool.isEnabled}
                onChange={() => toggleTool(tool.name)}
                disabled={connected}
                className="h-4 w-4"
              />
              <span className="text-sm flex-grow truncate">{tool.name}</span>
              <div className="flex gap-1">
                <button onClick={() => setEditingTool(tool)} disabled={connected} className="text-xs p-1 hover:bg-gray-700 rounded">Edit</button>
                <button onClick={() => removeTool(tool.name)} disabled={connected} className="text-xs p-1 hover:bg-gray-700 rounded text-red-400">Del</button>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={addTool}
          className="w-full p-2 bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-medium"
          disabled={connected}
        >
          Add function call
        </button>
      </div>
      {editingTool && (
        <ToolEditorModal
          tool={editingTool}
          onClose={() => setEditingTool(null)}
          onSave={handleSaveTool}
        />
      )}
    </ScrollArea>
  );
}
