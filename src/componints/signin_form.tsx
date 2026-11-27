"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { rigesterSinInRigester } from "@/lib/actions/auth.action";

import { Eye, EyeClosed } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import React, { useActionState, useState } from "react";
import { date } from "zod";

function SigninForm() {
  const [data, action, ispending] = useActionState(rigesterSinInRigester, {
    state: false,
    message: "",
  });
  const locale = useLocale();
  const [showPassword, setShowPassword] = useState(true);
  const t = useTranslations("signup");
  return (
    <form action={action} className="grid gap-4">
      {/* userName */}
      {/* <div className="grid gap-2">
        <Label htmlFor="userName" className="text-sm">
          {t("labels.name")}
        </Label>
        <Input
          id="userName"
          type="text"
          placeholder={t("placeholder.name")}
          name="username"
          className="py-0"
        />
        {data.errors?.username && (
          <p className="inputErrors">{data.errors.username[0]}</p>
        )}
      </div> */}
      {/* email */}
      <div className="grid gap-2">
        <Label htmlFor="email" className="text-sm">
          {t("labels.email")}
        </Label>
        <Input
          type="email"
          placeholder={t("placeholder.email")}
          name="email"
          id="email"
        />
        {data.errors?.email && (
          <p className="inputErrors">{data.errors.email[0]}</p>
        )}
      </div>
      {/* password */}
      <div className="grid gap-2">
        <Label htmlFor="password" className="text-sm">
          {t("labels.password")}
        </Label>
        <div className="w-full relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder={t("placeholder.password")}
            name="password"
          />
          {
            <div
              className={`absolute cursor-pointer ${locale == "en" ? "right-2" : "left-2"} top-1/2 -translate-y-1/2`}
            >
              {showPassword ? (
                <Eye onClick={() => setShowPassword(!showPassword)} size={15} />
              ) : (
                <EyeClosed
                  onClick={() => setShowPassword(!showPassword)}
                  size={15}
                />
              )}
            </div>
          }
        </div>
        {data.errors?.password && (
          <p className="inputErrors">{data.errors.password[0]}</p>
        )}
      </div>
      {/* confirm password */}
      {/* <div className="grid gap-2">
        <Label htmlFor="confirmPassword">{t("labels.confirm_password")}</Label>
        <div className="w-full relative">
          <Input
            id="confirmPassword"
            type={showPassword ? "text" : "password"}
            placeholder={t("placeholder.confirm_password")}
            name="confirm_password"
          />
          {
            <div
              className={`absolute cursor-pointer ${locale == "en" ? "right-2" : "left-2"} top-1/2 -translate-y-1/2`}
            >
              {showPassword ? (
                <Eye onClick={() => setShowPassword(!showPassword)} size={15} />
              ) : (
                <EyeClosed
                  onClick={() => setShowPassword(!showPassword)}
                  size={15}
                />
              )}
            </div>
          }
        </div>
      </div> */}
      <Button type="submit" disabled={ispending}>
        {t("btn_signup")}
      </Button>
      {/* error auth */}
      {data.massage && <p>{data.message}</p>}
    </form>
  );
}

export default SigninForm;
