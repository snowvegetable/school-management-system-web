import { Button, Table } from "react-bootstrap";
import { type UserData } from "../../api/auth";
import { useState } from "react";
import { UserEditModal } from "./components/UserEditModal.tsx";
import { UserDeleteModal } from "./components/UserDeleteModal.tsx";

interface UserListTableProp {
  userList: UserData[];
}

export default function UserListTable({ userList }: UserListTableProp) {
  const [showUserEditModal, setShowUserEditModal] = useState(false);

  const onCloseUserEditModal = () => setShowUserEditModal(false);
  const onShowUserEditModal = () => setShowUserEditModal(true);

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
                  <Button
                    variant={"success"}
                    onClick={onShowUserEditModal}
                    className={"text-nowrap"}
                  >
                    編輯
                  </Button>
                  <UserDeleteModal userId={item.id} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <UserEditModal
        show={showUserEditModal}
        handleClose={onCloseUserEditModal}
      />

    </>
  );
}
