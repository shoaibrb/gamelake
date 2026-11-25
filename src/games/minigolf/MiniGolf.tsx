"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { takeDailyLink } from "../shared/dailies";
import { peekPlayLink } from "../shared/playLink";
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
  // the course of the round in progress while the map (opened from Menu) shows another one
  const [hold, setHold] = useState<CourseId | null>(null);
  useEffect(() => {
    setWant(loadCourse());
    // a table link, or Together's Invite / Quick match (?play=): straight to the party's online step (its online card takes the link)
    if (new URLSearchParams(window.location.search).get("table") || peekPlayLink()) setWhich({ screen: "party", mode: "online" });
    else if (takeDailyLink()) setWhich({ screen: "lake", mode: "daily" });
    else {
      setWhich({ screen: "lake", mode: "easy" });
      setClub(true);
    }
  }, []);
  const go = (m: string) => {
    setHold(null);
    // the party's own course map may have picked another course
    setWant(loadCourse());
    // the party's menu button: back to the course map
    if (m === "menu") {
      setWhich({ screen: "lake", mode: "easy" });
      setClub(true);
    } else if (m === "hops" || m === "online") setWhich({ screen: "party", mode: m });
    else setWhich({ screen: "lake", mode: m });
  };
  if (!which) return null;
  if (which.screen === "party") return <LakeParty key={`party-${want}`} locale={locale} start={which.mode as PartyKind} onSwitch={go} course={want} />;
  const course: CourseId = hold ?? (which.mode === "daily" ? "lily" : want);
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
      onCourse={(cid, inRound) => {
        saveCourse(cid);
        setWant(cid);
        // a round is going (the map came from Menu): only the map changes, the round stays until Play picks the new course
        if (inRound) setHold(which.mode === "daily" ? "lily" : (hold ?? want));
        else {
          setHold(null);
          setWhich({ screen: "lake", mode: which.mode === "daily" ? "easy" : which.mode });
        }
      }}
    />
  );
}
