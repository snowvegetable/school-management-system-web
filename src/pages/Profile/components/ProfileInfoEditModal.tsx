import { Button, Form, Modal } from "react-bootstrap";
import {
  type EditUserDTO,
  useEditUser,
  type UserData,
} from "../../../api/auth.ts";
import React, { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

interface ProfileInfoEditModalProp {
  userData: UserData;
}

export function ProfileInfoEditModal({ userData }: ProfileInfoEditModalProp) {
  const [show, setShow] = useState(false);
  const [validated, setValidated] = useState(false);
  const editUserMutation = useEditUser();
  const queryClient = useQueryClient();

  const onShow = () => setShow(true);
  const onClose = () => {
    setValidated(false);
    setShow(false);
  };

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
      address: formData.get("address") as string,
    };

    editUserMutation.mutate(data, {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["auth", "user"],
        });
      },
    });

    onClose();
  };

  return (
    <>
      <Button variant={"success"} onClick={onShow}>
        編輯
      </Button>

      <Modal show={show}>
        <Modal.Header>編輯資料</Modal.Header>

        <Modal.Body>
          <Form
            id={"userInfoForm"}
            className={"d-flex flex-column gap-3"}
            onSubmit={onSubmit}
            validated={validated}
            noValidate
          >
            <div className={"row"}>
              <Form.Group controlId={"name"} className={"col-6"}>
                <Form.Label>姓名</Form.Label>
                <Form.Control
                  type={"text"}
                  name={"name"}
                  defaultValue={userData.name}
                  required
                />
                <Form.Control.Feedback type="invalid">
                  請輸入姓名
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId={"email"} className={"col-6"}>
                <Form.Label>電子信箱</Form.Label>
                <Form.Control
                  type={"email"}
                  name={"email"}
                  defaultValue={userData.email}
                  required
                />
                <Form.Control.Feedback type="invalid">
                  請輸入電子信箱
                </Form.Control.Feedback>
              </Form.Group>
            </div>

            <div className={"row"}>
              <Form.Group controlId={"phone"} className={"col-6"}>
                <Form.Label>電話號碼</Form.Label>
                <Form.Control
                  type={"text"}
                  name={"phone"}
                  defaultValue={userData.phone_number}
                  required
                />
                <Form.Control.Feedback type="invalid">
                  請輸入電話號碼
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group controlId={"address"} className={"col-6"}>
                <Form.Label>通訊地址</Form.Label>
                <Form.Control
                  type={"text"}
                  name={"address"}
                  defaultValue={userData.mailing_address}
                />
              </Form.Group>
            </div>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant={"secondary"} onClick={onClose}>
            關閉
          </Button>
          <Button variant={"primary"} type={"submit"} form={"userInfoForm"}>
            保存
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
