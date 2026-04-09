import { useLogStore } from '@/lib/state';

export default function StatusDisplay() {
  const { turns } = useLogStore();
  const lastTurn = turns[turns.length - 1];

  return (
    <div className="flex flex-col gap-1 text-sm font-mono text-gray-300 bg-gray-900 p-3 rounded-lg border border-gray-700">
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${lastTurn?.role === 'agent' ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
        <span className="font-bold text-white">Agent Status:</span>
        <span className={lastTurn?.role === 'agent' ? 'text-green-400' : 'text-gray-400'}>
          {lastTurn ? (lastTurn.role === 'agent' ? 'Processing' : 'Idle') : 'Ready'}
        </span>
      </div>
      <div className="text-xs text-gray-500 truncate max-w-xs">
        {lastTurn ? lastTurn.text : 'Waiting for input...'}
      </div>
    </div>
  );
}
