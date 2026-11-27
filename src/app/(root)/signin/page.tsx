import SignupForm from "@/componints/signup-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import React from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import SigninForm from "@/componints/signin_form";

function signin() {
  const t = useTranslations("signup");
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <Card className="w-1/3">
        <CardHeader>
          <CardTitle>{t("title")}</CardTitle>
          <CardDescription>{t("descriotion")}</CardDescription>
        </CardHeader>
        <CardContent>
          <SigninForm />
          <div className="w-full flex justify-between items-center">
            <p>Dont`t have an account? </p>
            <Link href="/signup" className=" underline text-blue-500">
              Sign UP
            </Link>
          </div>
          <div className="rounded-full py-1.5 px-2.5 w-full border">
            <span className="text-[12px] font-medium">{t("google")}</span>
          </div>
          <div className="rounded-full py-1.5 px-2.5 w-full border">
            <span className="text-[12px] font-medium">{t("instagram")}</span>
          </div>
          <div className="rounded-full py-1.5 px-2.5 w-full border">
            <span className="text-[10px] ">{t("facebook")}</span>
          </div>
          <div className="rounded-full py-1.5 px-2.5 w-full border">
            <span className="text-[12px] font-medium">{t("github")}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default signin;
