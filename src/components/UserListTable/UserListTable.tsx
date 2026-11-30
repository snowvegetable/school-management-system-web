import { Table } from "react-bootstrap";
import { type UserData } from "../../api/auth";
import { UserDeleteModal } from "./components/UserDeleteModal.tsx";
import { UserEditModal } from "./components/UserEditModal.tsx";

interface UserListTableProp {
  userList: UserData[];
}

export default function UserListTable({ userList }: UserListTableProp) {
  return (
    <>
      <Table>
        <thead>
          <tr>
            <th>姓名</th>
            <th>電子信箱</th>
            <th>電話號碼</th>
            <th>通訊地址</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {userList.map((item) => (
            <tr key={item.email}>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.phone_number}</td>
              <td>{item.mailing_address}</td>
              <td>
                <div className={"d-flex flex-row gap-3"}>
                  <UserEditModal userData={item} />
                  <UserDeleteModal userId={item.id} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}
