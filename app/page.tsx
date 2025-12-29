import { HammerIcon as Hammer } from "lucide-react";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center space-y-2">
        <Hammer className="w-20 h-20 mx-auto mb-4 bg-black text-white p-4 rounded-3xl" />
        <h1 className="text-4xl font-extralight">tools</h1>
        <p className="text-2xl font-extralight text-muted-foreground">
          personal tools
        </p>
        <p className="text-1xl font-extralight text-muted-foreground">
          Ankify, Leetcode Helpers (Complexity Analyzer, Identify Bugs, Hints)
        </p>
      </div>
    </div>
  );
}
