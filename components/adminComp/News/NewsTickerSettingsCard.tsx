"use client";

import React, { useEffect, useState } from "react";
import { FiEye, FiEyeOff, FiMinus, FiPlus, FiVolume2, FiZap } from "react-icons/fi";
import {
  MAX_NEWS_SPEED,
  MIN_NEWS_SPEED,
  useAdminNewsTickerSettings,
  useUpdateNewsTickerSettingsMutation,
} from "@/features/news/useNewsTickerSettings";

const SPEED_STEP = 0.2;

const SPEED_PRESETS = [
  { label: "Slow", value: 0.6 },
  { label: "Normal", value: 1.0 },
  { label: "Fast", value: 1.5 },
  { label: "Very Fast", value: 2.0 },
] as const;

function clampSpeed(val: number): number {
  return Math.min(MAX_NEWS_SPEED, Math.max(MIN_NEWS_SPEED, Number(val.toFixed(1))));
}

export function NewsTickerSettingsCard() {
  const settingsQuery = useAdminNewsTickerSettings();
  const updateMutation = useUpdateNewsTickerSettingsMutation();

  const isEnabled = settingsQuery.data?.isEnabled ?? true;
  const savedSpeed = settingsQuery.data?.speed ?? 1;
  const [draftSpeed, setDraftSpeed] = useState<number>(savedSpeed);

  useEffect(() => {
    setDraftSpeed(savedSpeed);
  }, [savedSpeed]);

  const speedChanged = Math.abs(draftSpeed - savedSpeed) >= 0.05;
  const isBusy = settingsQuery.isLoading || updateMutation.isPending;

  // Approximate duration for the compact preview bar so admins can visually judge speed
  const previewDurationSec = Number((18 / Math.max(draftSpeed, 0.4)).toFixed(1));

  const handleToggleVisibility = () => {
    updateMutation.mutate({ isEnabled: !isEnabled });
  };

  const handlePresetClick = (value: number) => {
    const next = clampSpeed(value);
    setDraftSpeed(next);
    updateMutation.mutate({ speed: next });
  };

  const handleStep = (delta: number) => {
    setDraftSpeed((prev) => clampSpeed(prev + delta));
  };

  const handleSaveSpeed = () => {
    updateMutation.mutate({ speed: clampSpeed(draftSpeed) });
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5 items-stretch">
        {/* Left: Show / Hide Toggle */}
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3 min-w-0">
              <div
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  isEnabled
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {isEnabled ? <FiEye size={18} /> : <FiEyeOff size={18} />}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-[#0E4A68]">
                    Show News Ticker on Website
                  </h3>
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      isEnabled
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {settingsQuery.isLoading
                      ? "Loading..."
                      : isEnabled
                      ? "Visible"
                      : "Hidden"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Turn off to hide the scrolling bar across the public website while keeping all announcements saved.
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={isEnabled}
              aria-label="Show News Ticker on Website"
              disabled={isBusy}
              onClick={handleToggleVisibility}
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer disabled:opacity-50 ${
                isEnabled ? "bg-emerald-600" : "bg-slate-300"
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
                  isEnabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Right: Scroll Speed Control with Steppers, Presets & Live Preview */}
        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FiZap className="text-[#D48C28]" size={17} />
              <h3 className="text-sm font-bold text-[#0E4A68]">
                Scroll Speed
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {SPEED_PRESETS.map((preset) => {
                const isActive = Math.abs(draftSpeed - preset.value) < 0.05;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    disabled={isBusy}
                    onClick={() => handlePresetClick(preset.value)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer disabled:opacity-50 ${
                      isActive
                        ? "bg-[#0E4A68] text-white shadow-2xs"
                        : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stepper Controls + Save Button */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
              <button
                type="button"
                aria-label="Decrease scroll speed"
                disabled={isBusy || draftSpeed <= MIN_NEWS_SPEED}
                onClick={() => handleStep(-SPEED_STEP)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#0E4A68] hover:bg-slate-100 transition cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <FiMinus size={16} />
              </button>

              <span className="min-w-[68px] text-center text-sm font-bold text-[#0E4A68] tabular-nums">
                {draftSpeed.toFixed(1)}x
              </span>

              <button
                type="button"
                aria-label="Increase scroll speed"
                disabled={isBusy || draftSpeed >= MAX_NEWS_SPEED}
                onClick={() => handleStep(SPEED_STEP)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#0E4A68] hover:bg-slate-100 transition cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <FiPlus size={16} />
              </button>
            </div>

            <button
              type="button"
              disabled={isBusy || !speedChanged}
              onClick={handleSaveSpeed}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer disabled:cursor-not-allowed ${
                speedChanged
                  ? "bg-[#D48C28] text-white hover:bg-[#B9741A] shadow-2xs"
                  : "bg-slate-200 text-slate-500"
              }`}
            >
              {updateMutation.isPending
                ? "Saving..."
                : speedChanged
                ? "Save Speed"
                : "Saved"}
            </button>

            <span className="text-[11px] text-slate-500">
              Range: {MIN_NEWS_SPEED.toFixed(1)}x – {MAX_NEWS_SPEED.toFixed(1)}x
            </span>
          </div>

          {/* Live Speed Preview Bar */}
          <div className="overflow-hidden rounded-lg bg-[#083952] text-white border border-[#D48C28]/40">
            <div className="flex h-7 items-center">
              <div className="relative z-10 flex h-full shrink-0 items-center gap-1 bg-[#D48C28] px-2 text-[#083952] text-[10px] font-bold uppercase tracking-wider">
                <FiVolume2 size={11} />
                <span>Preview</span>
              </div>
              <div className="relative flex-1 overflow-hidden">
                <div
                  className="news-marquee-track flex w-max items-center text-[11px] font-medium text-white/90"
                  style={{ animationDuration: `${previewDurationSec}s` }}
                >
                  <span className="px-4 whitespace-nowrap">
                    Hotel pickup available across Hurghada, El Gouna &amp; Makadi Bay
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[#D48C28] shrink-0" />
                  <span className="px-4 whitespace-nowrap">
                    Book multiple excursions with instant WhatsApp confirmation
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[#D48C28] shrink-0" />
                  <span className="px-4 whitespace-nowrap" aria-hidden="true">
                    Hotel pickup available across Hurghada, El Gouna &amp; Makadi Bay
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[#D48C28] shrink-0" aria-hidden="true" />
                  <span className="px-4 whitespace-nowrap" aria-hidden="true">
                    Book multiple excursions with instant WhatsApp confirmation
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[#D48C28] shrink-0" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsTickerSettingsCard;
