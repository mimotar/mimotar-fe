"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useSearchParams } from "next/navigation";
import SignIn from "./components/SignIn";
import Login from "./components/Login";
import UserOtp from "./components/Otp";

type AuthPage = "login" | "signup" | "otp";

export default function Page() {
  const searchParams = useSearchParams();

  const mode: AuthPage =
    (searchParams.get("auth") as AuthPage | null) ?? "signup";

  return (
    <div className="mt-16 min-h-[calc(100svh-4rem)] relative bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans animate-fade-in">
      <div className="absolute top-6 left-6 ">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-brand-primary transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Landing Page
        </Link>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md bg-white p-8 rounded-3xl shadow-xs">
        <div className="flex justify-center mb-6">
          <div className="w-10 h-10 bg-brand-primary rounded-xl text-white font-black text-lg flex items-center justify-center">
            M
          </div>
        </div>

        {mode === "signup" && <SignIn />}

        {mode === "login" && <Login />}

        {mode === "otp" && <UserOtp />}
      </div>
    </div>
  );
}
