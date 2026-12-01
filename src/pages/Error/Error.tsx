import { Alert, Button } from "react-bootstrap";
import { useNavigate } from "react-router";

export function Error() {
  const navigate = useNavigate();
  const onClick = ()=>{
    navigate('/');
  }
  
  return (
    <div className={"container justify-content-center align-items-center"}>
      <Alert variant={"danger"}>
        <h3>錯誤</h3>
        <Button variant={"primary"} onClick={onClick}>
          返回
        </Button>
      </Alert>
    </div>
  );
}