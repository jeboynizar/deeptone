import { SignIn } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default function SignInPage() {
  const { userId } = auth();

  // 🔒 Al ingelogd? Meteen weg hier
  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <SignIn afterSignInUrl="/dashboard" />
    </div>
  );
}
