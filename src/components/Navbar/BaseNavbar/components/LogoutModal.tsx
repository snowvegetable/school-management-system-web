import { Button, Modal } from 'react-bootstrap';
import { useLogout } from '../../../../api/auth';

interface LogoutModal {
  show: boolean;
  handleClose: () => void;
}

export default function LogoutModal({ show, handleClose }: LogoutModal) {
  const logoutMutation = useLogout();

  const onLogout = async () => {
    logoutMutation.mutate();
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>登出</Modal.Title>
      </Modal.Header>

      <Modal.Body>是否要登出</Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          關閉
        </Button>
        <Button variant="danger" onClick={onLogout}>
          登出
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
