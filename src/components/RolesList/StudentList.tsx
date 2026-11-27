import { useGetStudentList } from '../../api/auth';
import { useSearchParams } from 'react-router';
import UserListTable from '../UserListTable/UserListTable';
import CustomPagination from '../CustomPagination/CustomPagination';

export default function StudentList() {
  const [searchParams] = useSearchParams();
  const currentPage = Math.max(1, Number(searchParams.get('page')));
  const { data, isPending, isError } = useGetStudentList(currentPage);

  if (isPending) {
    return <div>載入中...</div>;
  }

  if (isError) {
    return <div>取得資料失敗</div>;
  }

  const studentList = data.data;

  return (
    <div>
      <UserListTable userList={studentList} />
      <CustomPagination paginationLingth={6} lastPage={data.meta.last_page} />
    </div>
  );
}
