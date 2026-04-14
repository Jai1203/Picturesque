"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Wrapped from "@/components/Wrapped";

export default function PublicWrappedPage() {
  const params = useParams();
  const wrappedId = params.id as string;

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!wrappedId) return;

    fetch(`http://127.0.0.1:8000/wrapped/${wrappedId}`)
      .then((res) => res.json())
      .then((json) => {
        setData(json.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [wrappedId]);

  if (loading) {
    return <div className="p-10 text-white">Loading Wrapped...</div>;
  }

  if (!data) {
    return <div className="p-10 text-white">Wrapped not found</div>;
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-8">🎬 Shared Picturesque Wrapped</h1>

      {/* 🔥 SAME COMPONENT, SAME UI */}
      <Wrapped recommendations={data.recommendations} />
    </main>
  );
}
