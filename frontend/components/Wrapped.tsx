"use client";

import WrappedInsights from "./WrappedInsights";
import { saveWrapped } from "../lib/wrappedStore";
import { toPng } from "html-to-image";
import { useRef } from "react";

export default function Wrapped({
  recommendations,
}: {
  recommendations: any[];
}) {
  const wrappedRef = useRef<HTMLDivElement>(null);

  const industryCount = { hollywood: 0, bollywood: 0 };

  recommendations.forEach((m) => {
    if (m.industry?.toLowerCase().includes("hollywood"))
      industryCount.hollywood++;
    if (m.industry?.toLowerCase().includes("bollywood"))
      industryCount.bollywood++;
  });

  function saveSnapshot() {
    const id = crypto.randomUUID();

    saveWrapped({
      id,
      recommendations,
    });

    alert(
      `Wrapped saved!\n\nShare link:\nhttp://localhost:3001/wrapped/${id}`
    );
  }

  async function downloadImage() {
    if (!wrappedRef.current) return;

    try {
      const dataUrl = await toPng(wrappedRef.current, {
        cacheBust: true,
        backgroundColor: "#000000",

        // 🔑 CRITICAL FIXES
        skipFonts: true,
        pixelRatio: 2,

        style: {
          fontFamily:
            "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
          color: "#ffffff",
        },
      });

      const link = document.createElement("a");
      link.download = "picturesque-wrapped.png";
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Image export failed:", err);
      alert("Failed to download image. Please try again.");
    }
  }

  return (
    <>
      {/* CAPTURED AREA */}
      <div
        ref={wrappedRef}
        className="bg-gradient-to-br from-purple-800 to-black rounded-2xl p-8 text-white"
      >
        <h2 className="text-3xl font-bold mb-8">
          🎬 Picturesque Wrapped
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-black/40 p-6 rounded-xl">
            <p>Total Movies</p>
            <p className="text-4xl">
              {recommendations.length}
            </p>
          </div>

          <div className="bg-black/40 p-6 rounded-xl">
            <p>Hollywood: {industryCount.hollywood}</p>
            <p>Bollywood: {industryCount.bollywood}</p>
          </div>
        </div>

        <WrappedInsights recommendations={recommendations} />
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex gap-4 mt-8">
        <button
          onClick={saveSnapshot}
          className="bg-purple-600 px-6 py-3 rounded-lg"
        >
          Save Wrapped Snapshot
        </button>

        <button
          onClick={downloadImage}
          className="bg-green-600 px-6 py-3 rounded-lg"
        >
          Download as Image
        </button>
      </div>
    </>
  );
}
