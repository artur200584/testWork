import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trash } from "lucide-react";
import type { User } from "@/type";

type UsersTableProps = {
  users: User[];
  onDelete: (id: string) => void;
};

export function UsersTable({ users, onDelete }: UsersTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Full Name</TableHead>
          <TableHead>Department</TableHead>
          <TableHead>Country</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="w-10" />
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell className="font-medium">{user.name}</TableCell>
            <TableCell className="text-muted-foreground">
              {user.department.name}
            </TableCell>
            <TableCell className="text-muted-foreground">
              {user.country.name}
            </TableCell>
            <TableCell>{user.status.name}</TableCell>
            <TableCell className="text-right">
              <Trash onClick={() => onDelete(user.id)} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
