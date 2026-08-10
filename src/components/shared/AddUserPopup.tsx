import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SingleSelect } from "./pages/SingleSelect";
import { countries, departments, statuses } from "@/data/mockData";
import type { User } from "@/type";

const addUserSchema = z.object({
  name: z.string().min(1, "Full name is required"),
  departmentValue: z.string().min(1, "Department is required"),
  countryValue: z.string().min(1, "Country is required"),
  statusValue: z.string().min(1, "Status is required"),
});

type AddUserFormValues = z.infer<typeof addUserSchema>;

type AddUserPopupProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (user: User) => void;
};

export function AddUserPopup({ open, onOpenChange, onAdd }: AddUserPopupProps) {
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddUserFormValues>({
    resolver: zodResolver(addUserSchema),
    defaultValues: {
      name: "",
      departmentValue: "",
      countryValue: "",
      statusValue: "",
    },
  });

  const onSubmit = (values: AddUserFormValues) => {
    const department = departments.find(
      (d) => d.value === values.departmentValue,
    )!;
    const country = countries.find((c) => c.value === values.countryValue)!;
    const status = statuses.find((s) => s.value === values.statusValue)!;

    onAdd({
      id: crypto.randomUUID(),
      name: values.name,
      department,
      country,
      status,
    });

    reset();
    onOpenChange(false);
  };

  const handleCancel = () => {
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center tracking-widest">
            ADD USER
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-2 gap-4"
        >
          <div className="col-span-2 flex flex-col gap-1">
            <label className="text-sm">Full Name</label>
            <Input placeholder="Enter full name" {...register("name")} />
            {errors.name && (
              <span className="text-xs text-destructive">
                {errors.name.message}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm">Department</label>
            <Controller
              control={control}
              name="departmentValue"
              render={({ field }) => (
                <SingleSelect
                  options={departments}
                  value={
                    departments.find((d) => d.value === field.value) ?? null
                  }
                  onChange={(d) => field.onChange(d.value)}
                  getLabel={(d) => d.name}
                  getValue={(d) => d.value}
                  placeholder="Select department"
                />
              )}
            />
            {errors.departmentValue && (
              <span className="text-xs text-destructive">
                {errors.departmentValue.message}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm">Country</label>
            <Controller
              control={control}
              name="countryValue"
              render={({ field }) => (
                <SingleSelect
                  options={countries}
                  value={countries.find((c) => c.value === field.value) ?? null}
                  onChange={(c) => field.onChange(c.value)}
                  getLabel={(c) => c.name}
                  getValue={(c) => c.value}
                  placeholder="Select country"
                />
              )}
            />
            {errors.countryValue && (
              <span className="text-xs text-destructive">
                {errors.countryValue.message}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm">Status</label>
            <Controller
              control={control}
              name="statusValue"
              render={({ field }) => (
                <SingleSelect
                  options={statuses}
                  value={statuses.find((s) => s.value === field.value) ?? null}
                  onChange={(s) => field.onChange(s.value)}
                  getLabel={(s) => s.name}
                  getValue={(s) => s.value}
                  placeholder="Select status"
                />
              )}
            />
            {errors.statusValue && (
              <span className="text-xs text-destructive">
                {errors.statusValue.message}
              </span>
            )}
          </div>

          <div className="col-span-2 flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button type="submit">Add</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
