import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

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
