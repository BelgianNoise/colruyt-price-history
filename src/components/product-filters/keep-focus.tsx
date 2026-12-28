"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import {
  useEffect,
  useRef,
  type ComponentProps,
  type FocusEvent,
} from "react";

// Another page replaces the current one whenever a filter changes, and the
// focus is lost with it. This gives it back to the element with the same
// data-keep-focus on the new page.
export function KeepFocus(props: ComponentProps<"div">) {
  const page = useSelectedLayoutSegment();
  const container = useRef<HTMLDivElement>(null);
  const focused = useRef<string>(undefined);

  useEffect(() => {
    if (!focused.current) return;
    const elements = container.current?.querySelectorAll<HTMLElement>(
      `[data-keep-focus="${focused.current}"]`,
    );
    // the previous page is still there, but hidden
    const visible = [...(elements ?? [])].find((e) => e.checkVisibility());
    visible?.focus({ preventScroll: true });
  }, [page]);

  function remember(event: FocusEvent<HTMLElement>) {
    focused.current = event.target.dataset.keepFocus;
  }

  function forget(event: FocusEvent<HTMLElement>) {
    if (event.relatedTarget) focused.current = undefined;
  }

  return <div {...props} ref={container} onFocus={remember} onBlur={forget} />;
}
