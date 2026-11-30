import { createBrowserRouter, Navigate } from "react-router";
import Home from "./pages/Home/Home";
import App from "./App";
import routerGuardLoader from "./components/Loader/routerGuardLoader";
import AdminLayout from "./pages/Admin/AdminLayout";
import Admin from "./pages/Admin/Admin";
import StudentList from "./components/RolesList/StudentList";
import TeacherList from "./components/RolesList/TeacherList";
import { Teacher } from "./pages/Teacher/Teacher.tsx";
import { TeacherLayout } from "./pages/Teacher/TeacherLayout.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Home },
      {
        loader: routerGuardLoader,
        children: [
          {
            path: "admin",
            Component: AdminLayout,
            children: [
              {
                index: true,
                element: <Navigate to={"home/student"} replace />
              },
              {
                path: "home",
                Component: Admin,
                children: [
                  {
                    path: "student",
                    Component: StudentList
                  },
                  {
                    path: "teacher",
                    Component: TeacherList
                  }
                ]
              }
            ]
          },
          {
            path: "teacher",
            Component: TeacherLayout,
            children: [
              {
                index: true,
                element: <Navigate to={"/teacher/home"} replace />
              },
              {
                path: "home",
                Component: Teacher
              }
            ]
          }
        ]
      }
    ]
  }
]);
