export interface BrisbaneParkingZone {
  zone: string;
  area: string;
  weekdayHourly: number; // indicative $/hr weekday short-stay (≤3hr)
  weekendHourly: string;
  freeAfter7pm: string;
  note: string;
}

/** Brisbane on-street parking zones (Brisbane City Council rates verified for 2026-2027) */
export const BRISBANE_PARKING_ZONES: BrisbaneParkingZone[] = [
  {
    zone: 'Zone 1',
    area: 'Brisbane CBD (Inner Core)',
    weekdayHourly: 6.85,
    weekendHourly: '$3.70/hr (≤3hr) / $2.55/hr (4hr+, capped $14.25)',
    freeAfter7pm: 'Free after 7pm on weekends; Mon–Fri free after 7pm only in 4hr+ meters (≤3hr meters charged $3.70/hr to midnight)',
    note: 'Highest demand area. Weekday 7am–7pm: $6.85/hr (≤3hr) or $4.50/hr for 4hr+ (capped $18.25/day). Weekends: NOT free during daytime — $3.70/hr (7am–7pm). Free 15 mins available with rego registration.',
  },
  {
    zone: 'Zone 2',
    area: 'City Fringe (Fortitude Valley, South Brisbane, Spring Hill, Milton)',
    weekdayHourly: 4.95,
    weekendHourly: '$3.45/hr (≤3hr, 7am–7pm)',
    freeAfter7pm: 'Free after 7pm on weekends; Mon–Fri free after 7pm only in 4hr+ meters (≤3hr meters charged $3.45/hr to midnight)',
    note: 'Fringe entertainment & office hubs. Weekday 7am–7pm: $4.95/hr (≤3hr) or $3.45/hr for 4hr+ (capped $16.75/day). Weekends: $3.45/hr (≤3hr, 7am–7pm). Check event zones near Suncorp Stadium (Milton) / Gabba.',
  },
  {
    zone: 'Zone 3',
    area: 'Suburbs across Brisbane (Outer Fringe)',
    weekdayHourly: 3.45,
    weekendHourly: 'FREE all weekend (meters do not operate Sat/Sun)',
    freeAfter7pm: 'Free after 7pm Mon–Fri in 4hr+ meters (≤3hr meters metered 7am–10pm at $3.45/hr)',
    note: 'Suburban commercial strips. 4hr+ meters discounted to $2.45/hr (capped $13.25/day). Completely free all day Saturday & Sunday. Check every sign — fines are $90+.',
  },
];

/** Free parking golden rules (Brisbane City Council) */
export const BRISBANE_FREE_PARKING_TIPS = [
  'Free 15-minute parking in 7,500+ on-street spaces — BUT you MUST start a session at the meter or in the CellOPark / PayStay app with your vehicle rego to avoid a fine.',
  'Weekend parking trap: In Zone 1 (CBD) and Zone 2 (Fortitude Valley, South Brisbane, Spring Hill), parking is NOT free on Saturday/Sunday daytime (charged $3.70/hr or $3.45/hr between 7am and 7pm).',
  'Zone 3 (suburbs) is 100% free all weekend (Saturday and Sunday), and free after 7pm on weeknights for 4hr+ meters.',
  'Evening free parking: In Zone 1 & 2, long-stay (4hr+) meters are free after 7pm Mon–Fri, but short-stay (≤3hr) meters remain metered until midnight.',
  'Check every sign — clearways, transit lanes, and passenger loading zones carry $150–$300+ tow-away fees!',
];

/** Indicative off-street (car park) daily rates in the Brisbane CBD (Parkhound / Ray White 2026) */
export const BRISBANE_OFFSTREET_PARKING = {
  dailyMax: '$78–83',
  note: 'Brisbane CBD private operators (Secure, Wilson) charge Australia\'s most expensive drive-up daily parking (~$79.83/day average). Council car parks are far cheaper (max ~$49 to 6pm).',
  councilCarParks: 'King George Square: early bird $28, max $49 to 6pm ($64 overnight). Wickham Terrace: early bird $26, max $49 ($55 overnight), evenings after 4pm $6 flat, weekends $6 flat. 15 min free in both.',
};
