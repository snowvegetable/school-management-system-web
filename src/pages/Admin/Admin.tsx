import { Button, Container } from 'react-bootstrap';

import { Outlet, useNavigate } from 'react-router';

export default function Admin() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="roles-btn-group">
        <div className="btn-group">
          <Button onClick={() => navigate('student')}>學生</Button>
          <Button variant="success" onClick={() => navigate('teacher')}>
            老師
          </Button>
        </div>
      </div>
      <Container>
        <Outlet />
      </Container>
    </div>
  );
}
