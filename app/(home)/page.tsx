import { RedirectType, redirect } from "next/navigation";

export default function Home() {
  redirect("/post", RedirectType.replace);
}
