'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { formatValue } from '@/lib/format';
import rawItems from '@/lib/items';

interface InventoryItem {
  id: string;
  name: string;
  value: number;
  price: number;
  demand: number;
  category: string;
  img: string;
}

interface InventoryEntry extends InventoryItem {
  instanceId: number;
  addedAt: number;
}

function mapCategory(cat: string): string {
  if (cat === 'Perm Fruits' || cat === 'perms') return 'perms';
  if (cat === 'Gamepasses' || cat === 'gamepasses') return 'gamepasses';
  if (cat === 'Fruit Skins' || cat === 'skins') return 'skins';
  return 'fruits';
}

function mapDemand(d: string): number {
  if (d === 'High') return 10;
  if (d === 'Medium') return 6;
  if (d === 'Low') return 3;
  return 5;
}

const ALL_ITEMS: InventoryItem[] = (rawItems.items as { id: string; name: string; valueBeli: number; robuxValue: number; demand: string; category: string; imageUrl: string }[]).map((item): InventoryItem => ({
  id: item.id,
  name: item.name,
  value: item.valueBeli,
  price: item.robuxValue,
  demand: mapDemand(item.demand),
  category: mapCategory(item.category),
  img: item.imageUrl,
}));

function storageKey(userId: string): string {
  return `bloxfruitsworth_inventory_${userId}`;
}

function loadInventory(userId: string): InventoryEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(storageKey(userId)) || '[]');
  } catch {
    return [];
  }
}

export default function InventoryPanel({ userId, username }: { userId: string; username: string }) {
  const [entries, setEntries] = useState<InventoryEntry[]>(() => loadInventory(userId));
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  useEffect(() => {
    try {
      localStorage.setItem(storageKey(userId), JSON.stringify(entries));
    } catch {
      // storage unavailable — ignore
    }
  }, [entries, userId]);

  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = 'hidden';
      const handler = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setModalOpen(false);
          setSearch('');
          setCategory('all');
        }
      };
      window.addEventListener('keydown', handler);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handler);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [modalOpen]);

  const filteredItems = useMemo(() => {
    let list = ALL_ITEMS;
    if (category !== 'all') {
      list = list.filter((i) => i.category === category);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((i) => i.name.toLowerCase().includes(q));
    }
    return list;
  }, [search, category]);

  const addItem = useCallback(
    (item: InventoryItem) => {
      const entry: InventoryEntry = { ...item, instanceId: Date.now() + Math.random(), addedAt: Date.now() };
      setEntries((prev) => [...prev, entry]);
      setModalOpen(false);
      setSearch('');
      setCategory('all');
    },
    []
  );

  const removeItem = useCallback((instanceId: number) => {
    setEntries((prev) => prev.filter((e) => e.instanceId !== instanceId));
  }, []);

  const clearAll = useCallback(() => {
    if (entries.length > 0 && window.confirm('Remove all items from your inventory?')) {
      setEntries([]);
    }
  }, [entries.length]);

  const totalValue = useMemo(() => entries.reduce((s, e) => s + e.value, 0), [entries]);
  const totalPrice = useMemo(() => entries.reduce((s, e) => s + e.price, 0), [entries]);
  const fruitCount = useMemo(() => entries.filter((e) => e.category === 'fruits').length, [entries]);

  const tabs = [
    { key: 'all', label: 'All' },
    { key: 'fruits', label: 'Fruits' },
    { key: 'perms', label: 'Perm Fruits' },
    { key: 'gamepasses', label: 'Gamepasses' },
    { key: 'skins', label: 'Skins' },
  ];

  return (
    <div className="bg-surface-container/60 backdrop-blur-xl rounded-2xl p-8 border border-white/5">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-on-surface mb-1">My Inventory</h2>
          <p className="text-sm text-on-surface-variant">Track the value of your Blox Fruits collection.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {entries.length > 0 && (
            <button
              onClick={clearAll}
              className="px-4 py-2.5 rounded-lg text-sm font-medium text-on-surface-variant hover:text-status-error hover:bg-status-error/10 border border-white/5 transition-all min-h-11"
            >
              Clear All
            </button>
          )}
          <button
            onClick={() => {
              setSearch('');
              setCategory('all');
              setModalOpen(true);
            }}
            className="flex-1 sm:flex-none px-5 py-2.5 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 text-sm font-medium transition-all border border-primary/30 flex items-center justify-center gap-2 min-h-11"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add_circle</span>
            Add Item
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-surface-container-low rounded-xl p-4 border border-white/5 text-center">
          <p className="text-xl font-bold text-accent-gold truncate">{formatValue(totalValue)}</p>
          <p className="text-xs text-on-surface-variant mt-1">Total Value</p>
        </div>
        <div className="bg-surface-container-low rounded-xl p-4 border border-white/5 text-center">
          <p className="text-xl font-bold text-on-surface truncate">${formatValue(totalPrice)}</p>
          <p className="text-xs text-on-surface-variant mt-1">Robux Price</p>
        </div>
        <div className="bg-surface-container-low rounded-xl p-4 border border-white/5 text-center">
          <p className="text-xl font-bold text-primary-container truncate">{entries.length}</p>
          <p className="text-xs text-on-surface-variant mt-1">Items Owned</p>
        </div>
        <div className="bg-surface-container-low rounded-xl p-4 border border-white/5 text-center">
          <p className="text-xl font-bold text-secondary-container truncate">{fruitCount}</p>
          <p className="text-xs text-on-surface-variant mt-1">Fruits</p>
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-white/5 rounded-2xl opacity-60">
          <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4" style={{ fontVariationSettings: "'wght' 200" }}>inventory_2</span>
          <p className="text-xl font-semibold text-on-surface-variant">Your inventory is empty</p>
          <p className="text-sm text-on-surface-variant mt-1">Add the fruits and items you own to see your total worth.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {entries.map((entry) => (
            <div key={entry.instanceId} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 group">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-lg bg-surface-container overflow-hidden shrink-0 flex items-center justify-center">
                  {entry.img && (entry.img.startsWith('http') || entry.img.startsWith('/')) ? (
                    <img src={entry.img} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-xs font-bold text-on-surface-variant">{entry.name[0]}</span>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-on-surface truncate">{entry.name}</div>
                  <div className="text-xs text-on-surface-variant">
                    <span className="text-accent-gold font-semibold">{formatValue(entry.value)}</span>
                    <span className="mx-1 opacity-40">•</span>
                    <span>${formatValue(entry.price)}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => removeItem(entry.instanceId)}
                aria-label={`Remove ${entry.name} from inventory`}
                className="p-2 hover:text-status-error transition-colors shrink-0 min-w-10 min-h-10 flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">close</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
            onClick={() => {
              setModalOpen(false);
              setSearch('');
              setCategory('all');
            }}
            aria-label="Close modal"
          />
          <div className="relative w-full max-w-2xl bg-surface-container-high rounded-3xl border border-white/10 shadow-[0_32px_64px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col max-h-[calc(100dvh-2rem)] lg:max-h-[819px]" role="dialog" aria-modal="true" aria-labelledby="inventory-modal-title">
            <div className="p-6 border-b border-white/5 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <h3 id="inventory-modal-title" className="text-2xl font-bold text-on-surface">Add to Inventory</h3>
                <button
                  onClick={() => {
                    setModalOpen(false);
                    setSearch('');
                    setCategory('all');
                  }}
                  aria-label="Close modal"
                  className="p-2 hover:bg-white/5 rounded-full transition-colors min-w-10 min-h-10 flex items-center justify-center"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">close</span>
                </button>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" aria-hidden="true">search</span>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search fruits or items by name..."
                  aria-label="Search fruits or items by name"
                  className="w-full bg-surface-alt border border-white/10 rounded-xl py-3 pl-12 pr-4 text-on-surface focus:outline-none focus:border-primary transition-colors text-base"
                  autoFocus
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setCategory(tab.key)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      category === tab.key
                        ? 'bg-primary text-on-primary'
                        : 'bg-white/5 text-on-surface-variant hover:bg-white/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6 grid grid-cols-2 sm:grid-cols-3 gap-4" style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(255,255,255,0.1) transparent' }}>
              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => addItem(item)}
                  className="flex flex-col gap-3 p-4 bg-surface-alt rounded-2xl border border-white/5 hover:border-primary/50 transition-all cursor-pointer group text-left"
                >
                  <div className="aspect-square rounded-xl bg-surface-container overflow-hidden flex items-center justify-center">
                    {item.img && (item.img.startsWith('http') || item.img.startsWith('/')) ? (
                      <img src={item.img} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <span className="text-2xl font-bold text-on-surface-variant">{item.name[0]}</span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-on-surface truncate">{item.name}</div>
                    <div className="text-[11px] font-semibold text-accent-gold">{formatValue(item.value)}</div>
                  </div>
                </button>
              ))}
              {filteredItems.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center py-16 text-on-surface-variant">
                  <span className="material-symbols-outlined text-4xl mb-2">search_off</span>
                  <p className="text-base">No items found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
