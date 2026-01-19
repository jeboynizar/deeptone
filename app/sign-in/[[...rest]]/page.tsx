import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-white mb-2">DeepTone</h1>
          <p className="text-slate-300">Lees wat niet wordt gezegd</p>
        </div>
        
        <SignIn 
          appearance={{
            elements: {
              rootBox: "w-full",
              card: "bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl shadow-2xl",
              headerTitle: "text-white font-extrabold text-2xl",
              headerSubtitle: "text-slate-300 text-sm",
              socialButtonsBlockButton: "bg-slate-700/50 border border-slate-600 hover:bg-slate-700 text-white font-semibold hover:border-slate-500 transition",
              socialButtonsBlockButtonText: "text-white text-sm",
              formButtonPrimary: "bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg hover:shadow-blue-600/50 transition",
              formButtonPrimaryText: "text-white font-semibold",
              footerActionLink: "text-blue-400 hover:text-blue-300 font-semibold transition",
              footerActionText: "text-slate-300 text-sm",
              formFieldInput: "bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition",
              formFieldLabel: "text-slate-200 font-semibold text-sm",
              dividerLine: "bg-slate-700/50",
              dividerText: "text-slate-300 font-semibold text-xs",
              formFieldInputShowPasswordButton: "text-slate-400 hover:text-slate-200 transition",
              otpCodeFieldInput: "bg-slate-700/50 border border-slate-600 text-white",
              identityPreviewText: "text-slate-300",
              identityPreviewEditButton: "text-blue-400 hover:text-blue-300 font-semibold",
              backButton: "text-slate-400 hover:text-slate-200 font-semibold transition",
            },
            variables: {
              colorPrimary: "#2563eb",
              colorText: "#f1f5f9",
              colorBorder: "#64748b",
              colorBackground: "#1e293b",
            },
          }}
        />
      </div>
    </div>
  );
}