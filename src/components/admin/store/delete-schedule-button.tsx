import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { Button } from "@/components/shadcn/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/shadcn/dialog";
import { deleteSchedule } from "@/lib/admin/schedule-actions";

export function DeleteScheduleButton({ scheduleId }: { scheduleId: string }) {
  const t = useTranslations("admin.store");
  const [isPending, startTransition] = useTransition();
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="destructive" className="h-11 px-3.5 text-base" />
        }
      >
        {t("delete")}
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{t("delete-title")}</DialogTitle>
          <DialogDescription>{t("delete-text")}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            {t("cancel")}
          </DialogClose>
          <Button
            variant="destructive"
            disabled={isPending}
            onClick={() => startTransition(() => deleteSchedule(scheduleId))}
          >
            {t("delete")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
