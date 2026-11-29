// Stałe szaty graficznej „Kurs na LDEK” (INSTRUKCJA §6, ref/PREZENTACJE.md, mockup).
// Wszystkie wymiary w builderze liczymy w pikselach siatki 1920 × 1080; PX przelicza na cale.
export const PX = 1 / 144;            // 1 px siatki = 1/144 cala = 0,5 pt
export const SW = 1920, SH = 1080;    // slajd na siatce
export const W_IN = 13.333, H_IN = 7.5;

export const M = 128;                 // margines boczny
export const CW = SW - 2 * M;         // szerokość pola treści: 1664
export const LABEL_Y = 116, LABEL_H = 36;   // etykieta sekcji
export const TITLE_Y = 164;                 // góra tytułu
export const TITLE_GAP = 34;                // odstęp tytuł → treść
export const BODY_BOTTOM = 936;             // dół pola treści
export const FOOT_CY = 988;                 // oś stopki (pas 64–160 px od dołu)
export const G = 24;                        // odstęp podstawowy między kartami
export const R_CARD = 22, R_TILE = 14;

// Paleta (hex bez #)
export const K = {
  butelka: '173A2A', zielen: '2F5A33', krem: 'EFE4C6', kosc: 'F7F3E8', bursztyn: 'E9A53A',
  szron: 'E4ECE5', mgla: 'CFDBD1', porost: 'AFC2B3', porostJ: 'C9D6CB', patyna: '87A08F',
  mech: '5E7F6A', las: '4A6E52', biel: 'FFFFFF', bez: 'EDE6D6',
  szara: 'DCE4DD',          // kropka „bez wyróżnienia”
  linie: 'E2E6DE',          // linie tabel i wierszy
  wyr: 'FBF8F0',            // wiersz wyróżniony
  cieple: 'F6F1E1', ciepleB: 'C9B37F',   // skutek, objaw
  lekT: 'F3D9D2', lekS: '8F2F22',        // lek, czynnik szkodliwy
  strefa: 'F1ECDD',
  kartaC: '1E4634', kartaCB: '2A4A3A',   // karty i linie na ciemnym tle
};

// Kroje (nazwy rodzin widziane przez PowerPoint) i klucze metryk
export const FONT = { r: 'Hanken Grotesk', s: 'Hanken Grotesk SemiBold', x: 'Hanken Grotesk ExtraBold' };
export const LH = 1.303;              // naturalna interlinia kroju (hhea: 1000 + 303)

// Rozmiary pisma (pt)
export const SZ = {
  label: 16, title: [36, 34], body: [24, 22, 20, 18], bodyMin: 18,
  cardHead: [22, 20], cell: [18, 17, 16], node: [20, 18, 17, 16], caption: 13, foot: 16, pill: 16,
};

export const DOT = 20;                // złota kropka: średnica
export const DOT_GAP = 22;            // odstęp kropka → tekst

// Skala zieleni (macierz, skala, przekrój)
export const RAMP = [K.szron, K.mgla, K.porost, K.patyna, K.mech, K.zielen, K.butelka];
export const onRamp = (hex) => ([K.mech, K.zielen, K.butelka].includes(hex) ? K.krem : K.butelka);

export const BRAND = 'Kurs na LDEK';
