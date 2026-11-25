import { useState } from 'react';
import { Button, Container } from 'react-bootstrap';
import StudentList from '../../components/RolesList/StudentList';
import TeacherList from '../../components/RolesList/TeacherList';
import { Roles } from '../../constants/roles';

export default function Admin() {
  const [listType, setListType] = useState<'student' | 'teacher'>('student');
  return (
    <div>
      <div className="roles-btn-group">
        <div className="btn-group">
          <Button onClick={() => setListType('student')}>學生</Button>
          <Button variant="success" onClick={() => setListType('teacher')}>
            老師
          </Button>
        </div>
      </div>
      <Container>
        {listType === Roles.STUDENT ? <StudentList /> : <TeacherList />}
      </Container>
    </div>
  );
}
