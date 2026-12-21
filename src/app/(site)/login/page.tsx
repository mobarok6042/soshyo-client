import type { Metadata } from "next";
import { Suspense } from "react";
import { GuestOnly } from "@/components/guest-only";
import { LoginForm } from "@/components/login-form";
import { PageLoader } from "@/components/states";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <div className="flex flex-1 items-center justify-center bg-base-200 px-4 py-12">
      <div className="w-full max-w-md rounded-box border border-base-300 bg-base-100 p-6 sm:p-8">
        <Suspense fallback={<PageLoader />}>
          <GuestOnly>
            <h1 className="mb-6 text-4xl font-medium">Login to Soshyo</h1>
            <LoginForm />
          </GuestOnly>
        </Suspense>
      </div>
    </div>
  );
}
