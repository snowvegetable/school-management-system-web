import type { UserData } from "../../../api/auth.ts";

interface ProfileInfoProps {
  userData: UserData;
}

export function ProfileInfo({ userData }: ProfileInfoProps) {
  return (
    <div className="row">
      <div className="col-6">
        <h5>姓名</h5>
        <p>{userData.name}</p>
      </div>
      <div className="col-6">
        <h5>電子信箱</h5>
        <p>{userData.email}</p>
      </div>
      <div className="col-6">
        <h5>電話號碼</h5>
        <p>{userData.phone_number}</p>
      </div>
      <div className="col-6">
        <h5>通訊地址</h5>
        <p>{userData.mailing_address}</p>
      </div>
    </div>
  );
}