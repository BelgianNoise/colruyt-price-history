import { redirect } from "next/navigation";
import { ADMIN_STORES_PATH } from "@/lib/admin/navigation";

export default function AdminPage() {
  redirect(ADMIN_STORES_PATH);
}
