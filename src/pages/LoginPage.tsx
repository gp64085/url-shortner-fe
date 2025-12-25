import { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import { authApi } from "../api/authApi";
import { useAuth } from "../hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";
import AuthLayout from "../layouts/AuthLayout";
import Title from "../components/Title";
import { RouterPath } from "../constants";

function LoginPage() {
  const { login, isLogin } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted:", formData);
    const { status, data } = await authApi.loginUser(formData);

    // If login is successful, call the login function from AuthContext
    if (status === 200 && !!data.token) {
      login(data.token);
      navigate(RouterPath.DASHBOARD);
    }
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    if (isLogin()) {
      navigate(RouterPath.DASHBOARD);
    }
  }, [isLogin, navigate]);

  return (
    <AuthLayout
      title={
        <>
          <span className="text-blue-600">Login to</span> <Title />
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input
          type="text"
          name="email"
          placeholder="Email Address"
          onChange={handleInputChange}
          value={formData.email}
          required
        />
        <Input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleInputChange}
          required
        />
        <Button type="submit" fullWidth>
          Login
        </Button>
      </form>

      <div className="mt-8 text-center text-sm text-gray-500 flex flex-col gap-2">
        <Link
          to={"/forgot-password"}
          className=" hover:text-blue-700 transition-colors"
        >
          Forgot Password?
        </Link>
        <p>
          Don't have an account?{" "}
          <Link
            to={RouterPath.SIGNUP}
            className="text-blue-600 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}

export default LoginPage;
