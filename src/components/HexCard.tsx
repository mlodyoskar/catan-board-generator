import { Terrain } from "@/types/map-terrain";
import Image from "next/image";

import Sheep from "@/assets/tiles/sheep.webp";
import Wheat from "@/assets/tiles/wheat.webp";
import Wood from "@/assets/tiles/wood.webp";
import Brick from "@/assets/tiles/brick.webp";
import Ore from "@/assets/tiles/ore.webp";
import Desert from "@/assets/tiles/desert.webp";
import { MapNumber } from "@/types/map-number";

const getTileImage = (terrain: Terrain) => {
  switch (terrain) {
    case "sheep":
      return Sheep;
    case "wheat":
      return Wheat;
    case "wood":
      return Wood;
    case "brick":
      return Brick;
    case "ore":
      return Ore;
    case "desert":
      return Desert;
  }
};

type HexCardProps = {
  terrain: Terrain;
  number: MapNumber | null;
};

const highligtedNumbers = [6, 8];

export const HexCard = (props: HexCardProps) => {
  return (
    <div className="relative w-full h-full flex-shrink-0">
      <div className="w-full h-full relative">
        <div
          className="w-full h-full relative overflow-hidden"
          style={{
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 50%)",
          }}
        >
          <Image
            src={getTileImage(props.terrain)}
            alt={props.terrain}
            fill
            className="object-contain"
            sizes="(max-width: 600px) 54px, 54px"
          />
        </div>

        {props.number && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="bg-white relative rounded-full flex text-lg items-center justify-center font-bold w-[30%] h-[30%] shadow-lg"
              style={{
                color: highligtedNumbers.includes(props.number)
                  ? "red"
                  : "black",
              }}
            >
              {props.number}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
