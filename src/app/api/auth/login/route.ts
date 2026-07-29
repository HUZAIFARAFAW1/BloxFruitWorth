import { redirect } from "next/navigation";
import { generateState, setStateCookie, buildAuthorizeUrl } from "@/lib/auth";

export async function GET() {
  const state = generateState();
  await setStateCookie(state);
  redirect(buildAuthorizeUrl(state));
}
