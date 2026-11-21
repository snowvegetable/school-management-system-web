import { Alert, Col, Container, Row } from 'react-bootstrap';
import LoginForm from './components/LoginForm';
import CustomNavbar from '../../components/Navbar/CustomNavbar/CustomNavbar';

export default function Home() {
  return (
    <div style={{ height: '90vh' }}>
      <CustomNavbar/>
      <Container className="h-100">
        <Row className="h-100">
          <Col xs={7} className="d-flex flex-column justify-content-center">
            <Alert variant="primary">
              <h1>學校管理系統</h1>
              <div>
                <h2>測試帳號：</h2>
                <div>
                  <p>管理員：admin@gmail.com</p>
                  <p>密碼：password</p>
                </div>
                <div>
                  <p>導師：teacher@gmail.com</p>
                  <p>密碼：password</p>
                </div>

                <div>
                  <p>學生：student@gmail.com</p>
                  <p>密碼：password</p>
                </div>
              </div>
            </Alert>
          </Col>

          <Col xs={5} className="d-flex flex-column justify-content-center">
            <LoginForm />
          </Col>
        </Row>
      </Container>
    </div>
  );
}
