import { login, signup } from './actions';


export default function LoginPage({ searchParams }) {
  const message = searchParams.message;
  console.log(message);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br bg-blue-300">
      <div className="max-w-md w-full space-y-10 p-10 bg-white rounded-xl shadow-md">
        <div className="flex flex-col items-center">
            <img
                src="https://res.cloudinary.com/dds2w4rr8/image/upload/v1751098642/Screenshot_2025-06-28_150629-removebg-preview_o9fgmf.png"
                alt="Laundry Service Logo"
                className="h-25 w-40"
            />
          </div>
        <h2 className="text-center text-3xl font-bold text-gray-900">Login</h2>
        {searchParams?.message && (
          <div className="bg-blue-300 text-blue-700 p-4 rounded-md text-center">
            {searchParams.message}
          </div>
        )}

        <form className="space-y-6" action={login}>
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-gray-900">
              Email:
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password:
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500"
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-500 to-blue-300 text-black py-2 px-4 rounded-xl hover:from-white-600 hover:to-blue-600 transition duration-300 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Log in
            </button>
            <button
              formAction={signup}
              className="flex-1 bg-gradient-to-r from-blue-500 to-blue-300 text-black py-2 px-4 rounded-xl hover:from-white-600 hover:to-blue-600 transition duration-300 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Sign up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}