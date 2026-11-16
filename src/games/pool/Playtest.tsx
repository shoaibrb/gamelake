"use client";

import dynamic from "next/dynamic";

const Pool = dynamic(() => import("./Pool"), { ssr: false });

/** The Pool playtest on its hidden page. */
export function PoolPlaytest() {
  return <Pool />;
}
