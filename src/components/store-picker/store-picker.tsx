"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useState,
  useTransition,
  type ComponentProps,
  type ReactNode,
} from "react";
import { useUserData } from "@/components/account/user-data-provider";
import { StorePickerPanel } from "@/components/store-picker/store-picker-panel";
import { Button } from "@/components/shadcn/button";
import { Dialog, DialogContent } from "@/components/shadcn/dialog";
import { cn } from "@/lib/utils";

const OpenStorePickerContext = createContext(() => {});

export function StorePickerProvider({
  storeId,
  children,
}: {
  storeId: string;
  children: ReactNode;
}) {
  const router = useRouter();
  const { savePreferredStoreId } = useUserData();
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const [isChoosing, startChoosing] = useTransition();

  function chooseStore(id: string) {
    startChoosing(async () => {
      const isSaved = await savePreferredStoreId(id);
      setFailed(!isSaved);
      if (!isSaved) return;
      setOpen(false);
      if (id !== storeId) router.refresh();
    });
  }

  function changeOpen(nextOpen: boolean) {
    setOpen(nextOpen);
    setFailed(false);
  }

  return (
    <OpenStorePickerContext value={() => changeOpen(true)}>
      {children}
      <Dialog open={open} onOpenChange={changeOpen}>
        <DialogContent
          showCloseButton={false}
          className="flex h-dvh max-w-none gap-0 overflow-hidden rounded-none p-0 text-lg sm:max-w-none md:h-[calc(100dvh-4rem)] md:max-h-193 md:w-[calc(100%-4rem)] md:max-w-280 md:rounded-lg"
        >
          <StorePickerPanel
            storeId={storeId}
            isChoosing={isChoosing}
            failed={failed}
            onChoose={chooseStore}
          />
        </DialogContent>
      </Dialog>
    </OpenStorePickerContext>
  );
}

export function StorePickerButton({
  className,
  ...props
}: ComponentProps<typeof Button>) {
  return (
    <Button
      {...props}
      variant="link"
      onClick={useContext(OpenStorePickerContext)}
      className={cn("h-auto min-h-11 shrink px-0 font-bold", className)}
    />
  );
}
