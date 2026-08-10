import { NavLink, Outlet } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function Layout() {
  return (
    <div>
      <nav className="flex gap-2 border-b p-4 justify-center">
        <NavLink to="/edit-user">
          {({ isActive }) => (
            <Button variant={isActive ? "tabActive" : "tab"}>Edit Users</Button>
          )}
        </NavLink>
        <NavLink to="/users">
          {({ isActive }) => (
            <Button variant={isActive ? "tabActive" : "tab"}>Users</Button>
          )}
        </NavLink>
      </nav>
      <Outlet />
    </div>
  );
}
