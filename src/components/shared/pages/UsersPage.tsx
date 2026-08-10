import { useEffect, useState } from "react";
import { Select } from "./Select";
import { countries, departments, statuses } from "@/data/mockData";
import type { Country, Department, Status, User } from "@/type";
import { Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UsersTable } from "./UsersTable";
import { AddUserPopup } from "../AddUserPopup";
import { useUsersStorage } from "@/hooks/useUsersStorage";

export default function UserPage() {
  const [selectedDepartments, setSelectedDepartments] = useState<Department[]>(
    [],
  );
  const [selectedCountry, setSelectedCountry] = useState<Country[]>([]);
  const [selectStatuses, setSelectStatuses] = useState<Status[]>([]);
  const [users, setUsers] = useUsersStorage();
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);

  const otherFiltersEnabled = selectedDepartments.length >= 3;
  useEffect(() => {
    if (selectedDepartments.length < 2) {
      setSelectedCountry([]);
      setSelectStatuses([]);
    }
  }, [selectedDepartments]);

  const handleDelete = (id: string) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  const handleAddUser = (user: User) => {
    setUsers((prev) => [...prev, user]);
  };

  const handleResetFilters = () => {
    setSelectedDepartments([]);
    setSelectedCountry([]);
    setSelectStatuses([]);
  };

  const filteredUsers = users.filter((user) => {
    const matchesDepartment =
      selectedDepartments.length === 0 ||
      selectedDepartments.some((d) => d.value === user.department.value);

    const matchesCountry =
      selectedCountry.length === 0 ||
      selectedCountry.some((c) => c.value === user.country.value);

    const matchesStatus =
      selectStatuses.length === 0 ||
      selectStatuses.some((s) => s.value === user.status.value);

    return matchesDepartment && matchesCountry && matchesStatus;
  });

  return (
    <section className="flex flex-col items-center justify-center">
      <h1 className="text-black">Users</h1>

      <div className="flex w-full item-left">
        <p className="text-xs">
          Please add at least 3 departments to be able to proceed to next steps.
        </p>
      </div>

      <div className="flex flex-col w-full items-center justify-center">
        <div className="flex w-full items-center justify-between gap-4">
          <div className="flex flex-1 items-center gap-2">
            <Select
              options={departments}
              selected={selectedDepartments}
              onChange={setSelectedDepartments}
              getLabel={(d) => d.name}
              getValue={(d) => d.value}
              placeholder="Select departments"
            />

            <Select
              options={countries}
              selected={selectedCountry}
              onChange={setSelectedCountry}
              getLabel={(d) => d.name}
              getValue={(d) => d.value}
              placeholder="Select coutry"
              disabled={!otherFiltersEnabled}
            />

            <Select
              options={statuses}
              selected={selectStatuses}
              onChange={setSelectStatuses}
              getLabel={(d) => d.name}
              getValue={(d) => d.value}
              placeholder="Select status"
              disabled={!otherFiltersEnabled}
            />

            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={handleResetFilters}
            >
              <Trash className="text-black" />
            </Button>
          </div>

          <Button onClick={() => setIsAddUserOpen(true)}>Add User</Button>
        </div>

        <div className="w-full">
          <UsersTable users={filteredUsers} onDelete={handleDelete} />
        </div>
      </div>

      <AddUserPopup
        open={isAddUserOpen}
        onOpenChange={setIsAddUserOpen}
        onAdd={handleAddUser}
      />
    </section>
  );
}
