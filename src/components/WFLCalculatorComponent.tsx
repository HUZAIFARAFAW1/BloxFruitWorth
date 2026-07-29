'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { formatValue } from '@/lib/format';
import rawItems from '@/lib/items';

interface CalculatorItem {
  id: string;
  name: string;
  value: number;
  price: number;
  demand: number;
  category: string;
  img: string;
}

interface ItemInstance extends CalculatorItem {
  instanceId: number;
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

const ALL_ITEMS: CalculatorItem[] = (rawItems.items as { id: string; name: string; valueBeli: number; robuxValue: number; demand: string; category: string; imageUrl: string }[]).map((item): CalculatorItem => ({
  id: item.id,
  name: item.name,
  value: item.valueBeli,
  price: item.robuxValue,
  demand: mapDemand(item.demand),
  category: mapCategory(item.category),
  img: item.imageUrl,
}));

function calculateWFL(youVal: number, themVal: number): { label: string; classes: string; percent: string } {
  if (youVal === 0 && themVal === 0) {
    return {
      label: 'Null',
      classes: 'bg-surface-container-highest border-white/10 text-on-surface scale-100 shadow-xl',
      percent: '0%',
    };
  }
  const diff = ((themVal - youVal) / (youVal || 1)) * 100;
  const clamped = Math.max(-100, Math.min(100, diff));
  const sign = clamped > 0 ? '+' : '';
  const percent = sign + clamped.toFixed(1) + '%';

  if (diff > 30) {
    return {
      label: 'Big Win',
      classes: 'bg-status-success/20 border-status-success text-status-success scale-125 shadow-[0_0_20px_rgba(0,230,118,0.3)]',
      percent,
    };
  }
  if (diff > 15) {
    return {
      label: 'Med Win',
      classes: 'bg-status-success/15 border-status-success/50 text-status-success scale-110',
      percent,
    };
  }
  if (diff > 5) {
    return {
      label: 'Small Win',
      classes: 'bg-status-success/10 border-status-success/50 text-status-success scale-105',
      percent,
    };
  }
  if (diff < -45) {
    return {
      label: 'Big Lose',
      classes: 'bg-status-error/20 border-status-error text-status-error scale-125 shadow-[0_0_20px_rgba(255,82,82,0.3)]',
      percent,
    };
  }
  if (diff < -30) {
    return {
      label: 'Med Lose',
      classes: 'bg-status-error/15 border-status-error/50 text-status-error scale-110',
      percent,
    };
  }
  if (diff < -15) {
    return {
      label: 'Small Lose',
      classes: 'bg-status-error/10 border-status-error/50 text-status-error scale-105',
      percent,
    };
  }
  return {
    label: 'Null',
    classes: 'bg-surface-container-highest border-white/10 text-on-surface scale-100 shadow-xl',
    percent,
  };
}

function SidePanel({
  side,
  label,
  sideLabel,
  accentColor,
  items,
  totalValue,
  totalPrice,
  avgDemand,
  onAdd,
  onRemove,
}: {
  side: 'you' | 'them';
  label: string;
  sideLabel: string;
  accentColor: 'primary' | 'secondary';
  items: ItemInstance[];
  totalValue: number;
  totalPrice: number;
  avgDemand: number;
  onAdd: () => void;
  onRemove: (instanceId: number) => void;
}) {
  const glowClass = accentColor === 'primary' ? 'bg-primary/5 group-hover:bg-primary/10' : 'bg-secondary/5 group-hover:bg-secondary/10';
  const barColor = accentColor === 'primary' ? 'bg-primary' : 'bg-secondary';
  const borderColor = accentColor === 'primary' ? 'border-primary/30 hover:border-primary hover:bg-primary/5' : 'border-secondary/30 hover:border-secondary hover:bg-secondary/5';
  const textColor = accentColor === 'primary' ? 'text-primary' : 'text-secondary';
  const emptyIcon = side === 'you' ? 'inventory_2' : 'diversity_3';
  const emptyText = side === 'you' ? 'Add items to your side' : 'Add items to their side';

  return (
    <div className="flex flex-col gap-6 bg-surface-container/30 backdrop-blur-xl rounded-3xl p-8 border border-white/5 shadow-2xl relative overflow-hidden group">
      <div className={`absolute top-0 ${side === 'you' ? 'right-0' : 'left-0'} w-32 h-32 ${glowClass} blur-[80px] rounded-full transition-colors`} />
      <div className="flex justify-between items-end">
        <div>
          <span className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${textColor} mb-1 block`}>{sideLabel}</span>
          <h2 className="text-3xl font-bold text-on-surface">{label}</h2>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-accent-gold">{formatValue(totalValue)}</div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-on-surface-variant">Value Total</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/5">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-on-surface-variant block mb-1">Price Total</span>
          <span className="text-sm font-medium text-on-surface">${formatValue(totalPrice)}</span>
        </div>
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-on-surface-variant block mb-1">Avg Demand</span>
          <div className="w-full h-1.5 bg-white/10 rounded-full mt-2 overflow-hidden">
            <div className={`h-full ${barColor} transition-all duration-500 rounded-full`} style={{ width: `${avgDemand}%` }} />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 min-h-[300px]" id={`${side}-items`}>
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-2xl p-8 text-center opacity-50">
            <span className="material-symbols-outlined text-4xl mb-2">{emptyIcon}</span>
            <p className="text-base text-on-surface-variant">{emptyText}</p>
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.instanceId}
              className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-surface-container overflow-hidden shrink-0 flex items-center justify-center">
                  {item.img && (item.img.startsWith('http') || item.img.startsWith('/')) ? (
                    <img src={item.img} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-xs font-bold text-on-surface-variant">{item.name[0]}</span>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-on-surface truncate">{item.name}</div>
                  <div className="text-[10px] font-semibold text-accent-gold">{formatValue(item.value)}</div>
                </div>
              </div>
              <button onClick={() => onRemove(item.instanceId)} aria-label={`Remove ${item.name}`} className="p-2 hover:text-status-error transition-colors shrink-0 min-w-10 min-h-10 flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">close</span>
              </button>
            </div>
          ))
        )}
      </div>
      <button
        onClick={onAdd}
        className={`w-full py-4 rounded-2xl border-2 border-dashed ${borderColor} transition-all flex items-center justify-center gap-2 ${textColor} text-sm font-medium`}
      >
        <span className="material-symbols-outlined">add_circle</span>
        Add Item
      </button>
    </div>
  );
}

export default function WFLCalculatorComponent() {
  const [you, setYou] = useState<ItemInstance[]>([]);
  const [them, setThem] = useState<ItemInstance[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentSide, setCurrentSide] = useState<'you' | 'them'>('you');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setSearch('');
    setCategory('all');
  }, []);

  const openModal = useCallback((side: 'you' | 'them') => {
    setCurrentSide(side);
    setSearch('');
    setCategory('all');
    setModalOpen(true);
  }, []);

  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = 'hidden';
      const handler = (e: KeyboardEvent) => {
        if (e.key === 'Escape') closeModal();
      };
      window.addEventListener('keydown', handler);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handler);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [modalOpen, closeModal]);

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
    (item: CalculatorItem) => {
      const instance: ItemInstance = { ...item, instanceId: Date.now() + Math.random() };
      if (currentSide === 'you') {
        setYou((prev) => [...prev, instance]);
      } else {
        setThem((prev) => [...prev, instance]);
      }
      closeModal();
    },
    [currentSide, closeModal]
  );

  const removeItem = useCallback((side: 'you' | 'them', instanceId: number) => {
    if (side === 'you') {
      setYou((prev) => prev.filter((i) => i.instanceId !== instanceId));
    } else {
      setThem((prev) => prev.filter((i) => i.instanceId !== instanceId));
    }
  }, []);

  const resetCalculator = useCallback(() => {
    setYou([]);
    setThem([]);
  }, []);

  const youTotal = useMemo(() => you.reduce((s, i) => s + i.value, 0), [you]);
  const themTotal = useMemo(() => them.reduce((s, i) => s + i.value, 0), [them]);
  const youPrice = useMemo(() => you.reduce((s, i) => s + i.price, 0), [you]);
  const themPrice = useMemo(() => them.reduce((s, i) => s + i.price, 0), [them]);
  const youDemand = useMemo(() => (you.length > 0 ? (you.reduce((s, i) => s + i.demand, 0) / you.length) * 10 : 0), [you]);
  const themDemand = useMemo(() => (them.length > 0 ? (them.reduce((s, i) => s + i.demand, 0) / them.length) * 10 : 0), [them]);

  const result = useMemo(() => calculateWFL(youTotal, themTotal), [youTotal, themTotal]);

  const tabs = [
    { key: 'all', label: 'All' },
    { key: 'fruits', label: 'Fruits' },
    { key: 'perms', label: 'Perm Fruits' },
    { key: 'gamepasses', label: 'Gamepasses' },
    { key: 'skins', label: 'Skins' },
  ];

  return (
    <section className="px-4 lg:px-8 pb-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-start">
          <SidePanel
            side="you"
            label="You"
            sideLabel="Your Side"
            accentColor="primary"
            items={you}
            totalValue={youTotal}
            totalPrice={youPrice}
            avgDemand={youDemand}
            onAdd={() => openModal('you')}
            onRemove={(id) => removeItem('you', id)}
          />

          <div className="flex lg:flex-col items-center justify-center gap-6 py-8 lg:py-0">
            <div className="hidden lg:block w-[1px] h-32 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
            <div className="flex flex-col items-center gap-4">
              <div
                className={`px-6 py-3 rounded-full border font-bold text-xl shadow-xl transition-all duration-300 ${result.classes}`}
              >
                {result.label}
              </div>
              <div className="flex flex-col items-center gap-2 bg-surface-alt/50 p-4 rounded-2xl border border-white/5 min-w-[160px]">
                <div className="flex flex-col items-center">
                  <span className="text-sm font-medium text-on-surface-variant">Difference</span>
                  <span className="text-2xl font-bold text-on-surface">{result.percent}</span>
                </div>
              </div>
              <div className="flex lg:flex-col gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" style={{ animationDelay: '200ms' }} />
                <div className="w-2 h-2 rounded-full bg-accent-gold animate-pulse" style={{ animationDelay: '400ms' }} />
              </div>
            </div>
            <div className="hidden lg:block w-[1px] h-32 bg-gradient-to-t from-transparent via-white/10 to-transparent" />
          </div>

          <SidePanel
            side="them"
            label="Them"
            sideLabel="Their Side"
            accentColor="secondary"
            items={them}
            totalValue={themTotal}
            totalPrice={themPrice}
            avgDemand={themDemand}
            onAdd={() => openModal('them')}
            onRemove={(id) => removeItem('them', id)}
          />
        </div>

        <div className="mt-12 flex justify-center">
          <button
            onClick={resetCalculator}
            className="group flex items-center gap-2 px-8 py-3 bg-white/5 hover:bg-status-error/10 text-on-surface-variant hover:text-status-error rounded-xl transition-all border border-white/10 hover:border-status-error/30"
          >
            <span className="material-symbols-outlined transition-transform group-hover:rotate-180">restart_alt</span>
            <span className="text-sm font-medium">Reset Calculator</span>
          </button>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-md" onClick={closeModal} aria-label="Close modal" />
          <div className="relative w-full max-w-2xl bg-surface-container-high rounded-3xl border border-white/10 shadow-[0_32px_64px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col max-h-[819px]" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div className="p-6 border-b border-white/5 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <h3 id="modal-title" className="text-2xl font-bold text-on-surface">Select Item</h3>
                <button onClick={closeModal} aria-label="Close modal" className="p-2 hover:bg-white/5 rounded-full transition-colors min-w-10 min-h-10 flex items-center justify-center">
                  <span className="material-symbols-outlined" aria-hidden="true">close</span>
                </button>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" aria-hidden="true">search</span>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search items by name..."
                  aria-label="Search items by name"
                  className="w-full bg-surface-alt border border-white/10 rounded-xl py-3 pl-12 pr-4 text-on-surface focus:outline-none focus:border-primary transition-colors text-base"
                  autoFocus
                />
              </div>
              <div className="flex gap-2">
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
    </section>
  );
}
