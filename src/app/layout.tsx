import { ClerkProvider, SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import Image from "next/image"; // Import Next.js Image component
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="bg-gray-100 text-gray-800">
          {/* Header Section */}
          <header className="bg-purple-900 text-white py-4 shadow-md">
            <div className="container mx-auto flex justify-between items-center px-4">
              {/* Logo Section */}
              <div className="flex items-center space-x-3">
                <Image
                  src="/assets/images/nextjs-icon.webp" // Path to your logo
                  alt="App Logo"
                  width={50} // Adjust width
                  height={50} // Adjust height
                  className="rounded-full" // Optional: Styling for the logo
                />
                <div>
                  <h1 className="text-2xl font-bold">Next.js 15 App</h1>
                  <span className="text-lg italic opacity-75">(Starter Boilerplate)</span>
                </div>
              </div>

              {/* Authentication Section */}
              <div>
                <SignedOut>
                  <SignInButton>
                    <button className="bg-white text-purple-900 px-4 py-2 rounded-md shadow-md hover:bg-purple-100 transition">
                      Sign In
                    </button>
                  </SignInButton>
                </SignedOut>
                <SignedIn>
                  <UserButton />
                </SignedIn>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="container mx-auto py-8 px-4">{children}</main>

          {/* Footer */}
          <footer className="bg-gray-200 text-gray-600 py-4 mt-8 shadow-inner">
            <div className="container mx-auto text-center">
              <p>&copy; 2024 Universe. All rights reserved.</p>
            </div>
          </footer>
        </body>
      </html>
    </ClerkProvider>
  );
}
