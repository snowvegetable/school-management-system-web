import { Button, Card, Container } from "react-bootstrap";
import { useUserData } from "../../api/auth.ts";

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
        <Card>
          <Card.Header>基本資料</Card.Header>

          <Card.Body>
            <div className="row">
              <div className="col-6">
                <h5>姓名</h5>
                <p>{data.user.name}</p>
              </div>
              <div className="col-6">
                <h5>電子信箱</h5>
                <p>{data.user.email}</p>
              </div>
              <div className="col-6">
                <h5>電話號碼</h5>
                <p>{data.user.phone_number}</p>
              </div>
              <div className="col-6">
                <h5>通訊地址</h5>
                <p>{data.user.mailing_address}</p>
              </div>
            </div>
          </Card.Body>

          <Card.Footer>
            <Button variant={"success"}>編輯</Button>
          </Card.Footer>
        </Card>
      </Container>
    </div>
  );
}