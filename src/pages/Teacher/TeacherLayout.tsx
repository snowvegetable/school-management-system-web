import LoggedNavbar from "../../components/Navbar/LoggedNavbar/LoggedNavbar.tsx";
import { Outlet } from "react-router";

export function TeacherLayout() {
  return (
    <div>
      <LoggedNavbar />
      <Outlet />
    </div>
  );
}