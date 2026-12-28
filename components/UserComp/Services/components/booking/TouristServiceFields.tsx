"use client";

import React from "react";
import { FiChevronDown } from "react-icons/fi";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { Time24Select } from "@/components/UserComp/Shared/Time24Select";
import { DatePicker } from "@/components/UserComp/Shared/DatePicker";
import {
  ServiceBookingFormData,
  ServiceFieldErrors,
  getFieldInputClass,
  getPickerInputClass,
  triggerPicker,
} from "./bookingTypes";

interface TouristServiceFieldsProps {
  formData: ServiceBookingFormData;
  fieldErrors: ServiceFieldErrors;
  todayStr: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  locale?: string;
}

export function TouristServiceFields({
  formData,
  fieldErrors,
  todayStr,
  onChange,
  locale = "en",
}: TouristServiceFieldsProps) {
  const dict = useClientDictionary();
  const t = dict.serviceDetail;

  return (
    <>
      {/* Service Date */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs sm:text-sm font-semibold text-[#0E4A68]">
          {t.serviceDateLabel} <span className="text-red-500">*</span>
        </label>
        <DatePicker
          min={todayStr}
          value={formData.tourDate}
          onChange={(val) =>
            onChange({
              target: { name: "tourDate", value: val },
            } as React.ChangeEvent<HTMLInputElement>)
          }
          locale={locale}
          hasError={Boolean(fieldErrors.tourDate)}
        />
        {fieldErrors.tourDate && (
          <span className="text-[11px] sm:text-xs text-rose-500 font-medium">
            {fieldErrors.tourDate}
          </span>
        )}
      </div>

      {/* Guide Language */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs sm:text-sm font-semibold text-[#0E4A68]">
          {t.guideLanguageLabel} <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <select
            name="guideLanguage"
            required
            value={formData.guideLanguage}
            onChange={onChange}
            className={`appearance-none ${getFieldInputClass(
              Boolean(fieldErrors.guideLanguage)
            )} cursor-pointer pr-10`}
          >
            <option value="english">{t.langEnglish}</option>
            <option value="german">{t.langGerman}</option>
            <option value="russian">{t.langRussian}</option>
            <option value="french">{t.langFrench}</option>
          </select>
          <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
        </div>
        {fieldErrors.guideLanguage && (
          <span className="text-[11px] sm:text-xs text-rose-500 font-medium">
            {fieldErrors.guideLanguage}
          </span>
        )}
      </div>

      {/* Time From */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs sm:text-sm font-semibold text-[#0E4A68]">
          {t.timeFromLabel} <span className="text-red-500">*</span>
        </label>
        <Time24Select
          value={formData.timeFrom}
          hasError={Boolean(fieldErrors.timeFrom)}
          selectClassName={`appearance-none ${getPickerInputClass(Boolean(fieldErrors.timeFrom))} pr-8`}
          ariaLabel={t.timeFromLabel}
          onChange={(val) =>
            onChange({
              target: { name: "timeFrom", value: val },
            } as React.ChangeEvent<HTMLInputElement>)
          }
        />
        {fieldErrors.timeFrom && (
          <span className="text-[11px] sm:text-xs text-rose-500 font-medium">
            {fieldErrors.timeFrom}
          </span>
        )}
      </div>

      {/* Time To */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs sm:text-sm font-semibold text-[#0E4A68]">
          {t.timeToLabel} <span className="text-red-500">*</span>
        </label>
        <Time24Select
          value={formData.timeTo}
          hasError={Boolean(fieldErrors.timeTo)}
          selectClassName={`appearance-none ${getPickerInputClass(Boolean(fieldErrors.timeTo))} pr-8`}
          ariaLabel={t.timeToLabel}
          onChange={(val) =>
            onChange({
              target: { name: "timeTo", value: val },
            } as React.ChangeEvent<HTMLInputElement>)
          }
        />
        {fieldErrors.timeTo && (
          <span className="text-[11px] sm:text-xs text-rose-500 font-medium">
            {fieldErrors.timeTo}
          </span>
        )}
      </div>
    </>
  );
}

export default TouristServiceFields;
