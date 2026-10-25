import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f8f5] px-5 py-10">
      <div className="w-full max-w-[480px] rounded-2xl bg-white p-8 shadow-lg sm:p-10">
        {/* Logo */}
        <div className="mb-5 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#166534] text-3xl font-bold text-white">
            N
          </div>
        </div>

        <h1 className="text-center text-2xl font-bold text-gray-900">NIT AP Coding Club</h1>

        <p className="mb-8 mt-2 text-center text-sm text-gray-500">
          Create your Coding Club account
        </p>

        <form className="space-y-5">
          {/* Full Name */}
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-semibold text-gray-700">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-[#166534] focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* Roll Number */}
          <div>
            <label htmlFor="roll" className="mb-2 block text-sm font-semibold text-gray-700">
              Roll Number
            </label>
            <input
              id="roll"
              name="roll"
              type="text"
              placeholder="Enter your roll number"
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-[#166534] focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-[#166534] focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* Branch */}
          <div>
            <label htmlFor="branch" className="mb-2 block text-sm font-semibold text-gray-700">
              Branch
            </label>
            <input
              id="branch"
              name="branch"
              type="text"
              placeholder="Enter your branch"
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-[#166534] focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* Year */}
          <div>
            <label htmlFor="year" className="mb-2 block text-sm font-semibold text-gray-700">
              Year
            </label>
            <select
              id="year"
              name="year"
              required
              defaultValue=""
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-[#166534] focus:ring-2 focus:ring-green-100"
            >
              <option value="" disabled>
                Select your year
              </option>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
              <option value="4">4th Year</option>
            </select>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-semibold text-gray-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Create a password"
              autoComplete="new-password"
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-[#166534] focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              autoComplete="new-password"
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-[#166534] focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* Create Account */}
          <button
            type="submit"
            className="w-full cursor-pointer rounded-lg bg-[#166534] py-3 font-semibold text-white transition hover:bg-[#14532d] focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2"
          >
            Create Account
          </button>
        </form>

        {/* Divider */}
        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-xs font-medium text-gray-400">OR</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link
            href="/login"
            className="font-semibold text-[#166534] hover:text-[#14532d] hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
