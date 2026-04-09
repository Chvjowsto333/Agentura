/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { useUI } from '@/lib/state';
import StatusDisplay from './StatusDisplay';

export default function Header() {
  const { toggleSidebar } = useUI();

  return (
    <header className="flex items-center justify-between p-4 bg-gray-950 border-b border-gray-800">
      <div className="header-left">
        <StatusDisplay />
      </div>
      <div className="header-right">
        <button
          className="settings-button text-2xl text-gray-400 hover:text-white"
          onClick={toggleSidebar}
          aria-label="Settings"
        >
          <span className="icon">tune</span>
        </button>
      </div>
    </header>
  );
}