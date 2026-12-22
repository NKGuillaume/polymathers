import { redirect } from "next/navigation";

// signed-out visitors go on to /sign-in from there
export default function Home() {
  redirect("/today");
}
