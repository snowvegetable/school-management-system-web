import { Container } from "react-bootstrap";
import StudentList from "../../components/RolesList/StudentList.tsx";

export function Teacher() {
  return (
    <div>
      <Container>
        <div className={"mt-3"}>
          <StudentList />
        </div>
      </Container>
    </div>
  );
}