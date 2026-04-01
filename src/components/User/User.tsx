import { useParams } from "react-router-dom";

const User = () => {
  const { userId } = useParams();
  return <div>User id: {userId}</div>;
};

export default User;
