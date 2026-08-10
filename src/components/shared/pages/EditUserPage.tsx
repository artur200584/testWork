import { useState } from "react";
import { SingleSelect } from "./SingleSelect";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useUsersStorage } from "@/hooks/useUsersStorage";
import { countries, departments, statuses } from "@/data/mockData";
import type { Country, Department, Status, User } from "@/type";

type EditableUser = {
  name: string;
  departmentValue: string;
  countryValue: string;
  statusValue: string;
};

function toEditable(user: User): EditableUser {
  return {
    name: user.name,
    departmentValue: user.department.value,
    countryValue: user.country.value,
    statusValue: user.status.value,
  };
}

export default function EditUserPage() {
  const [users, setUsers] = useUsersStorage();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [original, setOriginal] = useState<EditableUser | null>(null);
  const [draft, setDraft] = useState<EditableUser | null>(null);

  const handleSelectUser = (user: User) => {
    setSelectedUser(user);
    const editable = toEditable(user);
    setOriginal(editable);
    setDraft(editable);
  };

  const isDirty =
    !!draft &&
    !!original &&
    (draft.name !== original.name ||
      draft.departmentValue !== original.departmentValue ||
      draft.countryValue !== original.countryValue ||
      draft.statusValue !== original.statusValue);

  const handleUndo = () => {
    if (original) setDraft(original);
  };

  const handleSave = () => {
    if (!selectedUser || !draft) return;

    const department = departments.find(
      (d) => d.value === draft.departmentValue,
    )!;
    const country = countries.find((c) => c.value === draft.countryValue)!;
    const status = statuses.find((s) => s.value === draft.statusValue)!;

    const updatedUser: User = {
      ...selectedUser,
      name: draft.name,
      department,
      country,
      status,
    };

    setUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)),
    );
    setSelectedUser(updatedUser);
    setOriginal(draft);
  };

  return (
    <section className="flex flex-col items-center gap-10 py-10">
      <h1 className="text-center tracking-widest text-black">EDIT USER</h1>

      <div className="grid w-full max-w-3xl grid-cols-2 gap-x-8">
        <div className="flex flex-col gap-1">
          <label className="text-sm text-muted-foreground">User</label>
          <SingleSelect<User>
            options={users}
            value={selectedUser}
            onChange={handleSelectUser}
            getLabel={(u) => u.name}
            getValue={(u) => u.id}
            placeholder="Select user"
          />
        </div>
      </div>

      {draft && (
        <div className="flex w-full max-w-3xl flex-col gap-6">
          <h2 className="text-left text-lg font-medium">User Information</h2>

          <div className="grid grid-cols-2 gap-x-8 gap-y-6">
            <div className="flex flex-col gap-1">
              <label className="text-sm text-muted-foreground">Full Name</label>
              <Input
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-muted-foreground">Department</label>
              <SingleSelect<Department>
                options={departments}
                value={
                  departments.find((d) => d.value === draft.departmentValue) ??
                  null
                }
                onChange={(d) =>
                  setDraft({ ...draft, departmentValue: d.value })
                }
                getLabel={(d) => d.name}
                getValue={(d) => d.value}
                placeholder="Select department"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-muted-foreground">Country</label>
              <SingleSelect<Country>
                options={countries}
                value={
                  countries.find((c) => c.value === draft.countryValue) ?? null
                }
                onChange={(c) => setDraft({ ...draft, countryValue: c.value })}
                getLabel={(c) => c.name}
                getValue={(c) => c.value}
                placeholder="Select country"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-muted-foreground">Status</label>
              <SingleSelect<Status>
                options={statuses}
                value={
                  statuses.find((s) => s.value === draft.statusValue) ?? null
                }
                onChange={(s) => setDraft({ ...draft, statusValue: s.value })}
                getLabel={(s) => s.name}
                getValue={(s) => s.value}
                placeholder="Select status"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            {isDirty && (
              <Button variant="outline" onClick={handleUndo}>
                Undo
              </Button>
            )}
            <Button disabled={!isDirty} onClick={handleSave}>
              Save
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}