import { Button, Modal } from "react-bootstrap";
import { useState } from "react";
import { useDeleteUser } from "../../../api/auth.ts";

interface UserDeleteModalProps {
  userId: string;
}

export function UserDeleteModal({ userId }: UserDeleteModalProps) {
  const [show, setShow] = useState(false);
  const deleteUserMutation = useDeleteUser();

  const onShow = () => setShow(true);
  const onClose = () => setShow(false);

  const onDelete = (userId: string) => {
    deleteUserMutation.mutate(userId);
    console.log(userId);
    onClose();
  };

  return (
    <>
      <Button variant="danger" onClick={onShow}>刪除</Button>

      <Modal show={show} onHide={onClose}>
        <Modal.Header>
          <Modal.Title>刪除資料</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <p>是否要刪除資料</p>
        </Modal.Body>

        <Modal.Footer>
          <Button variant={"secondary"} onClick={onClose}>
            取消
          </Button>
          <Button variant={"danger"} onClick={() => onDelete(userId)}>
            刪除
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}