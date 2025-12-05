"use client";

import Image from "next/image";
import { ErrorIcon } from "./ErrorIcon";
import { useState, useEffect } from "react";

export const Base = ({ name, count, images }) => {
  const slots = Array.from({ length: 4 }).map((_, i) => ({
    url: images[i]?.url || "",
    ready: images[i]?.ready || false,
    error: images[i]?.error || false,
  }));

  const [imageStates, setImageStates] = useState(
    slots.map((img) => ({
      status: img.ready
        ? "success"
        : img.error
        ? "error"
        : img.url
        ? "loading"
        : "error",
      retryCount: 0,
      url: img.url,
    }))
  );

  const updateState = (i, data) => {
    setImageStates((prev) => {
      const p = [...prev];
      p[i] = { ...p[i], ...data };
      return p;
    });
  };

  useEffect(() => {
    imageStates.forEach((st, i) => {
      if (st.status !== "loading") return;

      const attemptLoad = async () => {
        try {
          const res = await fetch(st.url, { cache: "no-store" });
          if (res.ok) {
            updateState(i, { status: "success" });
          } else throw new Error();
        } catch {
          if (st.retryCount < 2) {
            setTimeout(() => {
              updateState(i, { retryCount: st.retryCount + 1 });
            }, 5000);
          } else {
            updateState(i, { status: "error" });
          }
        }
      };

      attemptLoad();
    });
  }, [imageStates]);

  const anyError = imageStates.some((s) => s.status === "error");

  const renderSlot = (slot, i) => {
    const st = imageStates[i];

    return (
      <div
        key={i}
        className="w-[38px] h-[38px] rounded-full overflow-hidden relative flex items-center justify-center bg-slate-800"
        title={`Status: ${st.status}, Retries: ${st.retryCount}`}
      >
        {st.status === "success" && (
          <Image
            src={st.url}
            alt="img"
            fill
            className="object-cover rounded-full"
          />
        )}

        {st.status === "loading" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-spin w-6 h-6 border-2 border-gray-300 border-t-transparent rounded-full"></div>
          </div>
        )}

        {st.status === "error" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <ErrorIcon />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="relative bg-black w-full min-h-[110px] p-4 flex items-center gap-6 rounded-md">
      {anyError && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          <ErrorIcon />
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">{slots.map(renderSlot)}</div>

      <div className="flex-1 text-white flex flex-col justify-center">
        <h1 className="text-xl font-bold">{name}</h1>
        <h2 className="text-md text-gray-300">Moradabad, Uttar Pradesh</h2>
      </div>
    </div>
  );
};
