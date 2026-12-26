import type { ApprovedAdmin } from "@/types/admin";
import { ApproveAdminForm, RemoveAdminForm } from "./team-forms";

const date = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" });

export function Team({ admins, canManage }: { admins: ApprovedAdmin[]; canManage: boolean }) {
  return (
    <div className="mt-10 max-w-2xl">
      {canManage && <ApproveAdminForm />}
      {admins.length === 0 ? (
        <p className="mt-8 border-t pt-6 text-muted-foreground">Nobody else is an admin.</p>
      ) : (
        <ul className="mt-8 divide-y border-y">
          {admins.map(({ email, since }) => (
            <li key={email} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
              <div className="min-w-0">
                <p className="font-medium break-all">{email}</p>
                <p className="mt-1 text-sm text-muted-foreground">Approved {date.format(since)}</p>
              </div>
              {canManage && <RemoveAdminForm email={email} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
