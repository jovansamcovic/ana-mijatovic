import type { SVGProps } from "react";

/**
 * Znak: mozak gledan odozgo, čija je središnja linija sastavljena
 * od dva profila okrenuta jedan prema drugom (dvostruka slika, po uzoru na Dalija).
 */
const PROFILE =
  "M97 14 C88 18 82 26 83 38 C84 46 86 50 88 53 C86 56 85 58 86 62 C90 68 96 72 98 77 C96 80 92 81 88 82 C90 84 93 86 92 89 C90 91 88 91 87 93 C90 95 92 97 90 100 C88 103 85 103 85 106 C86 110 91 112 89 117 C87 121 82 121 81 126 C80 136 92 146 97 158 L97 194";
const OUTLINE = "M97 158 C62 176 20 156 14 112 C8 64 40 10 97 14";
const GYRI_LEFT =
  "M24 70 C34 60 44 76 54 66 C58 62 62 64 64 60 M50 30 C52 38 46 46 54 50 M18 102 C30 94 38 110 50 102 C56 98 60 104 66 100 M30 136 C40 126 50 142 62 132 M40 88 C44 82 52 90 58 84";
const GYRI_RIGHT =
  "M24 74 C34 64 44 80 54 70 C58 66 62 68 64 64 M48 32 C50 40 44 48 52 52 M18 106 C30 98 38 114 50 106 C56 102 60 108 66 104 M28 140 C38 130 48 146 60 136 M38 92 C42 86 50 94 56 88";

type BrandMarkProps = Omit<SVGProps<SVGSVGElement>, "stroke"> & {
  /** Boja profila i obrisa. */
  stroke?: string;
  /** Boja vijuga; `null` sakriva vijuge (pojednostavljen znak za male veličine). */
  gyri?: string | null;
  /** Boja tačke između lica; `null` je sakriva. */
  dot?: string | null;
  /** Debljina glavne linije u jedinicama viewBox-a (200). */
  weight?: number;
  title?: string;
};

export function BrandMark({
  stroke = "currentColor",
  gyri = null,
  dot = null,
  weight = 3,
  title,
  ...props
}: BrandMarkProps) {
  const half = (gyriPath: string) => (
    <>
      <path d={PROFILE} stroke={stroke} strokeWidth={weight} />
      <path d={OUTLINE} stroke={stroke} strokeWidth={weight * 0.9} />
      {gyri ? <path d={gyriPath} stroke={gyri} strokeWidth={weight * 0.45} /> : null}
    </>
  );

  return (
    <svg
      viewBox="0 6 200 194"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      {...props}
    >
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g>{half(GYRI_LEFT)}</g>
        <g transform="translate(200 0) scale(-1 1)">{half(GYRI_RIGHT)}</g>
      </g>
      {dot ? <circle cx="100" cy="66" r={weight * 1.1} fill={dot} /> : null}
    </svg>
  );
}
