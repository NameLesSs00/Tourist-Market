"use client";

import React, { useEffect, useState } from "react";
import { FiArrowDown, FiArrowUp, FiCheck } from "react-icons/fi";

interface OrderCellProps {
  order: number;
  disabled?: boolean;
  onChangeOrder: (newOrder: number) => void;
}

/**
 * Reusable Admin DataTable cell for displayOrder management:
 * - Click Up/Down arrows to swap by 1
 * - Click the #order badge to type an exact position (e.g. jump #12 -> #1)
 */
export function OrderCell({
  order,
  disabled = false,
  onChangeOrder,
}: OrderCellProps) {
  const safeOrder = Math.max(1, Number(order) || 1);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(String(safeOrder));

  useEffect(() => {
    setDraft(String(safeOrder));
  }, [safeOrder]);

  const commit = () => {
    const parsed = Math.max(1, Math.floor(Number(draft) || safeOrder));
    setEditing(false);
    setDraft(String(parsed));
    if (parsed !== safeOrder) {
      onChangeOrder(parsed);
    }
  };

  if (editing) {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          commit();
        }}
        className="inline-flex items-center gap-1"
      >
        <input
          type="number"
          min={1}
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setDraft(String(safeOrder));
              setEditing(false);
            }
          }}
          className="h-7 w-14 rounded-md border border-[#0E4A68] bg-white px-1.5 text-center text-xs font-bold text-[#0E4A68] focus:outline-none"
        />
        <button
          type="submit"
          title="Apply order"
          className="rounded-md bg-[#0E4A68] p-1 text-white hover:bg-[#083952] cursor-pointer"
        >
          <FiCheck size={12} />
        </button>
      </form>
    );
  }

  return (
    <div className="inline-flex items-center gap-1">
      <button
        type="button"
        disabled={disabled}
        title="Click to type exact order"
        onClick={() => setEditing(true)}
        className="inline-flex h-7 min-w-8 items-center justify-center rounded-lg bg-[#0E4A68]/10 px-2 text-xs font-bold text-[#0E4A68] hover:bg-[#0E4A68]/20 transition cursor-pointer disabled:opacity-50"
      >
        #{safeOrder}
      </button>
      <button
        type="button"
        title="Move Up"
        disabled={disabled || safeOrder <= 1}
        onClick={() => onChangeOrder(Math.max(1, safeOrder - 1))}
        className="rounded-md border border-slate-200 p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-35 cursor-pointer"
      >
        <FiArrowUp size={13} />
      </button>
      <button
        type="button"
        title="Move Down"
        disabled={disabled}
        onClick={() => onChangeOrder(safeOrder + 1)}
        className="rounded-md border border-slate-200 p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-35 cursor-pointer"
      >
        <FiArrowDown size={13} />
      </button>
    </div>
  );
}

export default OrderCell;
