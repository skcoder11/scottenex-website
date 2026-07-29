import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface TabItem {
  id: string;
  label: string;
  description: string;
  outcome?: string;
}

interface TabExplorerProps {
  tabs: TabItem[];
  className?: string;
}

export function TabExplorer({ tabs, className = '' }: TabExplorerProps) {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const activeContent = tabs.find(t => t.id === activeTab);

  return (
    <div className={className}>
      {/* Desktop Tabs */}
      <div className="hidden md:flex flex-wrap gap-8 border-b border-[var(--line)] mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-4 text-lg font-sans font-medium transition-colors relative outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-1)] rounded-t-sm ${activeTab === tab.id ? 'text-[var(--ink)]' : 'text-[var(--muted-text)] hover:text-[var(--ink)]'}`}
            role="tab"
            aria-selected={activeTab === tab.id}
          >
            {tab.label}
            {activeTab === tab.id && (
              <motion.div 
                layoutId="activeTabUnderline"
                className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-[var(--accent-1)]"
              />
            )}
          </button>
        ))}
      </div>

      {/* Desktop Content */}
      <div className="hidden md:block min-h-[200px] relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 gap-12"
          >
            <div>
              <p className="body-text text-[var(--ink)] mb-6">{activeContent?.description}</p>
            </div>
            {activeContent?.outcome && (
              <div className="p-6 bg-gray-50 border border-[var(--line)] rounded-xl">
                <div className="eyebrow mb-3 text-[var(--muted-text)]">Outcome</div>
                <div className="font-sans font-medium text-lg text-[var(--ink)]">{activeContent.outcome}</div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mobile Accordion */}
      <div className="md:hidden space-y-4">
        {tabs.map((tab) => (
          <div key={tab.id} className="border border-[var(--line)] rounded-xl overflow-hidden bg-[var(--surface)]">
            <button
              onClick={() => setActiveTab(activeTab === tab.id ? '' : tab.id)}
              className="w-full p-5 flex items-center justify-between font-sans font-medium text-[var(--ink)] text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-1)]"
              aria-expanded={activeTab === tab.id}
            >
              {tab.label}
              <ChevronDown 
                size={20} 
                className={`transition-transform duration-300 ${activeTab === tab.id ? 'rotate-180 text-[var(--accent-1)]' : 'text-[var(--muted-text)]'}`} 
              />
            </button>
            <AnimatePresence>
              {activeTab === tab.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-5 pt-0 border-t border-[var(--line)] mt-1">
                    <p className="body-text text-sm mb-4 mt-4">{tab.description}</p>
                    {tab.outcome && (
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="eyebrow mb-2 text-[var(--muted-text)]">Outcome</div>
                        <div className="font-sans font-medium text-[var(--ink)] text-sm">{tab.outcome}</div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
