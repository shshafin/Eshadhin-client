import { Lock, User } from "lucide-react"; // Assuming you are using Lucide icons
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { RootState } from "../redux/store";
import { useSignInMutation } from "../redux/api/auth/authApi";
import { setPassword, setUsername } from "../redux/features/loginSlice";
import { setToken, setUser } from "../redux/features/userSlice";
import { jwtDecode } from "jwt-decode";
import { toast } from "sonner";

const Login = () => {
  const dispatch = useAppDispatch();
  const { username, password } = useAppSelector(
    (state: RootState) => state.login
  );

  const [signIn] = useSignInMutation();

  const handleLogin = async (e: React.FormEvent) => {
    try {
      e.preventDefault();
      const { data } = await signIn({ username, password }).unwrap();
      const { token } = data;

      const user = jwtDecode(token);

      dispatch(setToken(token));
      dispatch(setUser(user));

      toast.success("Login successful! Welcome back.");
    } catch {
      toast.error("Login failed. Please try again.");
    }
  };

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-700 h-screen flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-8">
          Login
        </h2>

        <form
          onSubmit={handleLogin}
          className="space-y-6">
          {/* Email Field */}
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
                type="username"
                value={username}
                onChange={(e) => dispatch(setUsername(e.target.value))}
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

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 text-lg font-semibold text-white bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg hover:bg-yellow-400 transition duration-200">
            Login
          </button>
        </form>

        <div className="text-center mt-6">
          <p className="text-sm text-gray-700">
            Do not have an account?
            <a
              href="/register"
              className="font-semibold text-yellow-400 hover:text-yellow-500">
              {" "}
              Register here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
