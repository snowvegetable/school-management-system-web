import { createBrowserRouter, Navigate } from "react-router";
import Home from "./pages/Home/Home";
import App from "./App";
import routerGuardLoader from "./components/Loader/routerGuardLoader";
import AdminLayout from "./pages/Admin/AdminLayout";
import Admin from "./pages/Admin/Admin";
import StudentList from "./components/RolesList/StudentList";
import TeacherList from "./components/RolesList/TeacherList";
import { TeacherLayout } from "./pages/Teacher/TeacherLayout.tsx";
import { Teacher } from "./pages/Teacher/Teacher.tsx";
import { Student } from "./pages/Student/Student.tsx";
import { StudentLayout } from "./pages/Student/StudentLayout.tsx";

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
                element: <Navigate to={"home"} replace />
              },
              {
                path: "home",
                Component: Teacher
              }
            ]
          },
          {
            path: "student",
            Component: StudentLayout,
            children: [
              {
                index: true,
                element: <Navigate to={"home"} replace />
              },
              {
                path: "home",
                Component: Student
              }
            ]
          }
        ]
      }
    ]
  }
]);
