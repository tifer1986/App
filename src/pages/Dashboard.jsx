import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <>
      <h1>Dashboard</h1>
      <Link to={"/login"}>Login</Link>
    </>
  );
}
export default Dashboard;
