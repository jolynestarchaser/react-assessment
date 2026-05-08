import { Link } from "react-router";

export default function Nav() {
  return (
    <nav>
      <ul className="flex flex-row justify-end p-2.5 m-2.5 text-2xl font-bold border-b-2 border-b-black">
        <Link to="/">
          <li className="m-2.5">Home</li>
        </Link>

        <Link to="/owner">
          <li className="m-2.5">Owner</li>
        </Link>
      </ul>
    </nav>
  );
}
