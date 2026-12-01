import { Card, Container } from "react-bootstrap";
import { useUserData } from "../../api/auth.ts";
import { StudentInfo } from "./components/StudentInfo.tsx";
import { StudentInfoEditModal } from "./components/StudentInfoEditModal.tsx";

export function Student() {
  const { data, isPending, isError } = useUserData();

  if (isPending) {
    return <div>載入中...</div>;
  }

  if (isError) {
    return <div>取得資料失敗</div>;
  }

  return (
    <div>
      <Container className={"mt-3 d-flex justify-content-center"}>
        <Card className={'w-50'}>
          <Card.Header>基本資料</Card.Header>

          <Card.Body>
            <StudentInfo userData={data.user} />
          </Card.Body>

          <Card.Footer>
            <StudentInfoEditModal userData={data.user} />
          </Card.Footer>
        </Card>
      </Container>
    </div>
  );
}