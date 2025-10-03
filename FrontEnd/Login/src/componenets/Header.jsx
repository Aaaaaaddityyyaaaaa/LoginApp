import { Link, Outlet } from "react-router";

export default function Header()
{
  return<>
  <nav className="header">
    <Link className="LogoLink" to={"/"}><h1 className="companyLogo">XYZ.com</h1></Link>
    <span>
    <Link className="link" to={"login"}>signin</Link>
    <Link className="link" to={"signup"}>signup</Link>
    <Link className="link" to={"delete"}>delete</Link>
    </span>
  </nav>
  <Outlet/></>
}
