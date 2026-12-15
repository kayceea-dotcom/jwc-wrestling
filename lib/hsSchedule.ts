export type HsEvent = {
  start: string;
  end: string;
  date: string;
  event: string;
  type?: string;
  location: string;
  time: string;
  note?: string;
};

export const hsEvents: HsEvent[] = [
  { start: "2026-11-21", end: "2026-11-21", date: "Sat, Nov 21", event: "HOF Banquet", location: "The Hive · Home", time: "5:00 PM" },
  { start: "2026-12-04", end: "2026-12-05", date: "Fri/Sat, Dec 4–5", event: "Panguitch Invitational", type: "Tournament", location: "Panguitch · Away", time: "11am" },
  { start: "2026-12-08", end: "2026-12-08", date: "Tue, Dec 8", event: "All-Stars", type: "Invite Only", location: "Orem · Away", time: "5:45pm" },
  { start: "2026-12-09", end: "2026-12-09", date: "Wed, Dec 9", event: "Union", type: "Dual", location: "The Hive · Home", time: "6pm", note: "Kids Night" },
  { start: "2026-12-11", end: "2026-12-11", date: "Fri, Dec 11", event: "Paul Williamson", type: "Tournament", location: "Parowan · Away", time: "3pm" },
  { start: "2026-12-12", end: "2026-12-12", date: "Sat, Dec 12", event: "Lady Wolf", type: "Tournament", location: "Enterprise · Away", time: "10am" },
  { start: "2026-12-15", end: "2026-12-15", date: "Tue, Dec 15", event: "Millard", type: "Dual", location: "Fillmore · Away", time: "TBA" },
  { start: "2026-12-18", end: "2026-12-19", date: "Fri/Sat, Dec 18–19", event: "The Clash", type: "Tournament", location: "Farmington · Away", time: "Fri: 8am JV, 12:30pm Varsity · Sat: 8:30am JV & Varsity" },
  { start: "2027-01-08", end: "2027-01-08", date: "Fri, Jan 8", event: "Bruin Invite", type: "Tournament", location: "Orem · Away", time: "11:30am" },
  { start: "2027-01-13", end: "2027-01-13", date: "Wed, Jan 13", event: "Wasatch", type: "Dual", location: "Heber · Away", time: "TBA" },
  { start: "2027-01-15", end: "2027-01-16", date: "Fri/Sat, Jan 15–16", event: "Brighton Invitational", type: "Tournament", location: "Brighton HS · Away", time: "Fri: 2pm · Sat: 10:30am" },
  { start: "2027-01-20", end: "2027-01-20", date: "Wed, Jan 20", event: "Richfield", type: "Dual", location: "The Hive · Home", time: "6pm", note: "Senior Night" },
  { start: "2027-01-22", end: "2027-01-23", date: "Fri/Sat, Jan 22–23", event: "Rumble", type: "Tournament", location: "Farmington · Away", time: "Fri: 5pm · Sat: TBA" },
  { start: "2027-01-27", end: "2027-01-27", date: "Wed, Jan 27", event: "Carbon", type: "Dual", location: "Price · Away", time: "TBA" },
  { start: "2027-02-05", end: "2027-02-06", date: "Fri/Sat, Feb 5–6", event: "Divisionals", type: "Tournament", location: "TBA", time: "TBA" },
  { start: "2027-02-19", end: "2027-02-20", date: "Fri/Sat, Feb 19–20", event: "State", type: "Tournament", location: "SVC, Richfield", time: "TBA" },
];

export function getNextEvent(todayIso: string): HsEvent | undefined {
  return hsEvents.find((e) => e.end >= todayIso);
}
