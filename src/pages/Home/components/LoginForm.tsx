import { useState } from 'react';
import { Button, Card, Col, Form } from 'react-bootstrap';

export default function LoginForm() {
  const [validated, setValidated] = useState(false);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }

    setValidated(true);
  };

  return (
    <Card>
      <Card.Body>
        <Card.Title>登入</Card.Title>
        <Form
          noValidate
          validated={validated}
          onSubmit={handleSubmit}
          className="d-flex flex-column gap-3"
        >
          <Form.Group as={Col} controlId="email">
            <Form.Label>帳號</Form.Label>
            <Form.Control
              type="email"
              placeholder="example@gmail.com"
              required
            />
            <Form.Control.Feedback type="invalid">
              請輸入電子信箱
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group as={Col} controlId="password">
            <Form.Label>密碼</Form.Label>
            <Form.Control type="password" placeholder="password" required />
            <Form.Control.Feedback type="invalid">
              請輸入密碼
            </Form.Control.Feedback>
          </Form.Group>

          <div className="d-flex justify-content-center">
            <Button type="submit">登入</Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}
