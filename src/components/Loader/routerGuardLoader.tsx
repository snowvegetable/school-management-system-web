import { redirect } from "react-router";
import { isLogin } from "../../api/auth";
import { toast } from "react-toastify";

export default async function routerGuardLoader() {
  try {
    const data = await isLogin();

    if (data.isLogin) {
      return;
    } else {
      return redirect("/");
    }
  } catch (error) {
    toast.error("未登入");
    return redirect("/");
  }
}
