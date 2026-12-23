import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown } from 'lucide-react';
import { useSmoothWheelScroll } from '../lib/smoothScroll';

export interface SmoothSelectOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

interface SmoothSelectProps {
  id?: string;
  ariaLabel?: string;
  value: string;
  options: SmoothSelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  menuClassName?: string;
}

export function SmoothSelect({
  id,
  ariaLabel,
  value,
  options,
  onChange,
  placeholder = 'Select...',
  align = 'left',
  className = '',
  menuClassName = '',
}: SmoothSelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>({});

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const portalRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  useSmoothWheelScroll(listRef, open);

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) ?? null,
    [options, value]
  );

  const updateMenuPosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const openUpward = spaceBelow < 250 && spaceAbove > spaceBelow;
    const minWidth = Math.max(rect.width, 160);

    const style: React.CSSProperties = {
      position: 'fixed',
      minWidth: `${minWidth}px`,
      maxWidth: 'min(92vw, 24rem)',
      zIndex: 70,
    };

    if (openUpward) {
      style.bottom = `${window.innerHeight - rect.top + 6}px`;
    } else {
      style.top = `${rect.bottom + 6}px`;
    }

    if (align === 'center') {
      const centerX = rect.left + rect.width / 2;
      const clampedX = Math.max(12 + minWidth / 2, Math.min(window.innerWidth - 12 - minWidth / 2, centerX));
      style.left = `${clampedX}px`;
      style.transform = 'translateX(-50%)';
    } else if (align === 'right') {
      style.right = `${Math.max(12, window.innerWidth - rect.right)}px`;
    } else {
      style.left = `${Math.max(12, Math.min(window.innerWidth - minWidth - 12, rect.left))}px`;
    }

    setMenuStyle(style);
  }, [align]);

  useLayoutEffect(() => {
    if (!open) return;
    updateMenuPosition();
  }, [open, updateMenuPosition]);

  useEffect(() => {
    if (!open) return;

    const currentIdx = Math.max(
      0,
      options.findIndex((opt) => opt.value === value)
    );
    setActiveIndex(currentIdx);

    const raf = requestAnimationFrame(() => {
      const list = listRef.current;
      const target = list?.children[currentIdx] as HTMLElement | undefined;
      target?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        portalRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };

    const handleReposition = () => updateMenuPosition();

    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [open, options, value, updateMenuPosition]);

  const scrollOptionIntoView = (idx: number) => {
    const list = listRef.current;
    const el = list?.children[idx] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (
        e.key === 'ArrowDown' ||
        e.key === 'ArrowUp' ||
        e.key === 'Enter' ||
        e.key === ' '
      ) {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = Math.min(options.length - 1, activeIndex + 1);
      setActiveIndex(next);
      scrollOptionIntoView(next);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = Math.max(0, activeIndex - 1);
      setActiveIndex(prev);
      scrollOptionIntoView(prev);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
      scrollOptionIntoView(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      const last = Math.max(0, options.length - 1);
      setActiveIndex(last);
      scrollOptionIntoView(last);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const chosen = options[activeIndex];
      if (chosen) {
        onChange(chosen.value);
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
  };

  return (
    <div
      onKeyDown={handleKeyDown}
      className={`relative inline-block text-start ${className}`}
    >
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full inline-flex items-center justify-between gap-2 rounded border border-parchment-400 bg-white/95 hover:bg-white px-3 py-1.5 text-sm text-parchment-900 focus:outline-none focus:border-ember-500 transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-2 min-w-0 truncate">
          {selectedOption?.icon}
          <span className="truncate">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 text-parchment-600 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open &&
        createPortal(
          <div ref={portalRef} style={menuStyle}>
            <div
              ref={listRef}
              role="listbox"
              className={`ase-pop-menu scroll-smooth max-h-60 overflow-y-auto rounded-md border border-parchment-400 bg-[#fdf8ed] shadow-xl py-1 divide-y divide-parchment-300/40 ${menuClassName}`}
            >
              {options.map((opt, idx) => {
                const isSelected = opt.value === value;
                const isHighlighted = idx === activeIndex;
                return (
                  <button
                    key={`${opt.value}-${idx}`}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 text-xs sm:text-sm text-start transition-colors duration-100 ${
                      isSelected
                        ? 'bg-ember-500/15 font-bold text-ember-900'
                        : isHighlighted
                        ? 'bg-parchment-200/75 text-parchment-900'
                        : 'text-parchment-900 hover:bg-parchment-200/60'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0 truncate">
                      {opt.icon}
                      <span className="truncate">{opt.label}</span>
                    </span>
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 shrink-0 text-ember-600" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
