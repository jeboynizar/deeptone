import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Page() {
  const authData = await auth();
  const userId = authData.userId;

  if (userId) {
    redirect("/chatbot");
  }

  return (
    <div>
      {/* jouw sign-in UI */}
    </div>
  );
}
