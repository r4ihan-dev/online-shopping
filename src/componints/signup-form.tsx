"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Eye, EyeClosed } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import React, { useState } from "react";

function SignupForm() {
  const locale = useLocale();
  const [showPassword, setShowPassword] = useState(true);
  const t = useTranslations("signup");
  return (
    <form action="" className="grid gap-4">
      {/* userName */}
      <div className="grid gap-2">
        <Label>{t("labels.name")}</Label>
        <Input type="text" placeholder={t("placeholder.name")} />
      </div>
      {/* email */}
      <div className="grid gap-2">
        <Label>{t("labels.email")}</Label>
        <Input type="email" placeholder={t("placeholder.email")} />
      </div>
      {/* password */}
      <div className="grid gap-2">
        <Label>{t("labels.password")}</Label>
        <div className="w-full relative">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder={t("placeholder.password")}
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
      </div>
      {/* confirm password */}
      <div className="grid gap-2">
        <Label>{t("labels.confirm_password")}</Label>
        <div className="w-full relative">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder={t("placeholder.confirm_password")}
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
      </div>
      <Button>{t("btn_signup")}</Button>
    </form>
  );
}

export default SignupForm;
