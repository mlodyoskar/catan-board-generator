import { MapNumber } from "./map-number";
import { Terrain } from "./map-terrain";

export type MapTile = {
  id: number;
  terrain: Terrain;
  number: MapNumber | null;
  row: number;
  col: number;
};
