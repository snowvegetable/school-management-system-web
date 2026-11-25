import { Table } from 'react-bootstrap';
import { useGetTeacherList } from '../../api/auth';

export default function TeacherList() {
  const { data } = useGetTeacherList(1);
  const teacherList = data?.data;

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
        {teacherList?.map((item) => (
          <tr>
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
