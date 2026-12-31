export interface MeteorShower {
  id: string;
  name: string;
  constellation: string;
  radiantRaHours: number;
  radiantDecDeg: number;
  peakMonth: number; // 1..12
  peakDay: number;
  windowDays: number;
  zhr: number;
  parentBody: string;
}

export const METEOR_SHOWERS: MeteorShower[] = [
  { id: "quadrantids", name: "Quadrantids", constellation: "Boo", radiantRaHours: 15.33, radiantDecDeg: 49.5, peakMonth: 1, peakDay: 3, windowDays: 5, zhr: 110, parentBody: "2003 EH1" },
  { id: "lyrids", name: "Lyrids", constellation: "Lyr", radiantRaHours: 18.07, radiantDecDeg: 34.0, peakMonth: 4, peakDay: 22, windowDays: 6, zhr: 18, parentBody: "C/1861 G1 Thatcher" },
  { id: "eta-aquariids", name: "Eta Aquariids", constellation: "Aqr", radiantRaHours: 22.53, radiantDecDeg: -1.0, peakMonth: 5, peakDay: 6, windowDays: 10, zhr: 50, parentBody: "1P/Halley" },
  { id: "perseids", name: "Perseids", constellation: "Per", radiantRaHours: 3.2, radiantDecDeg: 58.0, peakMonth: 8, peakDay: 12, windowDays: 12, zhr: 100, parentBody: "109P/Swift-Tuttle" },
  { id: "draconids", name: "Draconids", constellation: "Dra", radiantRaHours: 17.47, radiantDecDeg: 54.0, peakMonth: 10, peakDay: 8, windowDays: 3, zhr: 10, parentBody: "21P/Giacobini-Zinner" },
  { id: "orionids", name: "Orionids", constellation: "Ori", radiantRaHours: 6.33, radiantDecDeg: 16.0, peakMonth: 10, peakDay: 21, windowDays: 10, zhr: 20, parentBody: "1P/Halley" },
  { id: "leonids", name: "Leonids", constellation: "Leo", radiantRaHours: 10.13, radiantDecDeg: 22.0, peakMonth: 11, peakDay: 17, windowDays: 7, zhr: 15, parentBody: "55P/Tempel-Tuttle" },
  { id: "geminids", name: "Geminids", constellation: "Gem", radiantRaHours: 7.47, radiantDecDeg: 33.0, peakMonth: 12, peakDay: 14, windowDays: 8, zhr: 150, parentBody: "3200 Phaethon" },
  { id: "ursids", name: "Ursids", constellation: "UMi", radiantRaHours: 14.47, radiantDecDeg: 76.0, peakMonth: 12, peakDay: 22, windowDays: 5, zhr: 10, parentBody: "8P/Tuttle" },
];

export function activeMeteorShowers(date: Date): MeteorShower[] {
  const year = date.getUTCFullYear();
  return METEOR_SHOWERS.filter((shower) => {
    const candidates = [
      Date.UTC(year - 1, shower.peakMonth - 1, shower.peakDay),
      Date.UTC(year, shower.peakMonth - 1, shower.peakDay),
      Date.UTC(year + 1, shower.peakMonth - 1, shower.peakDay),
    ];
    return candidates.some(
      (peakMs) => Math.abs(date.getTime() - peakMs) <= shower.windowDays * 86400000
    );
  });
}
