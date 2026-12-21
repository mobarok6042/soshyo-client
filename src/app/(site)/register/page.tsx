import type { Metadata } from "next";
import { Suspense } from "react";
import { GuestOnly } from "@/components/guest-only";
import { RegisterForm } from "@/components/register-form";
import { PageLoader } from "@/components/states";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <div className="flex flex-1 items-center justify-center bg-base-200 px-4 py-12">
      <div className="w-full max-w-lg rounded-box border border-base-300 bg-base-100 p-6 sm:p-8">
        <Suspense fallback={<PageLoader />}>
          <GuestOnly>
            <h1 className="mb-6 text-4xl font-medium">Create your account</h1>
            <RegisterForm />
          </GuestOnly>
        </Suspense>
      </div>
    </div>
  );
}
