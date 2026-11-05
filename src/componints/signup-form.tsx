import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslations } from "next-intl";
import React from "react";
import Buttons from "react-multi-date-picker/components/button";

function SignupForm() {
  const t = useTranslations("signup");
  return (
    <form action="" className="grid gap-4">
      <div className="grid gap-2">
        <Label>{t("labels.name")}</Label>
        <Input type="text" placeholder={t("placeholder.name")} />
      </div>
      <div className="grid gap-2">
        <Label>{t("labels.email")}</Label>
        <Input type="email" placeholder={t("placeholder.email")} />
      </div>
      <div className="grid gap-2">
        <Label>{t("labels.password")}</Label>
        <Input type="password" placeholder={t("placeholder.password")} />
      </div>
      <Button>{t("btn_signup")}</Button>
    </form>
  );
}

export default SignupForm;
