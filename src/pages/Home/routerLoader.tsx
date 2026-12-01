import { isLogin, userData } from "../../api/auth.ts";
import { Roles } from "../../constants/roles.ts";
import { redirect } from "react-router";

export async function routerLoader() {
  try {
    const data = await isLogin();

    if (!data.isLogin) return;

    const user = await userData();

    switch (user.user.roles[0].name) {
      case Roles.ADMIN:
        return redirect("/admin");
        break;
      case Roles.TEACHER:
        return redirect("/teacher");
        break;
      case Roles.STUDENT:
        return redirect("/student");
        break;
    }
  } catch (e) {
    return;
  }
}