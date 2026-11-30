import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import React, { useState } from "react";
import { type EditUserDTO, useEditUser, type UserData } from "../../../api/auth.ts";

interface UserEditModal {
  userData: UserData;
}

export function UserEditModal({ userData }: UserEditModal) {
  const [show, setShow] = useState(false);
  const [validated, setValidated] = useState(false);

  const onShow = () => setShow(true);
  const onClose = () => {
    setValidated(false);
    setShow(false);
  };

  const editUserMutation = useEditUser();

  const onSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidated(true);

    if (!event.currentTarget.checkValidity()) {
      return;
    }

    const formData = new FormData(event.currentTarget);

    const data: EditUserDTO = {
      id: userData.id,
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      address: formData.get("address") as string
    };

    editUserMutation.mutate(data);

    setShow(false);
  };

  return (
    <>
      <Button variant={"success"} onClick={onShow}>
        編輯
      </Button>

      <Modal show={show} onHide={onClose} backdrop={"static"}>
        <Modal.Header>
          <Modal.Title>編輯資料</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form
            id={"edit-user-form"}
            noValidate
            validated={validated}
            onSubmit={onSubmit}
          >
            <Row className={"mb-3"}>
              <Form.Group as={Col} md="4" controlId={"name"}>
                <Form.Label>姓名</Form.Label>
                <Form.Control
                  type="text"
                  name={"name"}
                  defaultValue={userData.name}
                  required
                />
                <Form.Control.Feedback type="invalid">
                  請輸入姓名
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group as={Col} controlId={"email"}>
                <Form.Label>電子信箱</Form.Label>
                <Form.Control type="email" name={"email"} defaultValue={userData.email} required />
                <Form.Control.Feedback type="invalid">
                  請輸入電子信箱
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group as={Col} controlId={"phone"}>
                <Form.Label>電話號碼</Form.Label>
                <Form.Control type="text" name={"phone"} defaultValue={userData.phone_number} required />
                <Form.Control.Feedback type="invalid">
                  請輸入電話號碼
                </Form.Control.Feedback>
              </Form.Group>
            </Row>

            <Row>
              <Form.Group as={Col} controlId={"address"}>
                <Form.Label>通訊地址</Form.Label>
                <Form.Control type="text" name={"address"} defaultValue={userData.mailing_address} />
              </Form.Group>
            </Row>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>
            取消
          </Button>
          <Button variant="primary" type={"submit"} form={"edit-user-form"}>
            保存
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}