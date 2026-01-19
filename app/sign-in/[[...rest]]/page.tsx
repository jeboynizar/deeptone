import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <SignIn 
          appearance={{
            
            elements: {
              rootBox: "w-full",
              card: "bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl",
              headerTitle: "text-white font-extrabold text-2xl",
              headerSubtitle: "text-slate-300",
              socialButtonsBlockButton: "bg-slate-800 border border-slate-700 hover:bg-slate-700 text-white font-semibold",
              socialButtonsBlockButtonText: "text-white",
              formButtonPrimary: "bg-blue-600 hover:bg-blue-700 text-white font-bold",
              formButtonPrimaryText: "text-white",
              footerActionLink: "text-blue-400 hover:text-blue-300 font-semibold",
              footerActionText: "text-slate-300",
              formFieldInput: "bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500",
              formFieldLabel: "text-slate-200 font-semibold",
              dividerLine: "bg-slate-700",
              dividerText: "text-slate-400 font-semibold",
              formFieldInputShowPasswordButton: "text-slate-400 hover:text-slate-200",
              formResendCodeLink: "text-blue-400 hover:text-blue-300",
              otpCodeFieldInput: "bg-slate-800 border border-slate-700 text-white",
              identityPreviewText: "text-slate-300",
              identityPreviewEditButton: "text-blue-400 hover:text-blue-300",
              backButton: "text-slate-400 hover:text-slate-200",
            },
            variables: {
              colorPrimary: "#2563eb",
              colorText: "#f1f5f9",
              colorInputBackground: "#1e293b",
            
              colorBackground: "#0f172a",
            },
          }}
        />
      </div>
    </div>
  );
}