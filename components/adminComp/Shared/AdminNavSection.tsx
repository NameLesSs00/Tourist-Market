"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FiChevronDown } from "react-icons/fi";
import { isNavItemActive, type NavGroup } from "./adminNavConfig";

interface AdminNavSectionProps {
  group: NavGroup;
  pathname: string;
  isSuper: boolean;
  pendingBookings?: number;
  onNavigate?: () => void;
}

export function AdminNavSection({
  group,
  pathname,
  isSuper,
  pendingBookings = 0,
  onNavigate,
}: AdminNavSectionProps) {
  const visibleItems = group.items.filter(
    (item) => !item.superAdminOnly || isSuper
  );

  if (visibleItems.length === 0) return null;

  const hasActiveChild = visibleItems.some((item) =>
    isNavItemActive(item, pathname)
  );

  if (group.collapsible === false) {
    return (
      <div className="space-y-1">
        <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#FFFFFF66]">
          {group.label}
        </p>
        <ul className="space-y-1">
          {visibleItems.map((item) => {
            const active = isNavItemActive(item, pathname);
            const Icon = item.icon;
            const badge =
              item.badgeKey === "pendingBookings" ? pendingBookings : 0;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={`group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold tracking-wide transition-colors ${
                    active
                      ? "bg-[#FFFFFF18] text-[#FFFFFF]"
                      : "text-[#FFFFFFCC] hover:bg-[#FFFFFF0D] hover:text-[#FFFFFF]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                        active
                          ? "text-[#D48C28]"
                          : "text-[#FFFFFF99] group-hover:text-[#FFFFFF]"
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>
                  {badge > 0 ? (
                    <span className="rounded-full bg-[#D48C28] px-2 py-0.5 text-[11px] font-bold leading-none text-white">
                      {badge}
                    </span>
                  ) : (
                    active && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#D48C28]" />
                    )
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <CollapsibleNavGroup
      key={hasActiveChild ? "active" : "inactive"}
      group={group}
      visibleItems={visibleItems}
      hasActiveChild={hasActiveChild}
      pathname={pathname}
      pendingBookings={pendingBookings}
      onNavigate={onNavigate}
    />
  );
}

function CollapsibleNavGroup({
  group,
  visibleItems,
  hasActiveChild,
  pathname,
  onNavigate,
}: Omit<AdminNavSectionProps, "isSuper"> & {
  visibleItems: NavGroup["items"];
  hasActiveChild: boolean;
}) {
  const [isOpen, setIsOpen] = useState(hasActiveChild || Boolean(group.defaultOpen));
  const GroupIcon = group.icon;

  return (
    <div className="space-y-1">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className={`group flex w-full items-center justify-between rounded-xl px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
          hasActiveChild
            ? "text-[#FFFFFF] bg-[#FFFFFF0D]"
            : "text-[#FFFFFF80] hover:bg-[#FFFFFF0A] hover:text-[#FFFFFFD9]"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {GroupIcon && (
            <GroupIcon
              className={`h-4 w-4 shrink-0 ${
                hasActiveChild ? "text-[#D48C28]" : "text-[#FFFFFF70]"
              }`}
            />
          )}
          <span className="truncate">{group.label}</span>
          {!isOpen && hasActiveChild && (
            <span className="h-2 w-2 rounded-full bg-[#D48C28]" />
          )}
        </div>
        <FiChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 shrink-0 ${
            isOpen ? "rotate-180 text-[#D48C28]" : ""
          }`}
        />
      </button>

      {isOpen && (
        <ul className="ml-3 pl-2.5 border-l border-[#FFFFFF1A] space-y-0.5 pt-0.5">
          {visibleItems.map((item) => {
            const active = isNavItemActive(item, pathname);
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={`group flex items-center justify-between rounded-lg px-3 py-2 text-[13px] transition-colors ${
                    active
                      ? "bg-[#FFFFFF1C] text-[#FFFFFF] font-semibold"
                      : "text-[#FFFFFFB3] hover:bg-[#FFFFFF0D] hover:text-[#FFFFFF] font-medium"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        active
                          ? "text-[#D48C28]"
                          : "text-[#FFFFFF70] group-hover:text-[#FFFFFFCC]"
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>
                  {active && (
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D48C28]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default AdminNavSection;
