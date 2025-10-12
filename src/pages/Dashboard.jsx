import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <>
      <h1>Dashboard</h1>
      <Link className="p-2" to={"/login"}>
        Login
      </Link>
      <Link className="p-2" to={"/teste"}>
        Teste
      </Link>
    </>
  );
}
export default Dashboard;
