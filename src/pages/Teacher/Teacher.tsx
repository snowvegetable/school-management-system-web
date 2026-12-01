import { Container } from "react-bootstrap";
import StudentList from "../../components/RolesList/StudentList.tsx";

export function Teacher() {
  return (
    <div>
      <Container className={"mt-3"}>
        <StudentList />
      </Container>
    </div>
  );
}