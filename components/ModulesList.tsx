'use client';

import { ALL_MODULES, getModulesByCategory, type ModuleInfo } from '@/lib/moduleStatus';

interface ModulesListProps {
  activeModules?: Set<string>;
}

export function ModulesList({ activeModules = new Set() }: ModulesListProps) {
  const categories = getModulesByCategory();
  const implementedCount = ALL_MODULES.filter(m => m.implemented).length;
  const activeCount = activeModules.size;

  return (
    <div className="w-64 bg-gray-900 border-r border-gray-700 h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <h2 className="text-sm font-bold text-gray-100 uppercase tracking-wide mb-3">
          Synth Modules
        </h2>
        {activeCount > 0 && (
          <div className="text-xs text-gray-400">
            <span className="text-cyan-400 font-semibold">{activeCount}</span> active
            {' · '}
            <span className="text-gray-500">{implementedCount} available</span>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <ModuleCategory
          title="Core"
          modules={categories.core}
          activeModules={activeModules}
        />
        <ModuleCategory
          title="Modulation"
          modules={categories.modulation}
          activeModules={activeModules}
        />
        <ModuleCategory
          title="Effects"
          modules={categories.effects}
          activeModules={activeModules}
        />
        <ModuleCategory
          title="Advanced"
          modules={categories.advanced}
          activeModules={activeModules}
        />
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800 text-xs text-gray-600 text-center">
        {ALL_MODULES.length - implementedCount} modules coming soon
      </div>
    </div>
  );
}

interface ModuleCategoryProps {
  title: string;
  modules: ModuleInfo[];
  activeModules: Set<string>;
}

function ModuleCategory({ title, modules, activeModules }: ModuleCategoryProps) {
  return (
    <div>
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
        {title}
      </h3>
      <ul className="space-y-1">
        {modules.map(module => (
          <li key={module.id}>
            <ModuleItem module={module} isActive={activeModules.has(module.id)} />
          </li>
        ))}
      </ul>
    </div>
  );
}

interface ModuleItemProps {
  module: ModuleInfo;
  isActive: boolean;
}

function ModuleItem({ module, isActive }: ModuleItemProps) {
  const baseClasses = "block px-3 py-2 rounded text-sm transition-all duration-200";

  if (!module.implemented) {
    return (
      <div className={`${baseClasses} text-gray-600 cursor-not-allowed flex items-center justify-between`}>
        <span>{module.name}</span>
        {module.comingSoon && (
          <span className="text-xs text-gray-700 bg-gray-800 px-2 py-0.5 rounded">
            Soon
          </span>
        )}
      </div>
    );
  }

  if (isActive) {
    return (
      <div className={`${baseClasses} bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-medium relative`}>
        <div className="flex items-center justify-between">
          <span>{module.name}</span>
          <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className={`${baseClasses} text-gray-400 border border-transparent`}>
      {module.name}
    </div>
  );
}
