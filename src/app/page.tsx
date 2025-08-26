import Header from "@/components/Header";
import { Map } from "@/components/Map";
import { Button } from "@/components/ui/button";
import { MapTile } from "@/types/map-tile";

const mockTiles: MapTile[] = [
  // Row 1 (3 tiles)
  { id: 1, terrain: "wheat", number: 8, row: 1, col: 1 },
  { id: 2, terrain: "sheep", number: 3, row: 1, col: 2 },
  { id: 3, terrain: "wood", number: 4, row: 1, col: 3 },

  // Row 2 (4 tiles)
  { id: 4, terrain: "brick", number: 5, row: 2, col: 1 },
  { id: 5, terrain: "ore", number: 6, row: 2, col: 2 },
  { id: 6, terrain: "sheep", number: 9, row: 2, col: 3 },
  { id: 7, terrain: "wood", number: 10, row: 2, col: 4 },

  // Row 3 (5 tiles)
  { id: 8, terrain: "wheat", number: 11, row: 3, col: 1 },
  { id: 9, terrain: "brick", number: 12, row: 3, col: 2 },
  { id: 10, terrain: "desert", number: null, row: 3, col: 3 },
  { id: 11, terrain: "ore", number: 2, row: 3, col: 4 },
  { id: 12, terrain: "sheep", number: 3, row: 3, col: 5 },

  // Row 4 (4 tiles)
  { id: 13, terrain: "wood", number: 4, row: 4, col: 1 },
  { id: 14, terrain: "wheat", number: 5, row: 4, col: 2 },
  { id: 15, terrain: "brick", number: 6, row: 4, col: 3 },
  { id: 16, terrain: "ore", number: 8, row: 4, col: 4 },

  // Row 5 (3 tiles)
  { id: 17, terrain: "wheat", number: 9, row: 5, col: 1 },
  { id: 18, terrain: "wood", number: 10, row: 5, col: 2 },
  { id: 19, terrain: "sheep", number: 11, row: 5, col: 3 },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-green-50 flex flex-col  justify-center">
      <Header />
      <main className="flex flex-col items-center justify-center gap-4">
        <Map tiles={mockTiles} />
        <Button size="lg" className="text-xl p-6">
          Regenerate
        </Button>
      </main>
    </div>
  );
}
