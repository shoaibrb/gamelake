"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { takeDailyLink } from "../shared/dailies";
import { Lake, type LakeMode } from "./lake/Lake";
import { type CourseId } from "./lake/courses";
import { loadCourse, saveCourse } from "./lake/coursePref";
import { LakeParty, type PartyKind } from "./lake/LakeParty";

/**
 * Mini Golf: the 3D Lake Course (solo modes and the Daily) and its party (vs Hops, or online for up to 8: the table
 * runs it). Four courses (Hedgerow Park, Neon City, Canyon Mesas, Frost Peak); the Daily is on Hedgerow Park. Both screens draw the
 * game's own frame (frame/GolfFrame.tsx): the start card is the course map, opened before the first round and from the Menu.
 */
export function MiniGolf({ locale }: { locale: Locale }) {
  const [which, setWhich] = useState<{ screen: "lake" | "party"; mode: string } | null>(null);
  // the course the player picked (remembered); the Daily is always Lily Lake
  const [want, setWant] = useState<CourseId>("lily");
  // the clubhouse (course picker) over the field: open before the first round, and again from the course button
  const [club, setClub] = useState(false);
  useEffect(() => {
    setWant(loadCourse());
    if (new URLSearchParams(window.location.search).get("table")) setWhich({ screen: "party", mode: "online" });
    else if (takeDailyLink()) setWhich({ screen: "lake", mode: "daily" });
    else {
      setWhich({ screen: "lake", mode: "easy" });
      setClub(true);
    }
  }, []);
  const go = (m: string) => {
    // the party's menu button: back to the course map
    if (m === "menu") {
      setWhich({ screen: "lake", mode: "easy" });
      setClub(true);
    } else if (m === "hops" || m === "online") setWhich({ screen: "party", mode: m });
    else setWhich({ screen: "lake", mode: m });
  };
  if (!which) return null;
  if (which.screen === "party") return <LakeParty key={`party-${want}`} locale={locale} start={which.mode as PartyKind} onSwitch={go} course={want} />;
  const course: CourseId = which.mode === "daily" ? "lily" : want;
  return (
    <Lake
      key={`lake-${course}`}
      locale={locale}
      start={which.mode as LakeMode}
      onSwitch={go}
      course={course}
      want={want}
      club={club}
      onClub={setClub}
      onCourse={(cid) => {
        saveCourse(cid);
        setWant(cid);
        setWhich({ screen: "lake", mode: which.mode === "daily" ? "easy" : which.mode });
      }}
    />
  );
}
