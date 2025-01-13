/* eslint-disable @typescript-eslint/no-explicit-any */
import { User, Lock, Mail, CheckCircle } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { RootState } from "../redux/store";
import {
  setEmail,
  setName,
  setPassword,
  setRole,
} from "../redux/features/registerSlice";
import { useSignUpMutation } from "../redux/api/auth/authApi";
import { toast } from "sonner";

const Register = () => {
  const dispatch = useAppDispatch();
  const { name, email, password, role } = useAppSelector(
    (state: RootState) => state.register
  );
  const [signUp] = useSignUpMutation();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const user = await signUp({ username: name, email, password, role });

      console.log("Input:", { name, email, password, role }, "Output:", user);

      // Success notification
      toast.success("User registered successfully!");
    } catch (error: any) {
      console.error("Error in Sign Up:", error);

      // Error notification
      toast.error(error?.message || "Registration failed. Please try again.");
    }
  };

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-700 h-screen flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-8">
          Create an Account
        </h2>

        <form
          className="space-y-6"
          onSubmit={handleSubmit}>
          {/* Username Field */}
          <div className="relative">
            <label
              htmlFor="username"
              className="text-lg font-semibold text-gray-700">
              Username
            </label>
            <div className="flex items-center mt-2 border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-indigo-500">
              <span className="text-gray-500 ml-4">
                <User size={20} />
              </span>
              <input
                id="username"
                type="text"
                value={name}
                onChange={(e) => dispatch(setName(e.target.value))}
                className="w-full p-4 pl-12 pr-4 rounded-lg focus:outline-none text-lg"
                placeholder="Enter your username"
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="relative">
            <label
              htmlFor="email"
              className="text-lg font-semibold text-gray-700">
              Email Address
            </label>
            <div className="flex items-center mt-2 border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-indigo-500">
              <span className="text-gray-500 ml-4">
                <Mail size={20} />
              </span>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => dispatch(setEmail(e.target.value))}
                className="w-full p-4 pl-12 pr-4 rounded-lg focus:outline-none text-lg"
                placeholder="example@mail.com"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="relative">
            <label
              htmlFor="password"
              className="text-lg font-semibold text-gray-700">
              Password
            </label>
            <div className="flex items-center mt-2 border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-indigo-500">
              <span className="text-gray-500 ml-4">
                <Lock size={20} />
              </span>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => dispatch(setPassword(e.target.value))}
                className="w-full p-4 pl-12 pr-4 rounded-lg focus:outline-none text-lg"
                placeholder="********"
              />
            </div>
          </div>

          {/* Confirm Password Field */}
          <div className="relative">
            <label
              htmlFor="role"
              className="text-lg font-semibold text-gray-700">
              Role
            </label>
            <div className="flex items-center mt-2 border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-indigo-500">
              <span className="text-gray-500 ml-4">
                <CheckCircle size={20} />
              </span>
              <input
                id="role"
                type="text"
                value={role}
                onChange={(e) => dispatch(setRole(e.target.value))}
                className="w-full p-4 pl-12 pr-4 rounded-lg focus:outline-none text-lg"
                placeholder="role"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 text-lg font-semibold text-white bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg hover:bg-yellow-400 transition duration-200">
            Register
          </button>
        </form>

        <div className="text-center mt-6">
          <p className="text-sm text-gray-700">
            Already have an account?
            <a
              href="/login"
              className="font-semibold text-yellow-400 hover:text-yellow-500">
              {" "}
              Login here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
