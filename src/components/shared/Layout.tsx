import { Link, Outlet } from "react-router-dom";

export function Layout() {
  return (
    <div>
      <nav>
        <Link to="/users">Users</Link>
        {" | "}
        <Link to="/edit-user">Edit User</Link>
      </nav>
      <Outlet />
    </div>
  );
}
