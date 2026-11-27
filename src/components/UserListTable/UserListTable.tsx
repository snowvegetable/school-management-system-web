import { Table } from 'react-bootstrap';
import type { UserData } from '../../api/auth';

interface UserListTableProp {
  userList: UserData[];
}

export default function UserListTable({ userList }: UserListTableProp) {
  return (
    <Table>
      <thead>
        <tr>
          <th>姓名</th>
          <th>帳號</th>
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
            <td></td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
