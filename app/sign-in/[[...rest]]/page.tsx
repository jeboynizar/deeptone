"use client";

import { SignIn } from "@clerk/nextjs";

const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

export default function SignInPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const redirect =
    (Array.isArray(searchParams.redirect)
      ? searchParams.redirect[0]
      : searchParams.redirect) || "/";
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* HEADER */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-2">
            DeepTone
          </h1>
          <p className="text-slate-600 text-lg">
            Lees wat niet wordt gezegd
          </p>
        </div>

        {/* CLERK SIGN IN */}
        {hasClerk ? (
          <SignIn
            appearance={{
              elements: {
                rootBox: "w-full",
                card:
                  "bg-white border-2 border-slate-300 rounded-2xl shadow-xl",
                headerTitle:
                  "text-slate-900 font-extrabold text-3xl",
                headerSubtitle:
                  "text-slate-600 text-base",

                socialButtonsBlockButton:
                  "bg-slate-100 border-2 border-slate-400 hover:bg-slate-200 text-slate-900 font-bold hover:border-slate-500 transition text-base",
                socialButtonsBlockButtonText:
                  "text-slate-900 text-base font-semibold",

                formButtonPrimary:
                  "bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg text-base py-3 px-6",
                formButtonPrimaryText:
                  "text-white font-bold text-base",

                footerActionLink:
                  "text-blue-600 hover:text-blue-700 font-bold text-base transition",
                footerActionText:
                  "text-slate-700 text-base",

                formFieldInput:
                  "bg-slate-50 border-2 border-slate-400 text-slate-900 placeholder-slate-500 focus:border-blue-600 focus:ring-2 focus:ring-blue-500/30 transition text-base py-3 px-4",
                formFieldLabel:
                  "text-slate-900 font-bold text-base",

                dividerLine: "bg-slate-300",
                dividerText:
                  "text-slate-700 font-bold text-sm",

                formFieldInputShowPasswordButton:
                  "text-slate-600 hover:text-slate-900 transition text-lg",

                otpCodeFieldInput:
                  "bg-slate-50 border-2 border-slate-400 text-slate-900 text-base py-3 px-4",

                identityPreviewText:
                  "text-slate-700 text-base",
                identityPreviewEditButton:
                  "text-blue-600 hover:text-blue-700 font-bold text-base",

                backButton:
                  "text-slate-700 hover:text-slate-900 font-bold text-base transition",
              },
              variables: {
                colorPrimary: "#2563eb",
                colorText: "#0f172a",
                colorBorder: "#cbd5e1",
                colorBackground: "#f8fafc",
              },
            }}
            redirectUrl={redirect}
            afterSignInUrl={redirect}
            afterSignUpUrl={redirect}
          />
        ) : (
          <div className="rounded-2xl border-2 border-slate-300 bg-white p-4 text-center text-slate-700 text-sm">
            <p className="font-semibold text-slate-900">Sign-in is not configured.</p>
            <p className="mt-2">Add NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY to enable login.</p>
          </div>
        )}
      </div>
    </div>
  );
}
