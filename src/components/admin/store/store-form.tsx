"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { DetailRows } from "@/components/detail-rows";
import { SaveForm } from "@/components/forms/save-form";
import { SwitchField } from "@/components/forms/switch-field";
import { TextField } from "@/components/forms/text-field";
import { Button } from "@/components/shadcn/button";
import { Textarea } from "@/components/shadcn/textarea";
import { updateStore } from "@/lib/admin/store-actions";
import { storeSchema } from "@/components/admin/store/store-form-schema";
import type { StoreDetails } from "@/lib/admin/stores";
import { formatDateTime } from "@/lib/date-format";

export function StoreForm({ store }: { store: StoreDetails }) {
  const t = useTranslations("admin.store");
  const form = useForm({
    resolver: zodResolver(storeSchema),
    values: {
      name: store.name,
      displayName: store.displayName ?? "",
      street: store.street,
      postalCode: store.postalCode,
      city: store.city,
      latitude: store.latitude,
      longitude: store.longitude,
      notes: store.notes ?? "",
      showOnMap: store.showOnMap,
    },
  });
  const { control } = form;
  return (
    <SaveForm
      form={form}
      onSave={(values) => updateStore(store.id, values)}
      className="grid grid-cols-6 gap-3"
    >
      <TextField
        control={control}
        name="name"
        label={t("name")}
        errorText={t("required")}
        className="col-span-6 sm:col-span-3"
      />
      <TextField
        control={control}
        name="displayName"
        label={t("display-name")}
        placeholder={store.name}
        className="col-span-6 sm:col-span-3"
      />
      <TextField
        control={control}
        name="street"
        label={t("street")}
        errorText={t("required")}
        className="col-span-6"
      />
      <TextField
        control={control}
        name="postalCode"
        label={t("postal-code")}
        errorText={t("invalid-postal-code")}
        className="col-span-2"
      />
      <TextField
        control={control}
        name="city"
        label={t("city")}
        errorText={t("required")}
        className="col-span-4"
      />
      <TextField
        control={control}
        name="latitude"
        label={t("latitude")}
        type="number"
        errorText={t("invalid-latitude")}
        className="col-span-3"
      />
      <TextField
        control={control}
        name="longitude"
        label={t("longitude")}
        type="number"
        errorText={t("invalid-longitude")}
        className="col-span-3"
      />
      <label className="col-span-6 grid gap-1.5 font-medium">
        {t("notes")}
        <Textarea
          {...form.register("notes")}
          className="px-3 font-normal md:text-base"
        />
      </label>
      <SwitchField
        control={control}
        name="showOnMap"
        label={t("show-on-map")}
        className="col-span-6"
      />
      <div className="col-span-6 grid gap-3">
        <DetailRows
          rows={[
            [t("id"), store.id],
            [t("users"), store.userCount],
            [t("created"), formatDateTime(store.createdAt)],
            [t("updated"), formatDateTime(store.updatedAt)],
          ]}
        />
        <div>
          <Button type="submit" className="h-11 px-3.5 text-base">
            {t("save")}
          </Button>
        </div>
      </div>
    </SaveForm>
  );
}
