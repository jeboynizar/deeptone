import { SignIn } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function SignInPage() {
  const authData = await auth();
  const userId = authData.userId;

  // 🔒 Al ingelogd? Meteen weg hier
  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <SignIn
          appearance={{
            elements: {
              rootBox: "w-full",
              card: "bg-slate-900 border border-slate-800 rounded-2xl",
              headerTitle: "text-white font-bold text-2xl",
              headerSubtitle: "text-slate-400",
              socialButtonsBlockButton:
                "bg-slate-800 border border-slate-700 hover:bg-slate-700 text-white",
              formButtonPrimary: "bg-blue-600 hover:bg-blue-700",
              footerActionLink: "text-blue-400 hover:text-blue-300",
              formFieldInput: "bg-slate-800 border border-slate-700 text-white",
              dividerLine: "bg-slate-700",
              dividerText: "text-slate-400",
            },
          }}
        />
      </div>
    </div>
  );
}
