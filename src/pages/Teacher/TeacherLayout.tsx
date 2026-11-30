import { Outlet } from "react-router";
import LoggedNavbar from "../../components/Navbar/LoggedNavbar/LoggedNavbar.tsx";

export function TeacherLayout() {
  return (
    <div>
      <LoggedNavbar />
      <Outlet />
    </div>
  );
}