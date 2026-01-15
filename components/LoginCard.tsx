import { SignInButton } from "@clerk/nextjs";

export function LoginCard() {
  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-6 text-center">
        <h2 className="text-lg font-semibold mb-2">
          Log in om dit te gebruiken
        </h2>
        <SignInButton>
          <button className="bg-blue-600 px-5 py-2 rounded-lg">
            Inloggen
          </button>
        </SignInButton>
      </div>
    </div>
  );
}
