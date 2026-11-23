"use client";

import { createContext, useContext } from "react";

/** The signed-in admin's permissions (from admin/me), provided by AdminPortal for the sections to read. */
export const AdminPerms = createContext<readonly string[]>([]);
export const useCan = (perm: string) => useContext(AdminPerms).includes(perm);

/**
 * Whether this admin may take data out of the portal (report PDFs/CSVs, printed case files, sponsor PDFs and share
 * links): the "export" permission, off for everyone unless an owner ticks it (Shoaib, 21 Nov 2026).
 */
export const useCanExport = () => useCan("export");
