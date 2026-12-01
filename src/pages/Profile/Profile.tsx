import { useUserData } from "../../api/auth.ts";
import { ProfileInfo } from "./components/ProfileInfo.tsx";
import { ProfileInfoEditModal } from "./components/ProfileInfoEditModal.tsx";

export function Profile() {
  const { data, isPending, isError } = useUserData();

  if (isPending) {
    return <div>載入中...</div>;
  }

  if (isError) {
    return <div>取得資料失敗</div>;
  }

  return (
    <div className={"container mt-3 d-flex justify-content-center"}>
      <div className={"card w-50"}>
        <h5 className={"card-header"}>基本資料</h5>

        <div className={"card-body"}>
          <ProfileInfo userData={data.user} />
        </div>

        <div className={"card-footer"}>
          <ProfileInfoEditModal userData={data.user} />
        </div>
      </div>
    </div>
  );
}