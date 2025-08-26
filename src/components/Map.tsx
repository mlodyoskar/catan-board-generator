import { HexCard } from "./HexCard";
import Image from "next/image";
import BoardImage from "@/assets/board.webp";
import { MapTile } from "@/types/map-tile";

const getHexPosition = (row: number, col: number) => {
  const hexSpacingX = 15;
  const hexSpacingY = 13;

  const centerX = 20;
  const centerY = 50;

  const rowOffsets = {
    1: -hexSpacingX + 30,
    2: -hexSpacingX + 22,
    3: 0,
    4: -hexSpacingX + 22,
    5: -hexSpacingX + 30,
  };

  const x =
    centerX +
    rowOffsets[row as keyof typeof rowOffsets] +
    (col - 1) * hexSpacingX;

  const y = centerY + (row - 3) * hexSpacingY;

  return { x, y };
};

type MapProps = {
  tiles: MapTile[];
};

export const Map = (props: MapProps) => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="relative w-full aspect-square max-w-[600px] mx-auto">
        <Image
          src={BoardImage}
          alt="Catan Board"
          fill
          className="object-contain"
          priority
        />

        <div className="absolute inset-0">
          {props.tiles.map((tile) => {
            const position = getHexPosition(tile.row, tile.col);
            return (
              <div
                key={tile.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${position.x}%`,
                  top: `${position.y}%`,
                  height: "18%",
                  width: "18%",
                }}
              >
                <HexCard terrain={tile.terrain} number={tile.number} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
