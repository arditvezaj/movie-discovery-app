import { ReactNode, memo } from "react";
import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, ClipPath, Defs, G, Path, Rect } from "react-native-svg";

import { Inks, displayFont, posterInks } from "../../theme";
import type { Movie } from "../../types/Movie";
import { genresOf } from "../../utils/film";

/** Where a shape may draw: the sheet (w, h), its centre (x, y) and a unit that fits it (u). */
type Sheet = {
  w: number;
  h: number;
  x: number;
  y: number;
  u: number;
  inks: Inks;
  id: string;
};

const half = (x: number, y: number, r: number, up = true) =>
  `M${x - r} ${y}A${r} ${r} 0 0 ${up ? 1 : 0} ${x + r} ${y}Z`;

const shapes = {
  orbit: ({ x, y, u, inks }: Sheet) => (
    <>
      <Circle
        cx={x}
        cy={y}
        r={u * 0.62}
        stroke={inks.second}
        strokeWidth={u * 0.025}
        fill="none"
      />
      <Circle
        cx={x}
        cy={y}
        r={u * 0.46}
        stroke={inks.second}
        strokeWidth={u * 0.025}
        fill="none"
      />
      <Circle cx={x} cy={y} r={u * 0.28} fill={inks.first} />
      <Circle
        cx={x + u * 0.44}
        cy={y - u * 0.44}
        r={u * 0.1}
        fill={inks.second}
      />
      <Circle
        cx={x - u * 0.4}
        cy={y + u * 0.23}
        r={u * 0.055}
        fill={inks.first}
      />
    </>
  ),
  stairs: ({ w, h, x, y, u, inks }: Sheet) => (
    <>
      <Circle
        cx={x + u * 0.12}
        cy={y - u * 0.16}
        r={u * 0.3}
        fill={inks.first}
      />
      <Path
        fill={inks.second}
        d={`M0 ${h}V${y - u * 0.02}H${w * 0.25}V${y + u * 0.14}H${w * 0.5}V${y + u * 0.3}H${w * 0.75}V${y + u * 0.46}H${w}V${h}Z`}
      />
    </>
  ),
  keyhole: ({ x, y, u, inks }: Sheet) => (
    <>
      <Circle cx={x} cy={y} r={u * 0.46} fill={inks.second} />
      <Circle cx={x} cy={y - u * 0.12} r={u * 0.14} fill={inks.first} />
      <Path
        d={`M${x - u * 0.07} ${y - u * 0.06}H${x + u * 0.07}L${x + u * 0.15} ${y + u * 0.28}H${x - u * 0.15}Z`}
        fill={inks.first}
      />
    </>
  ),
  smiles: ({ x, y, u, inks }: Sheet) => (
    <>
      <Path d={half(x, y - u * 0.3, u * 0.42, false)} fill={inks.first} />
      <Path d={half(x, y + u * 0.14, u * 0.42, false)} fill={inks.second} />
      <Circle
        cx={x - u * 0.2}
        cy={y - u * 0.42}
        r={u * 0.07}
        fill={inks.second}
      />
      <Circle
        cx={x + u * 0.2}
        cy={y - u * 0.42}
        r={u * 0.07}
        fill={inks.second}
      />
    </>
  ),
  rings: ({ x, y, u, inks, id }: Sheet) => (
    <>
      <Defs>
        <ClipPath id={`${id}-left`}>
          <Circle cx={x - u * 0.19} cy={y} r={u * 0.34} />
        </ClipPath>
      </Defs>
      <Circle cx={x - u * 0.19} cy={y} r={u * 0.34} fill={inks.first} />
      <Circle cx={x + u * 0.19} cy={y} r={u * 0.34} fill={inks.second} />
      <G clipPath={`url(#${id}-left)`}>
        <Circle cx={x + u * 0.19} cy={y} r={u * 0.34} fill={inks.text} />
      </G>
    </>
  ),
  eye: ({ x, y, u, inks }: Sheet) => (
    <>
      <Path
        d={`M${x - u * 0.56} ${y}Q${x} ${y - u * 0.62} ${x + u * 0.56} ${y}Q${x} ${y + u * 0.62} ${x - u * 0.56} ${y}Z`}
        fill={inks.second}
      />
      <Circle cx={x} cy={y} r={u * 0.22} fill={inks.first} />
      <Path
        d={`M${x} ${y - u * 0.22}Q${x + u * 0.1} ${y} ${x} ${y + u * 0.22}Q${x - u * 0.1} ${y} ${x} ${y - u * 0.22}Z`}
        fill={inks.second}
      />
    </>
  ),
  blocks: ({ x, y, u, inks }: Sheet) => (
    <>
      <Rect
        x={x - u * 0.4}
        y={y + u * 0.06}
        width={u * 0.38}
        height={u * 0.38}
        fill={inks.second}
      />
      <Path d={half(x + u * 0.21, y + u * 0.44, u * 0.19)} fill={inks.first} />
      <Path d={half(x + u * 0.21, y + u * 0.25, u * 0.19)} fill={inks.second} />
      <Path
        d={`M${x - u * 0.4} ${y + u * 0.06}L${x - u * 0.21} ${y - u * 0.32}L${x - u * 0.02} ${y + u * 0.06}Z`}
        fill={inks.first}
      />
      <Circle
        cx={x + u * 0.21}
        cy={y - u * 0.13}
        r={u * 0.19}
        fill={inks.first}
      />
    </>
  ),
  peaks: ({ w, h, x, y, u, inks }: Sheet) => (
    <>
      <Circle
        cx={x + u * 0.2}
        cy={y - u * 0.26}
        r={u * 0.17}
        fill={inks.first}
      />
      <Path
        d={`M${-w * 0.1} ${h}L${w * 0.34} ${y - u * 0.2}L${w * 0.86} ${h}Z`}
        fill={inks.second}
      />
      <Path
        d={`M${w * 0.3} ${h}L${w * 0.78} ${y + u * 0.05}L${w * 1.2} ${h}Z`}
        fill={inks.first}
      />
    </>
  ),
  arches: ({ x, y, u, inks }: Sheet) => (
    <>
      {[0.5, 0.35, 0.2].map((r, index) => (
        <Path
          key={r}
          fill={[inks.second, inks.paper, inks.first][index]}
          d={`M${x - u * r} ${y + u * 0.46}V${y}A${u * r} ${u * r} 0 0 1 ${x + u * r} ${y}V${y + u * 0.46}Z`}
        />
      ))}
    </>
  ),
  spotlight: ({ w, h, x, y, u, inks }: Sheet) => (
    <>
      <Path
        d={`M${w} 0L${x - u * 0.44} ${y + u * 0.36}H${x + u * 0.36}Z`}
        fill={inks.second}
      />
      <Path
        d={`M${x - u * 0.44} ${y + u * 0.36}A${u * 0.4} ${u * 0.11} 0 0 0 ${x + u * 0.36} ${y + u * 0.36}A${u * 0.4} ${u * 0.11} 0 0 0 ${x - u * 0.44} ${y + u * 0.36}Z`}
        fill={inks.first}
      />
      <Circle
        cx={x - u * 0.04}
        cy={y + u * 0.02}
        r={u * 0.08}
        fill={inks.text}
      />
      <Path
        d={`M${x - u * 0.15} ${y + u * 0.36}Q${x - u * 0.04} ${y - u * 0.05} ${x + u * 0.07} ${y + u * 0.36}Z`}
        fill={inks.text}
      />
    </>
  ),
  burst: ({ x, y, u, inks }: Sheet) => {
    const points = Array.from({ length: 24 }, (_, index) => {
      const r = u * (index % 2 ? 0.3 : 0.52);
      const angle = (index * Math.PI) / 12;
      return `${x + r * Math.sin(angle)} ${y - r * Math.cos(angle)}`;
    });
    return (
      <>
        <Path d={`M${points.join("L")}Z`} fill={inks.first} />
        <Circle cx={x} cy={y} r={u * 0.18} fill={inks.second} />
      </>
    );
  },
  corridor: ({ w, h, x, y, u, inks }: Sheet) => (
    <>
      <Path d={`M0 0L${x} ${y}L0 ${h}Z`} fill={inks.second} />
      <Path d={`M${w} 0L${x} ${y}L${w} ${h}Z`} fill={inks.second} />
      <Path
        d={`M${x - u * 0.15} ${y + u * 0.28}V${y - u * 0.26}H${x + u * 0.15}V${y + u * 0.28}Z`}
        fill={inks.first}
      />
    </>
  ),
  moon: ({ x, y, u, inks }: Sheet) => (
    <>
      <Circle cx={x} cy={y} r={u * 0.42} fill={inks.first} />
      <Circle
        cx={x + u * 0.17}
        cy={y - u * 0.1}
        r={u * 0.34}
        fill={inks.paper}
      />
      <Circle
        cx={x + u * 0.24}
        cy={y - u * 0.14}
        r={u * 0.05}
        fill={inks.second}
      />
      <Circle
        cx={x + u * 0.08}
        cy={y + u * 0.06}
        r={u * 0.03}
        fill={inks.second}
      />
    </>
  ),
  record: ({ x, y, u, inks }: Sheet) => (
    <>
      <Circle cx={x} cy={y} r={u * 0.48} fill={inks.second} />
      <Circle
        cx={x}
        cy={y}
        r={u * 0.36}
        stroke={inks.paper}
        strokeWidth={u * 0.012}
        fill="none"
      />
      <Circle
        cx={x}
        cy={y}
        r={u * 0.27}
        stroke={inks.paper}
        strokeWidth={u * 0.012}
        fill="none"
      />
      <Circle cx={x} cy={y} r={u * 0.17} fill={inks.first} />
      <Circle cx={x} cy={y} r={u * 0.03} fill={inks.paper} />
    </>
  ),
  horizon: ({ w, x, y, u, inks }: Sheet) => (
    <>
      <Path d={half(x, y + u * 0.08, u * 0.4)} fill={inks.first} />
      {[0.14, 0.25, 0.36].map((offset, index) => (
        <Rect
          key={offset}
          x={0}
          y={y + u * offset}
          width={w}
          height={u * (0.06 - index * 0.015)}
          fill={inks.second}
        />
      ))}
    </>
  ),
} satisfies Record<string, (sheet: Sheet) => ReactNode>;

/** The most telling genre comes first: a drama that is also a mystery gets the keyhole. */
const shapeByGenre: [genre: string, shape: keyof typeof shapes][] = [
  ["Horror", "eye"],
  ["Science Fiction", "orbit"],
  ["Crime", "spotlight"],
  ["Mystery", "keyhole"],
  ["Romance", "rings"],
  ["Thriller", "corridor"],
  ["Adventure", "peaks"],
  ["Animation", "blocks"],
  ["Action", "burst"],
  ["Fantasy", "moon"],
  ["Music", "record"],
  ["History", "arches"],
  ["War", "horizon"],
  ["Western", "horizon"],
  ["Comedy", "smiles"],
  ["Family", "blocks"],
  ["Drama", "stairs"],
];

export const inksOf = (film: Movie) => posterInks[film.id % posterInks.length];

/** The inks when the film has no wide picture, so a drawn poster fills the top of a screen. */
export const drawnInksOf = (film?: Movie) =>
  film && !film.backdrop_path && !film.poster_path ? inksOf(film) : undefined;

/** The upper part of a titled sheet holds the shape, the rest the title. */
const artShare = 0.62;
const lineHeight = 1.04;

/** The largest size at which the title fits, going by the average width of the condensed letters. */
function fitTitle(title: string, width: number, height: number) {
  const words = title.split(/\s+/);
  let size = width * 0.3;
  while (size > 8) {
    const lettersPerLine = width / (size * 0.41);
    let lines = 1;
    let used = 0;
    for (const word of words) {
      if (used && used + 1 + word.length > lettersPerLine) {
        lines += 1;
        used = 0;
      }
      used += (used ? 1 : 0) + word.length;
    }
    const wordsFit = words.every((word) => word.length <= lettersPerLine);
    if (wordsFit && lines * size * lineHeight <= height) break;
    size -= 1;
  }
  return size;
}

type Props = {
  film: Movie;
  width: number;
  height: number;
  /** Prints the title on the sheet, as on a real poster. */
  titled?: boolean;
};

/** A drawn poster for films without a picture. The genre picks the shape, the film the inks. */
const PosterArt = ({ film, width, height, titled = false }: Props) => {
  const inks = inksOf(film);
  const genres = genresOf(film);
  const shape =
    shapeByGenre.find(([genre]) => genres.includes(genre))?.[1] ?? "horizon";

  const padding = width * 0.08;
  const fontSize = titled
    ? fitTitle(
        film.title,
        width - padding * 2,
        height * (1 - artShare) - padding * 2,
      )
    : 0;

  return (
    <View
      style={{ width, height, backgroundColor: inks.paper, overflow: "hidden" }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      aria-hidden
    >
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        {shapes[shape]({
          w: width,
          h: titled ? height * artShare : height,
          x: width / 2,
          y: height * (titled ? 0.32 : 0.47),
          u: Math.min(width * 0.86, height * (titled ? 0.58 : 0.82)),
          inks,
          id: `film-${film.id}-${Math.round(width)}`,
        })}
      </Svg>
      {titled && (
        <View
          style={[styles.titleArea, { padding, backgroundColor: inks.paper }]}
        >
          <Text
            allowFontScaling={false}
            numberOfLines={4}
            style={{
              color: inks.text,
              fontFamily: displayFont,
              fontSize,
              lineHeight: fontSize * lineHeight,
            }}
          >
            {film.title}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  titleArea: {
    position: "absolute",
    top: `${artShare * 100}%`,
    bottom: 0,
    left: 0,
    right: 0,
  },
});

export default memo(PosterArt);
