"use client";

import React, { useEffect, useMemo, useState } from "react";
import { FiCompass, FiRepeat, FiSave, FiTrash2, FiUsers } from "react-icons/fi";
import {
  useAdminInfoByModuleQuery,
  useDeleteAdminInfoMutation,
  useSaveAdminInfoMutation,
} from "@/features/adminInfo/useAdminInfoAdmin";
import { InfoModule, InfoType, type AdminInfoItem } from "@/models/adminInfo";

interface AgeGroupMeta {
  type: InfoType;
  label: string;
  hint: string;
}

const AGE_GROUPS: AgeGroupMeta[] = [
  { type: InfoType.Adult, label: "Adult", hint: "Standard adult passenger / guest age" },
  { type: InfoType.Child, label: "Child", hint: "Child age range (e.g. 3 to 11)" },
  { type: InfoType.Inf, label: "Infant", hint: "Infant age range (e.g. 0 to 2)" },
];

const MODULE_TABS = [
  { module: InfoModule.Excursion, label: "Excursions & Trips", icon: FiCompass },
  { module: InfoModule.Transfer, label: "Transfers", icon: FiRepeat },
];

interface AgeRowCardProps {
  meta: AgeGroupMeta;
  module: InfoModule;
  existing?: AdminInfoItem;
  isLoading: boolean;
}

function AgeRowCard({ meta, module, existing, isLoading }: AgeRowCardProps) {
  const saveMutation = useSaveAdminInfoMutation();
  const deleteMutation = useDeleteAdminInfoMutation();

  const [fromAge, setFromAge] = useState<string>(existing ? String(existing.from) : "");
  const [toAge, setToAge] = useState<string>(existing ? String(existing.to) : "");

  useEffect(() => {
    setFromAge(existing ? String(existing.from) : "");
    setToAge(existing ? String(existing.to) : "");
  }, [existing]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const fromVal = Number(fromAge);
    const toVal = Number(toAge);
    if (Number.isNaN(fromVal) || Number.isNaN(toVal)) return;

    saveMutation.mutate({
      id: existing?.id ?? null,
      payload: {
        type: meta.type,
        module,
        from: fromVal,
        to: toVal,
      },
    });
  };

  const busy = saveMutation.isPending || deleteMutation.isPending;

  return (
    <form
      onSubmit={handleSave}
      className="flex flex-col justify-between rounded-2xl border border-[#0E4A6818] bg-white p-5 shadow-2xs"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-[#083952]">{meta.label}</h3>
            <p className="mt-0.5 text-xs text-[#64748B]">{meta.hint}</p>
          </div>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              existing
                ? "bg-emerald-50 text-emerald-700"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {existing ? `ID #${existing.id}` : "Not Set"}
          </span>
        </div>

        {isLoading ? (
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="h-10 animate-pulse rounded-xl bg-slate-100" />
            <div className="h-10 animate-pulse rounded-xl bg-slate-100" />
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#083952]">
                From (Age)
              </label>
              <input
                type="number"
                min={0}
                max={120}
                step="1"
                required
                value={fromAge}
                onChange={(e) => setFromAge(e.target.value)}
                placeholder="0"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#083952] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#083952]">
                To (Age)
              </label>
              <input
                type="number"
                min={0}
                max={120}
                step="1"
                required
                value={toAge}
                onChange={(e) => setToAge(e.target.value)}
                placeholder="12"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#083952] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15"
              />
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
        {existing ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => deleteMutation.mutate({ id: existing.id, module })}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-600 hover:text-white disabled:opacity-50 cursor-pointer"
          >
            <FiTrash2 className="h-3.5 w-3.5" />
            <span>Delete</span>
          </button>
        ) : (
          <span />
        )}

        <button
          type="submit"
          disabled={isLoading || busy}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0E4A68] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#093247] disabled:opacity-50 cursor-pointer"
        >
          <FiSave className="h-3.5 w-3.5" />
          <span>{saveMutation.isPending ? "Saving..." : existing ? "Update" : "Create"}</span>
        </button>
      </div>
    </form>
  );
}

export function AgeSettingsAdminComp() {
  const [activeModule, setActiveModule] = useState<InfoModule>(InfoModule.Excursion);
  const { data: items = [], isLoading } = useAdminInfoByModuleQuery(activeModule);

  const byType = useMemo(() => {
    const map = new Map<InfoType, AdminInfoItem>();
    for (const item of items) {
      if (!map.has(item.type)) {
        map.set(item.type, item);
      }
    }
    return map;
  }, [items]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2.5 text-2xl font-bold text-[#083952]">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E4A6814] text-[#0E4A68]">
            <FiUsers className="h-5 w-5" />
          </span>
          <span>Age Settings</span>
        </h1>
        <p className="mt-1 text-xs text-[#64748B] sm:text-sm">
          Configure Adult, Child, and Infant age ranges displayed on Excursion and Transfer booking forms.
        </p>
      </div>

      {/* Module Tabs */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-[#0E4A6815] bg-white p-2 shadow-2xs">
        {MODULE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeModule === tab.module;
          return (
            <button
              key={tab.module}
              type="button"
              onClick={() => setActiveModule(tab.module)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                isActive
                  ? "bg-[#0E4A68] text-white shadow-sm"
                  : "text-[#083952] hover:bg-[#0E4A680A]"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Age Group Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {AGE_GROUPS.map((meta) => (
          <AgeRowCard
            key={`${activeModule}-${meta.type}`}
            meta={meta}
            module={activeModule}
            existing={byType.get(meta.type)}
            isLoading={isLoading}
          />
        ))}
      </div>
    </div>
  );
}

export default AgeSettingsAdminComp;
