import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 text-gray-800">
      {/* Signed Out View */}
      <SignedOut>
        <div className="flex flex-col items-center space-y-4">
          <h1 className="text-3xl font-bold">Welcome to Universe</h1>
          <p className="text-gray-600">Please sign in to continue</p>
          <SignInButton>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-md shadow-md hover:bg-blue-700 transition">
              Sign In
            </button>
          </SignInButton>
        </div>
      </SignedOut>

      {/* Signed In View */}
      <SignedIn>
        <div className="flex flex-col items-center space-y-4">
          <UserButton />
          <h1 className="text-3xl font-bold text-blue-600">Welcome back!</h1>
          <p className="text-gray-600"> We are glad to see you again!</p>
        </div>
      </SignedIn>
    </div>
  );
}
