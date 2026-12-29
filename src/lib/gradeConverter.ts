import {
  AUSTRALIA_7_OPTIONS,
  ECTS_OPTIONS,
  UK_HONOURS_OPTIONS,
  US_LETTER_OPTIONS,
  type CanadaScaleMode,
  type ChinaScaleMode,
  type GradeSystemId,
  type IndiaFormulaPreset,
} from '@/src/data/gradeSystems';

export interface ConversionOptions {
  indiaPreset?: IndiaFormulaPreset;
  indiaCustomMultiplier?: number;
  indiaCustomOffset?: number;
  germanMax?: number;
  germanMinPass?: number;
  canadaScale?: CanadaScaleMode;
  chinaScale?: ChinaScaleMode;
}

export interface ConversionResult {
  fromSystem: GradeSystemId;
  toSystem: GradeSystemId;
  inputDisplay: string;
  normalizedPercent: number;
  convertedValue: string;
  convertedBand: string;
  formulaUsed: string;
  equivalents: {
    usGpa: string;
    usLetter: string;
    percentage: string;
    indiaCgpa: string;
    ukHonours: string;
    germanGrade: string;
    canadaGpa: string;
    australiaGpa: string;
    ects: string;
    france20: string;
    china100: string;
  };
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function round(n: number, digits = 2): number {
  const factor = Math.pow(10, digits);
  return Math.round(n * factor) / factor;
}

/**
 * Truncate to 1 decimal place (standard uni-assist / Bavarian convention)
 */
function formatGermanTruncated(raw: number): number {
  const bounded = clamp(raw, 1.0, 5.0);
  if (bounded > 4.0) return 5.0;
  return Math.floor(bounded * 10 + 1e-9) / 10;
}

export function percentageToUsGpa(pct: number): { gpa: number; letter: string; band: string } {
  const p = clamp(pct, 0, 100);
  if (p >= 97) return { gpa: 4.0, letter: 'A+', band: 'Excellent' };
  if (p >= 93) return { gpa: 4.0, letter: 'A', band: 'Excellent' };
  if (p >= 90) return { gpa: 3.7, letter: 'A-', band: 'Excellent' };
  if (p >= 87) return { gpa: 3.3, letter: 'B+', band: 'Good' };
  if (p >= 83) return { gpa: 3.0, letter: 'B', band: 'Good' };
  if (p >= 80) return { gpa: 2.7, letter: 'B-', band: 'Good' };
  if (p >= 77) return { gpa: 2.3, letter: 'C+', band: 'Satisfactory' };
  if (p >= 73) return { gpa: 2.0, letter: 'C', band: 'Satisfactory' };
  if (p >= 70) return { gpa: 1.7, letter: 'C-', band: 'Satisfactory' };
  if (p >= 67) return { gpa: 1.3, letter: 'D+', band: 'Marginal Pass' };
  if (p >= 63) return { gpa: 1.0, letter: 'D', band: 'Pass' };
  if (p >= 60) return { gpa: 0.7, letter: 'D-', band: 'Minimum Pass' };
  return { gpa: 0.0, letter: 'F', band: 'Fail' };
}

export function usGpaToPercentage(gpa: number): number {
  const g = clamp(gpa, 0, 4.0);
  if (g >= 4.0) return 95;
  if (g >= 3.7) return round(90 + ((g - 3.7) / 0.3) * 5, 1);
  if (g >= 3.3) return round(87 + ((g - 3.3) / 0.4) * 3, 1);
  if (g >= 3.0) return round(83 + ((g - 3.0) / 0.3) * 4, 1);
  if (g >= 2.7) return round(80 + ((g - 2.7) / 0.3) * 3, 1);
  if (g >= 2.3) return round(77 + ((g - 2.3) / 0.4) * 3, 1);
  if (g >= 2.0) return round(73 + ((g - 2.0) / 0.3) * 4, 1);
  if (g >= 1.7) return round(70 + ((g - 1.7) / 0.3) * 3, 1);
  if (g >= 1.3) return round(67 + ((g - 1.3) / 0.4) * 3, 1);
  if (g >= 1.0) return round(63 + ((g - 1.0) / 0.3) * 4, 1);
  if (g >= 0.7) return round(60 + ((g - 0.7) / 0.3) * 3, 1);
  return round((g / 0.7) * 59, 1);
}

export function indiaCgpaToPercentage(cgpa: number, opts: ConversionOptions = {}): { pct: number; formula: string } {
  const c = clamp(cgpa, 0, 10);
  const preset = opts.indiaPreset ?? 'cbse-9.5';
  if (preset === 'univ-10') {
    return { pct: clamp(round(c * 10, 2), 0, 100), formula: `CGPA × 10 (${c.toFixed(2)} × 10)` };
  }
  if (preset === 'custom-linear') {
    const mult = opts.indiaCustomMultiplier ?? 10;
    const offset = opts.indiaCustomOffset ?? -0.75;
    return {
      pct: clamp(round((c + offset) * mult, 2), 0, 100),
      formula: `(CGPA ${offset >= 0 ? '+' : '−'} ${Math.abs(offset)}) × ${mult}`,
    };
  }
  return { pct: clamp(round(c * 9.5, 2), 0, 100), formula: `CBSE/AICTE: CGPA × 9.5 (${c.toFixed(2)} × 9.5)` };
}

export function percentageToIndiaCgpa(pct: number, opts: ConversionOptions = {}): number {
  const p = clamp(pct, 0, 100);
  const preset = opts.indiaPreset ?? 'cbse-9.5';
  if (preset === 'univ-10') return clamp(round(p / 10, 2), 0, 10);
  if (preset === 'custom-linear') {
    const mult = opts.indiaCustomMultiplier && opts.indiaCustomMultiplier > 0 ? opts.indiaCustomMultiplier : 10;
    const offset = opts.indiaCustomOffset ?? -0.75;
    return clamp(round(p / mult - offset, 2), 0, 10);
  }
  return clamp(round(p / 9.5, 2), 0, 10);
}

export function computeModifiedBavarian(nd: number, nMax: number, nMinPass: number): number {
  const safeMax = Math.max(nMax, nMinPass + 0.1);
  if (nd < nMinPass) return 5.0;
  const raw = 1 + 3 * ((safeMax - nd) / (safeMax - nMinPass));
  return formatGermanTruncated(raw);
}

export function germanToPercentage(grade: number, nMax = 100, nMinPass = 40): number {
  const g = clamp(grade, 1.0, 5.0);
  if (g > 4.0) return round(Math.max(0, nMinPass - 10), 1);
  const pct = nMax - ((g - 1) / 3) * (nMax - nMinPass);
  return clamp(round(pct, 1), 0, nMax);
}

export function percentageToUkHonours(pct: number): { code: string; label: string; usEquivGpa: number } {
  const p = clamp(pct, 0, 100);
  if (p >= 70) return { code: '1st', label: 'First-Class (1st)', usEquivGpa: p >= 75 ? 4.0 : 3.8 };
  if (p >= 60) return { code: '2:1', label: 'Upper Second (2:1)', usEquivGpa: p >= 65 ? 3.6 : 3.3 };
  if (p >= 50) return { code: '2:2', label: 'Lower Second (2:2)', usEquivGpa: p >= 55 ? 3.0 : 2.7 };
  if (p >= 40) return { code: '3rd', label: 'Third-Class (3rd)', usEquivGpa: 2.3 };
  if (p >= 35) return { code: 'Pass', label: 'Ordinary Pass', usEquivGpa: 2.0 };
  return { code: 'Fail', label: 'Fail', usEquivGpa: 0.0 };
}

export function ukHonoursToUsGpa(code: string): { gpa: number; letter: string; pct: number; band: string } {
  switch (code) {
    case '1st':
      return { gpa: 3.9, letter: 'A', pct: 75, band: 'First-Class Honours (70%+)' };
    case '2:1':
      return { gpa: 3.5, letter: 'B+/A-', pct: 65, band: 'Upper Second-Class (2:1 · 60–69%)' };
    case '2:2':
      return { gpa: 3.0, letter: 'B', pct: 55, band: 'Lower Second-Class (2:2 · 50–59%)' };
    case '3rd':
      return { gpa: 2.3, letter: 'C+', pct: 45, band: 'Third-Class Honours (40–49%)' };
    case 'Pass':
      return { gpa: 2.0, letter: 'C', pct: 37, band: 'Ordinary Pass (35–39%)' };
    default:
      return { gpa: 0.0, letter: 'F', pct: 25, band: 'Fail (<35%)' };
  }
}

export function australia7ToUsGpa(gpa7: number): { gpa: number; pct: number; band: string } {
  const g = clamp(gpa7, 0, 7.0);
  if (g >= 6.8) return { gpa: 4.0, pct: 90, band: 'High Distinction (HD)' };
  if (g >= 6.0) return { gpa: round(3.6 + ((g - 6.0) / 0.8) * 0.4, 2), pct: round(78 + ((g - 6.0) / 0.8) * 10, 1), band: 'Distinction (D)' };
  if (g >= 5.0) return { gpa: round(3.0 + (g - 5.0) * 0.6, 2), pct: round(68 + (g - 5.0) * 10, 1), band: 'Credit (C)' };
  if (g >= 4.0) return { gpa: round(2.0 + (g - 4.0) * 1.0, 2), pct: round(55 + (g - 4.0) * 13, 1), band: 'Pass (P)' };
  return { gpa: round((g / 4.0) * 1.5, 2), pct: round((g / 4.0) * 48, 1), band: 'Fail (F)' };
}

export function percentageToAustralia7(pct: number): { gpa7: number; band: string } {
  const p = clamp(pct, 0, 100);
  if (p >= 85) return { gpa7: 7.0, band: 'HD (High Distinction)' };
  if (p >= 75) return { gpa7: round(6.0 + ((p - 75) / 10) * 0.9, 1), band: 'D (Distinction)' };
  if (p >= 65) return { gpa7: round(5.0 + ((p - 65) / 10) * 0.9, 1), band: 'C (Credit)' };
  if (p >= 50) return { gpa7: round(4.0 + ((p - 50) / 15) * 0.9, 1), band: 'P (Pass)' };
  return { gpa7: 0.0, band: 'F (Fail)' };
}

export function france20ToUsGpa(score: number): { gpa: number; pct: number; mention: string } {
  const s = clamp(score, 0, 20);
  if (s >= 16) return { gpa: 4.0, pct: round(Math.min(100, 92 + (s - 16) * 2), 1), mention: 'Très Bien' };
  if (s >= 14) return { gpa: round(3.6 + ((s - 14) / 2) * 0.4, 2), pct: round(86 + ((s - 14) / 2) * 6, 1), mention: 'Bien' };
  if (s >= 12) return { gpa: round(3.0 + ((s - 12) / 2) * 0.6, 2), pct: round(78 + ((s - 12) / 2) * 8, 1), mention: 'Assez Bien' };
  if (s >= 10) return { gpa: round(2.0 + ((s - 10) / 2) * 1.0, 2), pct: round(68 + ((s - 10) / 2) * 10, 1), mention: 'Passable' };
  return { gpa: round((s / 10) * 1.5, 2), pct: round((s / 10) * 58, 1), mention: 'Ajourné (Fail)' };
}

export function percentageToFrance20(pct: number): { score: number; mention: string } {
  const p = clamp(pct, 0, 100);
  if (p >= 90) return { score: round(16 + ((p - 90) / 10) * 2.5, 1), mention: 'Très Bien' };
  if (p >= 80) return { score: round(14 + ((p - 80) / 10) * 1.9, 1), mention: 'Bien' };
  if (p >= 70) return { score: round(12 + ((p - 70) / 10) * 1.9, 1), mention: 'Assez Bien' };
  if (p >= 60) return { score: round(10 + ((p - 60) / 10) * 1.9, 1), mention: 'Passable' };
  return { score: round((p / 60) * 9.5, 1), mention: 'Ajourné (Fail)' };
}

export function percentageToEcts(pct: number): { grade: string; label: string } {
  const p = clamp(pct, 0, 100);
  if (p >= 90) return { grade: 'A', label: 'A (Top 10% · Excellent)' };
  if (p >= 80) return { grade: 'B', label: 'B (Next 25% · Very Good)' };
  if (p >= 70) return { grade: 'C', label: 'C (Next 30% · Good)' };
  if (p >= 60) return { grade: 'D', label: 'D (Next 25% · Satisfactory)' };
  if (p >= 50) return { grade: 'E', label: 'E (Lowest 10% Pass)' };
  if (p >= 40) return { grade: 'FX', label: 'FX (Fail — Retake)' };
  return { grade: 'F', label: 'F (Fail)' };
}

export function canadaToUsGpa(gpa: number, scale: CanadaScaleMode = '4.0'): { usGpa: number; pct: number } {
  if (scale === '4.33') {
    const capped = clamp(gpa, 0, 4.33);
    const usGpa = capped >= 4.0 ? 4.0 : round(capped, 2);
    return { usGpa, pct: usGpaToPercentage(usGpa) };
  }
  const c = clamp(gpa, 0, 4.0);
  return { usGpa: round(c, 2), pct: usGpaToPercentage(c) };
}

export function chinaToUsGpa(value: number, scale: ChinaScaleMode = '100'): { usGpa: number; pct: number } {
  if (scale === '4.0') {
    const g = clamp(value, 0, 4.0);
    return { usGpa: round(g, 2), pct: usGpaToPercentage(g) };
  }
  const p = clamp(value, 0, 100);
  if (p >= 90) return { usGpa: 4.0, pct: p };
  if (p >= 85) return { usGpa: 3.7, pct: p };
  if (p >= 82) return { usGpa: 3.3, pct: p };
  if (p >= 78) return { usGpa: 3.0, pct: p };
  if (p >= 75) return { usGpa: 2.7, pct: p };
  if (p >= 72) return { usGpa: 2.3, pct: p };
  if (p >= 68) return { usGpa: 2.0, pct: p };
  if (p >= 64) return { usGpa: 1.5, pct: p };
  if (p >= 60) return { usGpa: 1.0, pct: p };
  return { usGpa: 0.0, pct: p };
}

function getBandForGerman(g: number): string {
  if (g <= 1.5) return 'Sehr Gut (Very Good)';
  if (g <= 2.5) return 'Gut (Good)';
  if (g <= 3.5) return 'Befriedigend (Satisfactory)';
  if (g <= 4.0) return 'Ausreichend (Pass)';
  return 'Nicht bestanden (Fail)';
}

export function convertGrade(
  fromSystem: GradeSystemId,
  toSystem: GradeSystemId,
  rawInput: string,
  opts: ConversionOptions = {}
): ConversionResult {
  const num = Number.parseFloat(rawInput);
  const safeNum = Number.isFinite(num) ? num : 0;
  const gMax = opts.germanMax ?? 100;
  const gMinPass = opts.germanMinPass ?? 40;
  const canadaScale = opts.canadaScale ?? '4.0';
  const chinaScale = opts.chinaScale ?? '100';

  let pct = 0;
  let explicitUsGpa: number | null = null;
  let explicitGerman: number | null = null;
  let formulaUsed = 'Standard academic equivalence bridge';
  let inputDisplay = rawInput;

  switch (fromSystem) {
    case 'us-4': {
      const letterMatch = US_LETTER_OPTIONS.find((o) => o.value === rawInput);
      const val = letterMatch ? letterMatch.numericValue : clamp(safeNum, 0, 4.0);
      explicitUsGpa = round(val, 2);
      pct = letterMatch ? letterMatch.percentMidpoint : usGpaToPercentage(val);
      inputDisplay = letterMatch ? `${letterMatch.value} (${val.toFixed(1)})` : `${val.toFixed(2)} / 4.0`;
      if (toSystem === 'german') {
        const minUsPass = opts.germanMinPass && opts.germanMinPass <= 4 ? opts.germanMinPass : 2.0;
        const maxUs = opts.germanMax && opts.germanMax <= 4.33 ? opts.germanMax : 4.0;
        explicitGerman = computeModifiedBavarian(val, maxUs, minUsPass);
        formulaUsed = `Modified Bavarian: 1 + 3 × ((${maxUs} − ${val.toFixed(2)}) / (${maxUs} − ${minUsPass}))`;
      } else {
        formulaUsed = 'US unweighted 4.0 letter-grade band mapping';
      }
      break;
    }
    case 'india-10': {
      const c = clamp(safeNum, 0, 10);
      const res = indiaCgpaToPercentage(c, opts);
      pct = res.pct;
      inputDisplay = `${c.toFixed(2)} / 10.0`;
      if (toSystem === 'german') {
        const minCgpaPass = opts.germanMinPass && opts.germanMinPass <= 10 ? opts.germanMinPass : 4.0;
        explicitGerman = computeModifiedBavarian(c, 10, minCgpaPass);
        formulaUsed = `Modified Bavarian: 1 + 3 × ((10 − ${c.toFixed(2)}) / (10 − ${minCgpaPass}))`;
      } else {
        formulaUsed = res.formula;
      }
      break;
    }
    case 'percentage': {
      pct = clamp(safeNum, 0, 100);
      inputDisplay = `${round(pct, 2)}%`;
      if (toSystem === 'german') {
        explicitGerman = computeModifiedBavarian(pct, gMax, gMinPass);
        formulaUsed = `Modified Bavarian: 1 + 3 × ((${gMax} − ${round(pct, 2)}) / (${gMax} − ${gMinPass}))`;
      } else {
        formulaUsed = 'Global percentage band mapping';
      }
      break;
    }
    case 'uk-honours': {
      const matched = UK_HONOURS_OPTIONS.find((o) => o.value === rawInput) ?? UK_HONOURS_OPTIONS[1];
      const ukRes = ukHonoursToUsGpa(matched.value);
      pct = ukRes.pct;
      explicitUsGpa = ukRes.gpa;
      inputDisplay = matched.value;
      formulaUsed = `UK Honours (${ukRes.band}) direct equivalency`;
      break;
    }
    case 'german': {
      const g = clamp(safeNum, 1.0, 5.0);
      explicitGerman = formatGermanTruncated(g);
      pct = germanToPercentage(g, gMax, gMinPass);
      inputDisplay = `${g.toFixed(1)} (German scale)`;
      formulaUsed = `Inverse Modified Bavarian (Nmax=${gMax}, Nmin=${gMinPass})`;
      break;
    }
    case 'canada-4': {
      const maxScale = canadaScale === '4.33' ? 4.33 : 4.0;
      const cVal = clamp(safeNum, 0, maxScale);
      const cRes = canadaToUsGpa(cVal, canadaScale);
      explicitUsGpa = cRes.usGpa;
      pct = cRes.pct;
      inputDisplay = `${cVal.toFixed(2)} / ${canadaScale}`;
      formulaUsed = canadaScale === '4.33' ? 'Canada 4.33 (A+ capped at 4.0)' : 'Canada 4.0 direct parity';
      break;
    }
    case 'australia-7': {
      const matched = AUSTRALIA_7_OPTIONS.find((o) => o.value === rawInput);
      const val = matched ? matched.numericValue : clamp(safeNum, 0, 7.0);
      const auRes = australia7ToUsGpa(val);
      explicitUsGpa = auRes.gpa;
      pct = auRes.pct;
      inputDisplay = `${val.toFixed(1)} / 7.0 (${auRes.band})`;
      formulaUsed = 'Australia 7-point descriptor band mapping (HD/D/C/P/F)';
      break;
    }
    case 'ects': {
      const matched = ECTS_OPTIONS.find((o) => o.value === rawInput) ?? ECTS_OPTIONS[1];
      pct = matched.percentMidpoint;
      explicitUsGpa = matched.numericValue;
      inputDisplay = `ECTS ${matched.value}`;
      formulaUsed = `Bologna Process ECTS relative grade (${matched.bandLabel ?? matched.value})`;
      break;
    }
    case 'france-20': {
      const s = clamp(safeNum, 0, 20);
      const frRes = france20ToUsGpa(s);
      explicitUsGpa = frRes.gpa;
      pct = frRes.pct;
      inputDisplay = `${round(s, 1)} / 20 (${frRes.mention})`;
      if (toSystem === 'german') {
        const maxFr = opts.germanMax && opts.germanMax <= 20 ? opts.germanMax : 20;
        const minFr = opts.germanMinPass && opts.germanMinPass <= 20 ? opts.germanMinPass : 10;
        explicitGerman = computeModifiedBavarian(s, maxFr, minFr);
        formulaUsed = `Modified Bavarian: 1 + 3 × ((${maxFr} − ${round(s, 1)}) / (${maxFr} − ${minFr}))`;
      } else {
        formulaUsed = `French higher-education mention mapping (${frRes.mention})`;
      }
      break;
    }
    case 'china-100': {
      const maxScale = chinaScale === '4.0' ? 4.0 : 100;
      const val = clamp(safeNum, 0, maxScale);
      const chRes = chinaToUsGpa(val, chinaScale);
      explicitUsGpa = chRes.usGpa;
      pct = chRes.pct;
      inputDisplay = chinaScale === '4.0' ? `${val.toFixed(2)} / 4.0` : `${round(val, 1)} / 100`;
      if (toSystem === 'german') {
        const maxCh = opts.germanMax ?? (chinaScale === '4.0' ? 4.0 : 100);
        const minCh = opts.germanMinPass ?? (chinaScale === '4.0' ? 2.0 : 60);
        explicitGerman = computeModifiedBavarian(val, maxCh, minCh);
        formulaUsed = `Modified Bavarian: 1 + 3 × ((${maxCh} − ${round(val, 1)}) / (${maxCh} − ${minCh}))`;
      } else {
        formulaUsed = chinaScale === '4.0' ? 'China 4.0 scale parity' : 'China 100-point standard GPA bands (PKU/WES reference)';
      }
      break;
    }
  }

  const usBand = explicitUsGpa !== null
    ? { gpa: explicitUsGpa, letter: percentageToUsGpa(pct).letter, band: percentageToUsGpa(pct).band }
    : percentageToUsGpa(pct);
  const uk = percentageToUkHonours(pct);
  const germanVal = explicitGerman !== null ? explicitGerman : computeModifiedBavarian(pct, gMax, gMinPass);
  const au = percentageToAustralia7(pct);
  const ects = percentageToEcts(pct);
  const fr = percentageToFrance20(pct);
  const indiaCgpaOut = percentageToIndiaCgpa(pct, opts);

  const equivalents = {
    usGpa: usBand.gpa.toFixed(2),
    usLetter: usBand.letter,
    percentage: `${round(pct, 1)}%`,
    indiaCgpa: `${indiaCgpaOut.toFixed(2)} / 10`,
    ukHonours: uk.label,
    germanGrade: germanVal.toFixed(1),
    canadaGpa: `${(canadaScale === '4.33' ? Math.min(4.33, usBand.gpa) : usBand.gpa).toFixed(2)} / ${canadaScale}`,
    australiaGpa: `${au.gpa7.toFixed(1)} / 7.0`,
    ects: ects.grade,
    france20: `${fr.score.toFixed(1)} / 20`,
    china100: chinaScale === '4.0' ? `${usBand.gpa.toFixed(2)} / 4.0` : `${round(pct, 1)} / 100`,
  };

  let convertedValue = equivalents.usGpa;
  let convertedBand = `${usBand.letter} · ${usBand.band}`;

  switch (toSystem) {
    case 'us-4':
      convertedValue = `${equivalents.usGpa} GPA`;
      convertedBand = `Letter Grade: ${usBand.letter} (${usBand.band})`;
      break;
    case 'india-10':
      convertedValue = equivalents.indiaCgpa;
      convertedBand = `Derived from ${round(pct, 1)}% (${opts.indiaPreset === 'univ-10' ? '×10' : opts.indiaPreset === 'custom-linear' ? 'custom linear' : '×9.5'})`;
      break;
    case 'percentage':
      convertedValue = equivalents.percentage;
      convertedBand = usBand.band;
      break;
    case 'uk-honours':
      convertedValue = uk.code;
      convertedBand = uk.label;
      break;
    case 'german':
      convertedValue = `${equivalents.germanGrade} Note`;
      convertedBand = getBandForGerman(germanVal);
      break;
    case 'canada-4':
      convertedValue = equivalents.canadaGpa;
      convertedBand = `Scale: ${canadaScale}`;
      break;
    case 'australia-7':
      convertedValue = equivalents.australiaGpa;
      convertedBand = au.band;
      break;
    case 'ects':
      convertedValue = `ECTS ${ects.grade}`;
      convertedBand = ects.label;
      break;
    case 'france-20':
      convertedValue = equivalents.france20;
      convertedBand = fr.mention;
      break;
    case 'china-100':
      convertedValue = equivalents.china100;
      convertedBand = chinaScale === '4.0' ? 'Chinese 4.0 Scale' : 'Chinese 100-Point Scale';
      break;
  }

  return {
    fromSystem,
    toSystem,
    inputDisplay,
    normalizedPercent: round(pct, 2),
    convertedValue,
    convertedBand,
    formulaUsed,
    equivalents,
  };
}

export interface SemesterCourseRow {
  id: string;
  name: string;
  credits: number;
  grade: string;
}

export function calculateWeightedSemesterGpa(
  rows: SemesterCourseRow[],
  system: 'us-4' | 'india-10' | 'percentage' | 'australia-7' | 'german'
): { totalCredits: number; weightedValue: number; normalizedUsGpa: number; label: string } {
  let totalCredits = 0;
  let weightedSum = 0;
  let usSum = 0;

  for (const row of rows) {
    const credits = Number(row.credits);
    if (!Number.isFinite(credits) || credits <= 0) continue;

    let numericVal = 0;
    let usEquiv = 0;

    if (system === 'us-4') {
      const opt = US_LETTER_OPTIONS.find((o) => o.value === row.grade);
      numericVal = opt ? opt.numericValue : clamp(Number.parseFloat(row.grade) || 0, 0, 4.0);
      usEquiv = numericVal;
    } else if (system === 'india-10') {
      numericVal = clamp(Number.parseFloat(row.grade) || 0, 0, 10.0);
      usEquiv = percentageToUsGpa(numericVal * 9.5).gpa;
    } else if (system === 'percentage') {
      numericVal = clamp(Number.parseFloat(row.grade) || 0, 0, 100);
      usEquiv = percentageToUsGpa(numericVal).gpa;
    } else if (system === 'australia-7') {
      numericVal = clamp(Number.parseFloat(row.grade) || 0, 0, 7.0);
      usEquiv = australia7ToUsGpa(numericVal).gpa;
    } else {
      numericVal = clamp(Number.parseFloat(row.grade) || 1.0, 1.0, 5.0);
      usEquiv = percentageToUsGpa(germanToPercentage(numericVal, 100, 40)).gpa;
    }

    totalCredits += credits;
    weightedSum += numericVal * credits;
    usSum += usEquiv * credits;
  }

  if (totalCredits <= 0) {
    return { totalCredits: 0, weightedValue: 0, normalizedUsGpa: 0, label: 'Add valid credits' };
  }

  const weightedValue = round(weightedSum / totalCredits, 2);
  const normalizedUsGpa = round(usSum / totalCredits, 2);

  let label = `${weightedValue.toFixed(2)} / 4.0 GPA`;
  if (system === 'india-10') label = `${weightedValue.toFixed(2)} / 10.0 CGPA`;
  else if (system === 'percentage') label = `${weightedValue.toFixed(2)}%`;
  else if (system === 'australia-7') label = `${weightedValue.toFixed(2)} / 7.0 GPA`;
  else if (system === 'german') label = `${weightedValue.toFixed(1)} German Note`;

  return { totalCredits: round(totalCredits, 1), weightedValue, normalizedUsGpa, label };
}

export function getRecommendedGpaPairForCountry(countryIdOrSlug?: string): {
  to: string;
  label: string;
  description: string;
} {
  const key = (countryIdOrSlug ?? '').toLowerCase();
  if (key === 'de' || key === 'germany' || key === 'at' || key === 'austria') {
    return {
      to: '/gpa-converter/percentage-to-german-grade',
      label: 'Percentage to German Grade (Bavarian Formula)',
      description: 'Convert your marks to the German 1.0–5.0 scale with customizable pass thresholds.',
    };
  }
  if (key === 'gb' || key === 'united-kingdom' || key === 'ie' || key === 'ireland') {
    return {
      to: '/gpa-converter/uk-2-1-to-us-gpa',
      label: 'UK 2:1 & First-Class Honours Converter',
      description: 'Compare UK Honours classifications (1st, 2:1, 2:2) against US 4.0 and global scales.',
    };
  }
  if (key === 'cn' || key === 'china') {
    return {
      to: '/gpa-converter/china-100-point-to-us-gpa',
      label: 'China 100-Point to US 4.0 GPA Converter',
      description: 'Translate Chinese university marks (60–100) into US 4.0 and German Bavarian equivalents.',
    };
  }
  if (key === 'au' || key === 'australia' || key === 'nz' || key === 'new-zealand') {
    return {
      to: '/gpa-converter/india-cgpa-to-australia-7-point',
      label: 'India CGPA to Australia 7-Point GPA Converter',
      description: 'Translate 10-point CGPA and percentages into Australian HD/D/C/P 7-point equivalents.',
    };
  }
  if (key === 'ca' || key === 'canada') {
    return {
      to: '/gpa-converter/india-cgpa-to-canada-4-0',
      label: 'India CGPA to Canada 4.0 / 4.33 Converter',
      description: 'Check UofT, UBC, McGill, and SFU grade equivalents on standard Canadian scales.',
    };
  }
  if (key === 'fr' || key === 'france') {
    return {
      to: '/gpa-converter/france-20-point-to-german-grade',
      label: 'France 20-Point to German Grade Converter',
      description: 'Convert French /20 marks (Très Bien, Bien) to German Bavarian and US 4.0 scales.',
    };
  }
  if (
    ['nl', 'netherlands', 'se', 'sweden', 'fi', 'finland', 'dk', 'denmark', 'it', 'italy', 'es', 'spain', 'pl', 'poland', 'be', 'belgium', 'ch', 'switzerland', 'cz', 'czechia', 'hu', 'hungary', 'pt', 'portugal', 'no', 'norway'].includes(key)
  ) {
    return {
      to: '/gpa-converter/ects-to-us-gpa',
      label: 'European ECTS Grade to US 4.0 GPA Converter',
      description: 'Compare Bologna Process ECTS grades (A–F) with US 4.0 and percentage scores.',
    };
  }
  if (key === 'in' || key === 'india') {
    return {
      to: '/gpa-converter/india-cgpa-to-percentage',
      label: 'India CGPA to Percentage (CBSE ×9.5 & ×10)',
      description: 'Switch between CBSE/AICTE ×9.5, University ×10, and custom linear formulas.',
    };
  }
  return {
    to: '/gpa-converter/india-cgpa-to-us-gpa',
    label: 'Global CGPA & Percentage to US 4.0 GPA',
    description: 'Check your academic eligibility across 10 major international grading scales.',
  };
}

// --- Phase 3: Target GPA Planner & Admission Eligibility Checker ---

export type TargetGpaScale =
  | 'us-4'
  | 'india-10'
  | 'canada-4.33'
  | 'australia-7'
  | 'percentage'
  | 'german';

export type TargetFeasibility = 'achievable' | 'challenging' | 'impossible';

export interface TargetGpaPlanInput {
  scale: TargetGpaScale;
  currentGpa: number;
  completedCredits: number;
  targetGpa: number;
  upcomingCredits: number;
}

export interface TargetGpaPlanResult {
  scale: TargetGpaScale;
  scaleLabel: string;
  scaleMax: number;
  scaleMin: number;
  inverted: boolean;
  requiredGpa: number;
  requiredDisplay: string;
  feasibility: TargetFeasibility;
  marginPercent: number;
  tip: string;
  summary: string;
  isValid: boolean;
  validationMessage?: string;
}

export const TARGET_GPA_SCALES: Record<
  TargetGpaScale,
  { label: string; shortUnit: string; min: number; max: number; step: number; inverted: boolean; defaultCurrent: number; defaultTarget: number }
> = {
  'us-4': {
    label: 'US 4.0 GPA Scale',
    shortUnit: '/ 4.0',
    min: 0,
    max: 4.0,
    step: 0.01,
    inverted: false,
    defaultCurrent: 3.1,
    defaultTarget: 3.25,
  },
  'india-10': {
    label: 'India 10-Point CGPA',
    shortUnit: '/ 10.0',
    min: 0,
    max: 10.0,
    step: 0.01,
    inverted: false,
    defaultCurrent: 7.6,
    defaultTarget: 8.2,
  },
  'canada-4.33': {
    label: 'Canada 4.33 GPA Scale',
    shortUnit: '/ 4.33',
    min: 0,
    max: 4.33,
    step: 0.01,
    inverted: false,
    defaultCurrent: 3.2,
    defaultTarget: 3.6,
  },
  'australia-7': {
    label: 'Australia 7-Point GPA',
    shortUnit: '/ 7.0',
    min: 0,
    max: 7.0,
    step: 0.05,
    inverted: false,
    defaultCurrent: 5.2,
    defaultTarget: 6.0,
  },
  percentage: {
    label: 'Percentage (0–100%)',
    shortUnit: '%',
    min: 0,
    max: 100,
    step: 0.1,
    inverted: false,
    defaultCurrent: 72,
    defaultTarget: 78,
  },
  german: {
    label: 'German Scale (1.0 Best – 4.0 Pass)',
    shortUnit: 'Note',
    min: 1.0,
    max: 5.0,
    step: 0.1,
    inverted: true,
    defaultCurrent: 2.6,
    defaultTarget: 2.1,
  },
};

export function calculateTargetGpaPlan(input: TargetGpaPlanInput): TargetGpaPlanResult {
  const meta = TARGET_GPA_SCALES[input.scale];
  const current = Number(input.currentGpa);
  const completed = Number(input.completedCredits);
  const target = Number(input.targetGpa);
  const upcoming = Number(input.upcomingCredits);

  if (
    !Number.isFinite(completed) ||
    !Number.isFinite(upcoming) ||
    completed < 0 ||
    upcoming <= 0 ||
    !Number.isFinite(current) ||
    !Number.isFinite(target)
  ) {
    return {
      scale: input.scale,
      scaleLabel: meta.label,
      scaleMax: meta.max,
      scaleMin: meta.min,
      inverted: meta.inverted,
      requiredGpa: 0,
      requiredDisplay: '—',
      feasibility: 'achievable',
      marginPercent: 0,
      tip: 'Enter positive upcoming credits along with your current and target scores.',
      summary: '',
      isValid: false,
      validationMessage: 'Upcoming credits must be greater than 0 and all values must be valid numbers.',
    };
  }

  const totalCredits = completed + upcoming;
  const rawRequired = (target * totalCredits - current * completed) / upcoming;
  const decimals = input.scale === 'percentage' ? 1 : input.scale === 'german' ? 2 : 2;
  const requiredGpa = round(rawRequired, decimals);
  const formattedReq =
    input.scale === 'percentage'
      ? `${requiredGpa.toFixed(1)}%`
      : input.scale === 'german'
        ? `${requiredGpa.toFixed(2)} Note`
        : `${requiredGpa.toFixed(2)} ${meta.shortUnit}`;

  let feasibility: TargetFeasibility = 'achievable';
  let tip = '';
  let marginPercent = 0;

  if (meta.inverted) {
    // German scale: 1.0 is best, 4.0 is lowest pass, 5.0 is fail
    marginPercent = clamp(((4.0 - requiredGpa) / 3.0) * 100, 0, 100);
    if (requiredGpa < 1.0) {
      feasibility = 'impossible';
      const bestPossible = round((1.0 * upcoming + current * completed) / totalCredits, 2);
      tip = `Even a perfect 1.0 across ${upcoming} credits only brings your average to ${bestPossible.toFixed(2)}. Add more graded credits/electives, highlight thesis strength, or target programmes with 2.5 cutoffs.`;
    } else if (requiredGpa <= 1.6) {
      feasibility = 'challenging';
      tip = `Reaching ${formattedReq} demands Sehr Gut (1.0–1.5) performance across upcoming exams. Prioritize core weighted modules and thesis preparation to maximize your cumulative average.`;
    } else if (requiredGpa >= current) {
      feasibility = 'achievable';
      tip = `Your current average (${current.toFixed(2)}) is already at or better than your target (${target.toFixed(2)}). Maintaining ${formattedReq} or better keeps you comfortably on track for German admissions.`;
    } else {
      feasibility = 'achievable';
      tip = `A ${formattedReq} average across upcoming credits is realistic with consistent Gut performance. Remember that German Master’s portals truncate decimals after the first digit (e.g., 1.79 → 1.7).`;
    }
  } else {
    const span = meta.max - meta.min || 1;
    marginPercent = clamp(((requiredGpa - meta.min) / span) * 100, 0, 100);
    const ratio = requiredGpa / meta.max;
    const isAlreadyMet = target <= current && requiredGpa <= current;

    if (requiredGpa > meta.max) {
      feasibility = 'impossible';
      const maxAchievable = round((meta.max * upcoming + current * completed) / totalCredits, decimals);
      const maxDisplay =
        input.scale === 'percentage' ? `${maxAchievable.toFixed(1)}%` : `${maxAchievable.toFixed(2)} ${meta.shortUnit}`;
      tip = `Even earning a perfect ${meta.max} across ${upcoming} upcoming credits yields at most ${maxDisplay}. Consider adding extra graded credits, retaking low-grade courses, or strengthening GRE/GMAT & research experience.`;
    } else if (ratio >= 0.91) {
      feasibility = 'challenging';
      tip = `Maintaining ${formattedReq} leaves very little room for dips. Balance heavy STEM courses with manageable electives, use office hours early, and focus on high-credit modules that move your GPA fastest.`;
    } else if (isAlreadyMet) {
      feasibility = 'achievable';
      tip = `Your current score (${current.toFixed(input.scale === 'percentage' ? 1 : 2)}) already meets or exceeds ${target.toFixed(input.scale === 'percentage' ? 1 : 2)}. Averaging ${formattedReq} or higher preserves your target for scholarship and graduate applications.`;
    } else {
      feasibility = 'achievable';
      tip = `Aiming for ${formattedReq} over ${upcoming} credits is realistically achievable. Focus on courses with the highest credit weight and keep an upward final-year trend—graduate admissions notice junior/senior improvement.`;
    }
  }

  return {
    scale: input.scale,
    scaleLabel: meta.label,
    scaleMax: meta.max,
    scaleMin: meta.min,
    inverted: meta.inverted,
    requiredGpa,
    requiredDisplay: formattedReq,
    feasibility,
    marginPercent: round(marginPercent, 1),
    tip,
    summary: `Target ${meta.label}: Current ${current} (${completed} credits) → Goal ${target} with ${upcoming} upcoming credits = Required ${formattedReq} (${feasibility}).`,
    isValid: true,
  };
}

export type AdmissionReadinessTier = 'top-tier' | 'selective' | 'moderate' | 'pathway';

export interface DestinationEligibilityResult {
  countryCode: 'US' | 'GB' | 'DE' | 'CA' | 'AU';
  countryName: string;
  tier: AdmissionReadinessTier;
  tierLabel: string;
  convertedBenchmark: string;
  benchmarkRule: string;
  countryPath: string;
  pairConverterPath: string;
  pairConverterLabel: string;
}

export function checkAdmissionEligibility(
  fromSystem: GradeSystemId,
  rawInput: string,
  opts: ConversionOptions = {}
): {
  conversion: ConversionResult;
  usGpaNum: number;
  germanNum: number;
  destinations: DestinationEligibilityResult[];
} {
  const conversion = convertGrade(fromSystem, 'us-4', rawInput, opts);
  const pct = conversion.normalizedPercent;

  // Apply realistic international graduate evaluation benchmarks for stricter-scale home systems
  // (e.g. Indian 80.75% / 8.5 CGPA is typically assessed around 3.5–3.7 US GPA rather than domestic US B− 2.7).
  const rawUsGpaNum = clamp(Number.parseFloat(conversion.equivalents.usGpa) || 0, 0, 4.0);
  const usGpaNum =
    fromSystem === 'india-10'
      ? (() => {
          const cgpa = clamp(Number.parseFloat(rawInput) || 0, 0, 10);
          if (cgpa >= 9.0) return 3.85;
          if (cgpa >= 8.5) return round(3.55 + ((cgpa - 8.5) / 0.5) * 0.3, 2);
          if (cgpa >= 8.0) return round(3.35 + ((cgpa - 8.0) / 0.5) * 0.2, 2);
          if (cgpa >= 7.5) return round(3.15 + ((cgpa - 7.5) / 0.5) * 0.2, 2);
          if (cgpa >= 7.0) return round(2.95 + ((cgpa - 7.0) / 0.5) * 0.2, 2);
          if (cgpa >= 6.5) return round(2.75 + ((cgpa - 6.5) / 0.5) * 0.2, 2);
          if (cgpa >= 6.0) return round(2.4 + ((cgpa - 6.0) / 0.5) * 0.35, 2);
          return round(clamp((cgpa / 6.0) * 2.3, 0, 2.3), 2);
        })()
      : fromSystem === 'percentage'
        ? (() => {
            if (pct >= 90) return 3.9;
            if (pct >= 80) return round(3.4 + ((pct - 80) / 10) * 0.45, 2);
            if (pct >= 70) return round(3.0 + ((pct - 70) / 10) * 0.4, 2);
            if (pct >= 60) return round(2.6 + ((pct - 60) / 10) * 0.4, 2);
            return rawUsGpaNum;
          })()
        : rawUsGpaNum;

  // Compute direct Modified Bavarian estimate for Germany using appropriate scale defaults
  const germanConv =
    fromSystem === 'india-10'
      ? convertGrade('india-10', 'german', rawInput, {
          ...opts,
          germanMax: 10,
          germanMinPass: opts.germanMinPass && opts.germanMinPass <= 10 ? opts.germanMinPass : 4,
        })
      : fromSystem === 'china-100'
        ? convertGrade('china-100', 'german', rawInput, {
            ...opts,
            germanMax: opts.chinaScale === '4.0' ? 4 : 100,
            germanMinPass: opts.chinaScale === '4.0' ? 2 : 60,
          })
        : fromSystem === 'france-20'
          ? convertGrade('france-20', 'german', rawInput, {
              ...opts,
              germanMax: 20,
              germanMinPass: 10,
            })
          : fromSystem === 'us-4'
            ? convertGrade('us-4', 'german', rawInput, {
                ...opts,
                germanMax: 4,
                germanMinPass: 2,
              })
            : fromSystem === 'german'
              ? convertGrade('german', 'german', rawInput, opts)
              : convertGrade('percentage', 'german', String(pct), {
                  ...opts,
                  germanMax: 100,
                  germanMinPass: 40,
                });

  const germanNum = clamp(Number.parseFloat(germanConv.equivalents.germanGrade) || 5.0, 1.0, 5.0);
  const auRes = percentageToAustralia7(pct);
  const ukRes = percentageToUkHonours(pct);

  const tierFromUsGpa = (
    gpa: number,
    topCut: number,
    selectiveCut: number,
    moderateCut: number
  ): { tier: AdmissionReadinessTier; label: string } => {
    if (gpa >= topCut) return { tier: 'top-tier', label: 'Top-Tier' };
    if (gpa >= selectiveCut) return { tier: 'selective', label: 'Selective' };
    if (gpa >= moderateCut) return { tier: 'moderate', label: 'Moderate' };
    return { tier: 'pathway', label: 'Foundation Pathway' };
  };

  const usTier = tierFromUsGpa(usGpaNum, 3.6, 3.2, 2.8);
  const ukTier = tierFromUsGpa(usGpaNum, 3.6, 3.15, 2.7);
  const caTier = tierFromUsGpa(usGpaNum, 3.55, 3.1, 2.75);
  const auTier =
    auRes.gpa7 >= 6.2
      ? { tier: 'top-tier' as const, label: 'Top-Tier' }
      : auRes.gpa7 >= 5.5
        ? { tier: 'selective' as const, label: 'Selective' }
        : auRes.gpa7 >= 4.7
          ? { tier: 'moderate' as const, label: 'Moderate' }
          : { tier: 'pathway' as const, label: 'Foundation Pathway' };

  const deTier =
    germanNum <= 1.7
      ? { tier: 'top-tier' as const, label: 'Top-Tier' }
      : germanNum <= 2.3
        ? { tier: 'selective' as const, label: 'Selective' }
        : germanNum <= 2.8
          ? { tier: 'moderate' as const, label: 'Moderate' }
          : { tier: 'pathway' as const, label: 'Foundation Pathway' };

  const destinations: DestinationEligibilityResult[] = [
    {
      countryCode: 'US',
      countryName: 'United States',
      tier: usTier.tier,
      tierLabel: usTier.label,
      convertedBenchmark: `${usGpaNum.toFixed(2)} / 4.0 GPA est.`,
      benchmarkRule: 'Most Master’s set ~3.0 min; Ivy/top STEM cohorts average 3.6–3.9.',
      countryPath: '/countries/usa',
      pairConverterPath:
        fromSystem === 'india-10'
          ? '/gpa-converter/india-cgpa-to-us-gpa'
          : fromSystem === 'china-100'
            ? '/gpa-converter/china-100-point-to-us-gpa'
            : fromSystem === 'uk-honours'
              ? '/gpa-converter/uk-first-class-to-us-gpa'
              : fromSystem === 'france-20'
                ? '/gpa-converter/france-20-point-to-us-gpa'
                : '/gpa-converter/percentage-to-us-4-0-gpa',
      pairConverterLabel: 'US 4.0 Converter',
    },
    {
      countryCode: 'GB',
      countryName: 'United Kingdom',
      tier: ukTier.tier,
      tierLabel: ukTier.label,
      convertedBenchmark: ukRes.label,
      benchmarkRule: 'Russell Group typically asks 2:1 eq. (~3.2+); Oxbridge/LSE seek 1st eq.',
      countryPath: '/countries/united-kingdom',
      pairConverterPath:
        fromSystem === 'india-10'
          ? '/gpa-converter/india-cgpa-to-uk-honours'
          : fromSystem === 'us-4'
            ? '/gpa-converter/us-gpa-to-uk-honours'
            : '/gpa-converter/uk-2-1-to-us-gpa',
      pairConverterLabel: 'UK Honours Converter',
    },
    {
      countryCode: 'DE',
      countryName: 'Germany',
      tier: deTier.tier,
      tierLabel: deTier.label,
      convertedBenchmark: `${germanNum.toFixed(1)} German Note`,
      benchmarkRule: '1.0 is best, 4.0 pass. Public Master’s often require ≤ 2.5; TU9 ≤ 1.7–2.0.',
      countryPath: '/countries/germany',
      pairConverterPath:
        fromSystem === 'india-10'
          ? '/gpa-converter/india-cgpa-to-german-grade'
          : fromSystem === 'us-4'
            ? '/gpa-converter/us-gpa-to-german-grade'
            : fromSystem === 'china-100'
              ? '/gpa-converter/china-100-point-to-german-grade'
              : fromSystem === 'france-20'
                ? '/gpa-converter/france-20-point-to-german-grade'
                : '/gpa-converter/percentage-to-german-grade',
      pairConverterLabel: 'German Bavarian Tool',
    },
    {
      countryCode: 'CA',
      countryName: 'Canada',
      tier: caTier.tier,
      tierLabel: caTier.label,
      convertedBenchmark: `${usGpaNum.toFixed(2)} / 4.0 eq.`,
      benchmarkRule: 'Most grad schools evaluate final 60 credits: 3.0 min; UofT/UBC ~3.5+.',
      countryPath: '/countries/canada',
      pairConverterPath:
        fromSystem === 'us-4'
          ? '/gpa-converter/us-gpa-to-canada-4-0'
          : '/gpa-converter/india-cgpa-to-canada-4-0',
      pairConverterLabel: 'Canada 4.0 Converter',
    },
    {
      countryCode: 'AU',
      countryName: 'Australia',
      tier: auTier.tier,
      tierLabel: auTier.label,
      convertedBenchmark: `${auRes.gpa7.toFixed(1)} / 7.0 (${auRes.band.split(' ')[0]})`,
      benchmarkRule: 'Go8 Master’s often seek 5.0–5.5/7.0 (Credit+); Distinction is 6.0+.',
      countryPath: '/countries/australia',
      pairConverterPath:
        fromSystem === 'india-10'
          ? '/gpa-converter/india-cgpa-to-australia-7-point'
          : '/gpa-converter/australia-7-point-to-us-4-0',
      pairConverterLabel: 'Australia 7-Pt Tool',
    },
  ];

  return { conversion, usGpaNum, germanNum, destinations };
}

