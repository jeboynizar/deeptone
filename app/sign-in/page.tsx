import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function SignInPage() {
  const authData = await auth();
const userId = authData.userId;


  // 🔒 Al ingelogd? Meteen weg hier
  if (userId) {
    redirect("/chatbot");
  }

  return (
    <div>
      {/* jouw sign-in UI */}
    </div>
  );
}
