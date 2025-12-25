import { useState, type ChangeEvent, type FormEvent } from "react";
import AuthLayout from "../layouts/AuthLayout";
import { Link } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";
import Title from "../components/Title";
import { authApi } from "../api/authApi";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function SignupPage() {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted:", formData);

    const { firstName, lastName, email, password } = formData;

    const response = await authApi.createUser({
      firstName,
      lastName,
      email,
      password,
    });

    if (response.status === 201) {
      // Reset form fields
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    }
  };

  return (
    <AuthLayout
      title={
        <>
          Join <Title />
        </>
      }
    >
      <form onSubmit={handleSubmit} className="w-full max-w-150 grid grid-cols-12 gap-5">
        <Input
          type="text"
          name="firstName"
          placeholder="Enter first name*"
          onChange={handleInputChange}
          value={formData.email}
          required
          className="col-span-6"
        />
        <Input
          type="text"
          name="lastName"
          placeholder="Enter last name"
          onChange={handleInputChange}
          value={formData.email}
          required
          className="col-span-6"
        />
        <Input
          type="text"
          name="email"
          placeholder="Enter email*"
          onChange={handleInputChange}
          value={formData.email}
          required
          className="col-span-6"
        />
        <Input
          type="password"
          name="password"
          placeholder="Enter password*"
          value={formData.password}
          onChange={handleInputChange}
          required
          className="col-span-6"
        />
        <Input
          type="password"
          name="confirmPassword"
          placeholder="Re-enter your password*"
          value={formData.confirmPassword}
          onChange={handleInputChange}
          error={!!formData.confirmPassword && formData.password !== formData.confirmPassword}
          className="col-span-12"
          required
        />
        <Button
          type="submit"
          fullWidth
          className="cursor-pointer col-span-12"
        >
          Signup
        </Button>
      </form>

      <div className="mt-8 text-center text-sm text-gray-500">
        <p>
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
