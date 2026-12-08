
import copy from "@/data/copy/components-auth-auth-navigation.json";
import Link from "next/link";
import { LogIn, LogOut, UserRound } from "lucide-react";
import { auth0 } from "@/lib/auth0";

export async function AuthNavigation() {
  const session = await auth0.getSession();

  // 未ログイン時
  if (!session) {
    return (
      <Link
        href="/login"
        className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-600"
      >
        <LogIn size={16} />
        {copy.text001}
      </Link>
    );
  }

  // ログイン済み
  return (
    <div className="flex items-center gap-3">
      <Link
        href="/account"
        className="inline-flex items-center gap-2 rounded-lg border border-violet-100 px-4 py-2 text-sm text-slate-800 transition-colors hover:border-violet-400 hover:text-violet-700"
      >
        <UserRound size={16} />
        {copy.text002}
      </Link>

      <a
        href="/auth/logout"
        className="inline-flex items-center gap-2 rounded-lg border border-violet-100 px-4 py-2 text-sm text-slate-800 transition-colors hover:border-red-400 hover:text-red-400"
      >
        <LogOut size={16} />
        {copy.text003}
      </a>
    </div>
  );
}
