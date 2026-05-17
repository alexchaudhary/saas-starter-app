import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      {/* routing="hash" layout configuration bypasses Next.js catch-all constraints */}
      <SignIn routing="hash" signInUrl="/sign-in" signUpUrl="/sign-up" forceRedirectUrl="/dashboard" />
    </div>
  );
}
