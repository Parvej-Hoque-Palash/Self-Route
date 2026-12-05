import { ChevronRight, Compass, Moon, Sun, X } from 'lucide-react';
import type { TreeNode } from '../lib/tree';

interface SidebarProps {
  tree: TreeNode[];
  expanded: Set<string>;
  selectedId: string | null;
  dark: boolean;
  heading: string;
  onToggle: (id: string) => void;
  onSelect: (node: TreeNode) => void;
  onToggleTheme: () => void;
  onClose?: () => void;
}

interface NodeProps extends Omit<SidebarProps, 'tree' | 'dark' | 'heading' | 'onToggleTheme' | 'onClose'> {
  node: TreeNode;
}

const TreeItem = ({ node, expanded, selectedId, onToggle, onSelect }: NodeProps) => {
  const isLeaf = !node.children;
  const isOpen = expanded.has(node.id);
  const isActive = selectedId === node.id;

  const base = 'flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors';
  const cls = isActive
    ? `${base} bg-[#A800E5] font-medium text-white shadow-sm dark:bg-[#9333EA]`
    : `${base} text-[#374151] hover:bg-[#F5E8FF] dark:text-[#D1D5DB] dark:hover:bg-[#2E1049] ${
        isOpen && !isLeaf ? 'font-semibold text-[#111827] dark:text-[#F9FAFB]' : ''
      }`;

  return (
    <li>
      <button
        type="button"
        className={cls}
        aria-expanded={isLeaf ? undefined : isOpen}
        aria-current={isActive ? 'page' : undefined}
        onClick={() => (isLeaf ? onSelect(node) : onToggle(node.id))}
      >
        {node.icon && <span aria-hidden>{node.icon}</span>}
        <span className="flex-1">{node.label}</span>
        {!isLeaf && (
          <ChevronRight
            size={16}
            className={`shrink-0 transition-transform ${isOpen ? 'rotate-90 text-[#A800E5] dark:text-[#B833F5]' : 'text-[#6B7280]'}`}
          />
        )}
      </button>
      {!isLeaf && isOpen && (
        <ul className="ml-3 mt-1 space-y-1 border-l border-[#E5E7EB] pl-1.5 dark:border-[#1F2937]">
          {node.children!.map((c) => (
            <TreeItem
              key={c.id}
              node={c}
             
              expanded={expanded}
              selectedId={selectedId}
              onToggle={onToggle}
              onSelect={onSelect}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

export const Sidebar = ({ tree, expanded, selectedId, dark, heading, onToggle, onSelect, onToggleTheme, onClose }: SidebarProps) => (
  <div className="flex h-full flex-col bg-white dark:bg-[#111827]">
    {onClose && (
    <div className="flex items-start justify-between gap-2 border-b border-[#E5E7EB] px-5 py-5 dark:border-[#1F2937]">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3E8FF] text-[#A800E5] dark:bg-[#2E1049] dark:text-[#B833F5]">
          <Compass size={22} />
        </span>
        <div>
          <p className="text-lg font-bold leading-tight text-[#111827] dark:text-[#F9FAFB]">Self Route</p>
          <p className="text-xs font-medium text-[#A800E5] dark:text-[#B833F5]">Study abroad, no agency needed</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close menu"
        className="rounded-lg p-2 text-[#6B7280] hover:bg-[#F3F4F6] dark:text-[#9CA3AF] dark:hover:bg-[#1F2937]"
      >
        <X size={20} />
      </button>
    </div>
    )}

    <nav aria-label={heading} className="flex-1 overflow-y-auto px-3 py-4">
      <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-[#6B7280] dark:text-[#9CA3AF]">{heading}</p>
      <ul className="space-y-1">
        {tree.map((n) => (
          <TreeItem key={n.id} node={n} expanded={expanded} selectedId={selectedId} onToggle={onToggle} onSelect={onSelect} />
        ))}
      </ul>
    </nav>

    <div className="border-t border-[#E5E7EB] p-3 dark:border-[#1F2937]">
      <button
        type="button"
        onClick={onToggleTheme}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#374151] hover:bg-[#F5E8FF] dark:text-[#D1D5DB] dark:hover:bg-[#2E1049]"
      >
        {dark ? <Sun size={18} /> : <Moon size={18} />}
        {dark ? 'Light Mode' : 'Dark Mode'}
      </button>
    </div>
  </div>
);
