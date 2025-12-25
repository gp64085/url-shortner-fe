import { RouterPath } from "../constants";
import { useAuth } from "../hooks/useAuth";
import Button from "./Button";
import Title from "./Title";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { isLogin } = useAuth();

  return (
    <header className="fixed z-50 h-16 top-0 w-full px-6 grid grid-cols-12 justify-between items-center self-center bg-white/80 backdrop-blur-md">
      <Link to={RouterPath.HOME} className="text-2xl col-span-3 font-bold">
        <span>🔗</span> <Title />
      </Link>
      <nav className="col-span-9 flex items-center font-bold gap-4 justify-end">
        {isLogin() ? (
          <Link to={RouterPath.DASHBOARD}>
            <Button className="py-2! px-4! text-sm">Dashboard</Button>
          </Link>
        ) : (
          <>
            <Link to={RouterPath.LOGIN}>
              <Button className="py-2! px-4! text-sm">Sign In</Button>
            </Link>
            <Link to={RouterPath.SIGNUP}>
              <Button className="py-2! px-4! text-sm">Get Started</Button>
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
