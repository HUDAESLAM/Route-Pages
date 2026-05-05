import React, { useContext, useState } from "react";
import { Input } from "@heroui/react";
import { Button } from "@heroui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "../scheme/loginSchema.js";
import { sendLoginData } from "../Services/authServices.js";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(false);
  const navigate = useNavigate();
  const { setIsLoggedIn, setUserData } = useContext(AuthContext);

  const {
    handleSubmit,
    register,
    formState: { errors, touchedFields },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(schema),
    mode: "onBlur",
    reValidateMode: "onBlur",
  });

  async function signIn(userData) {
    setLoading(true);
    try {
      const response = await sendLoginData(userData);

      console.log("response from server :", response);
      if (response.success === true) {
        const token = response.data?.token;
        const user = response.data?.user;
        if (token && user) {
          localStorage.setItem("token", token);
          localStorage.setItem("userData", JSON.stringify(user));
          setIsLoggedIn(true);
          setUserData(user);
          navigate("/");
        }
      } else {
        setApiError(response.message || "Email or password incorrect");
      }
    } catch (error) {
      setApiError("Something went wrong", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-5/12 sm:w-full max-w-md bg-white shadow-2xl rounded-2xl py-8 px-4 sm:px-6 min-w-md mx-auto">
      <h1 className="text-xl sm:text-2xl mb-6 text-center">Login Now!</h1>
      <form className="flex-col flex gap-4" onSubmit={handleSubmit(signIn)}>
        <Input
          className="w-full"
          isInvalid={Boolean(errors.email && touchedFields.email)}
          label="Email"
          {...register("email")}
          type="email"
          variant="bordered"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}

        <Input
          className="w-full"
          isInvalid={Boolean(errors.password && touchedFields.password)}
          label="Password"
          {...register("password")}
          type="password"
          variant="bordered"
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        )}

        <Button
          isLoading={loading}
          type="submit"
          className="mt-5 w-full sm:w-auto"
        >
          Login
        </Button>
        <div className="text-center sm:text-left">
          {" "}
          If You Haven't an account? please{" "}
          <Link to="/register" className="text-blue-600">
            SignUp
          </Link>{" "}
        </div>
        {apiError && (
          <span className="block text-center text-red-500">{apiError}</span>
        )}
      </form>
    </div>
  );
}
