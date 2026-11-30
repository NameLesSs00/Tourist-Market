"use client";

import React from "react";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { Time24Select } from "@/components/UserComp/Shared/Time24Select";
import {
  ServiceBookingFormData,
  ServiceFieldErrors,
  getFieldInputClass,
  getPickerInputClass,
  triggerPicker,
} from "./bookingTypes";

interface VipAirportFieldsProps {
  formData: ServiceBookingFormData;
  fieldErrors: ServiceFieldErrors;
  nowDateTimeStr: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  locale?: string;
}

export function VipAirportFields({
  formData,
  fieldErrors,
  nowDateTimeStr,
  onChange,
  locale = "en",
}: VipAirportFieldsProps) {
  const dict = useClientDictionary();
  const t = dict.serviceDetail;

  const minDateStr = nowDateTimeStr ? nowDateTimeStr.slice(0, 10) : "";
  const [depDate = "", depTimeRaw = ""] = formData.departureDateTime
    ? formData.departureDateTime.split("T")
    : [];
  const depTime = depTimeRaw ? depTimeRaw.slice(0, 5) : "";

  const emitDepartureDateTime = (nextDate: string, nextTime: string) => {
    const value = nextDate && nextTime ? `${nextDate}T${nextTime}` : nextDate ? `${nextDate}T00:00` : "";
    onChange({
      target: { name: "departureDateTime", value },
    } as React.ChangeEvent<HTMLInputElement>);
  };

  return (
    <>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs sm:text-sm font-semibold text-[#0E4A68]">
          {t.flightNumberLabel} <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="flightNumber"
          required
          value={formData.flightNumber}
          onChange={onChange}
          placeholder={t.flightNumberPlaceholder}
          className={getFieldInputClass(Boolean(fieldErrors.flightNumber))}
        />
        {fieldErrors.flightNumber && (
          <span className="text-[11px] sm:text-xs text-rose-500 font-medium">
            {fieldErrors.flightNumber}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs sm:text-sm font-semibold text-[#0E4A68]">
          {t.departureDateTimeLabel} <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <input
            type="date"
            min={minDateStr}
            required
            value={depDate}
            onChange={(e) => emitDepartureDateTime(e.target.value, depTime || "00:00")}
            onClick={triggerPicker}
            className={getPickerInputClass(Boolean(fieldErrors.departureDateTime))}
          />
          <Time24Select
            value={depTime}
            hasError={Boolean(fieldErrors.departureDateTime)}
            selectClassName={`appearance-none ${getPickerInputClass(Boolean(fieldErrors.departureDateTime))} pr-8`}
            ariaLabel={t.departureDateTimeLabel}
            onChange={(val) =>
              emitDepartureDateTime(
                depDate || minDateStr || new Date().toISOString().slice(0, 10),
                val
              )
            }
          />
        </div>
        {fieldErrors.departureDateTime && (
          <span className="text-[11px] sm:text-xs text-rose-500 font-medium">
            {fieldErrors.departureDateTime}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs sm:text-sm font-semibold text-[#0E4A68]">
          {t.passengersLabel} <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          min="1"
          max="50"
          name="noOfPersons"
          required
          value={formData.noOfPersons}
          onChange={onChange}
          placeholder={t.passengersPlaceholder}
          className={getFieldInputClass(Boolean(fieldErrors.noOfPersons))}
        />
        {fieldErrors.noOfPersons && (
          <span className="text-[11px] sm:text-xs text-rose-500 font-medium">
            {fieldErrors.noOfPersons}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs sm:text-sm font-semibold text-[#0E4A68]">
          {t.destinationTerminalLabel} <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="destinationTo"
          required
          value={formData.destinationTo}
          onChange={onChange}
          placeholder={t.destinationTerminalPlaceholder}
          className={getFieldInputClass(Boolean(fieldErrors.destinationTo))}
        />
        {fieldErrors.destinationTo && (
          <span className="text-[11px] sm:text-xs text-rose-500 font-medium">
            {fieldErrors.destinationTo}
          </span>
        )}
      </div>
    </>
  );
}

export default VipAirportFields;
