"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Shows nothing until the visitor gets close to it and the data is loaded.
export function LoadDataWhenOnScreen<Data>({
  url,
  children,
}: {
  url: string;
  children: (data: Data) => ReactNode;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    async function load() {
      const response = await fetch(url);
      if (response.ok) setData(await response.json());
    }
    const observer = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (!isIntersecting) return;
        observer.disconnect();
        load().catch(() => {});
      },
      { rootMargin: "600px" },
    );
    observer.observe(container.current!);
    return () => observer.disconnect();
  }, [url]);

  return <div ref={container}>{data !== null && children(data)}</div>;
}
