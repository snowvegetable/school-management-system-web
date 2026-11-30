import React, { useState } from 'react';
import { Button, Card, Col, Form } from 'react-bootstrap';
import { useLogin, type LoginDTO } from '../../../api/auth';

export default function LoginForm() {
  const [validated, setValidated] = useState(false);
  const loginMutation = useLogin();

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidated(true);

    if (!event.currentTarget.checkValidity()) {
      return;
    }

    const formData = new FormData(event.currentTarget);

    const data: LoginDTO = {
      email: formData.get('email') as string,
      password: formData.get('password') as string,
    };

    loginMutation.mutate(data, {
      onError: () => {
        setValidated(false);
      },
    });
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
              name="email"
              placeholder="example@gmail.com"
              required
            />
            <Form.Control.Feedback type="invalid">
              請輸入電子信箱
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group as={Col} controlId="password">
            <Form.Label>密碼</Form.Label>
            <Form.Control
              type="password"
              name="password"
              placeholder="password"
              required
            />
            <Form.Control.Feedback type="invalid">
              請輸入密碼
            </Form.Control.Feedback>
          </Form.Group>

          <div className="d-flex justify-content-center">
            <Button disabled={loginMutation.isPending} type="submit">
              登入
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}
