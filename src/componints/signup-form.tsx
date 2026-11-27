"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { userRegister } from "@/lib/actions/auth.action";

import {
  Eye,
  EyeOff,
  LockKeyhole,
  LucideLocationEdit,
  Phone,
  User2,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import React, { useActionState, useState } from "react";

function SignupForm() {
  const [data, action, ispending] = useActionState(userRegister, {
    state: false,
    message: "",
  });
  const locale = useLocale();
  const [showPassword, setShowPassword] = useState(false);
  const t = useTranslations("signup");
  return (
    <form action={action} className="grid gap-4">
      {/* first name & last name */}
      <div className="grid grid-cols-2 gap-2.5">
        {/* first name */}
        <div className="grid gap-2 relative">
          {/* <Label htmlFor="firstName" className="text-[11px]"> */}
          {/* {t("labels.name")}
          </Label> */}
          <div className="text-2xl absolute top-1/2 -translate-1/2 left-4">
            <User2 size={16} className="fil-purple-200" />
          </div>
          <Input
            id="firstName"
            type="text"
            placeholder="     first name"
            name="firstName"
            className="py-0 shadow-[0_0_3px_grey] outline-none border-none"
          />
          {data.errors?.username && (
            <p className="inputErrors">{data.errors.username[0]}</p>
          )}
        </div>
        {/* last name */}
        <div className="grid gap-2 relative">
          {/* <Label htmlFor="firstName" className="text-[11px]">
            {t("labels.name")}
          </Label> */}
          <div className="text-2xl absolute top-1/2 -translate-1/2 left-4">
            <User2 size={16} className="fil-purple-200" />
          </div>
          <Input
            id="userName"
            type="text"
            placeholder="     last name"
            name="username"
            className="py-0  shadow-[0_0_3px_grey]"
          />
          {data.errors?.username && (
            <p className="inputErrors">{data.errors.username[0]}</p>
          )}
        </div>
      </div>
      {/* <div className="grid gap-2">
          <Label htmlFor="userName" className="text-[11px]">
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
      {/* user name */}
      <div className="grid gap-2 relative">
        {/* <Label htmlFor="userName" className="text-[11px]">
          {t("labels.name")}
        </Label> */}
        <div className="text-2xl absolute top-1/2 -translate-1/2 left-4">
          <User2 size={16} className="fil-purple-200" />
        </div>
        <Input
          id="userName"
          type="text"
          placeholder="     user name"
          name="username"
          className="py-0   shadow-[0_0_3px_grey]"
        />
        {data.errors?.username && (
          <p className="inputErrors">{data.errors.username[0]}</p>
        )}
      </div>

      {/* email */}
      <div className="grid gap-2 relative">
        {/* <Label htmlFor="email" className="text-[11px]">
          {t("labels.email")}
        </Label> */}
        <div className="text-2xl absolute top-1/2 -translate-1/2 left-4">
          {/* <Box size={16} className="fill-purple-200" /> */}
        </div>
        <Input
          type="email"
          placeholder={t("placeholder.email")}
          name="email"
          id="email"
          className=" shadow-[0_0_3px_grey]"
        />
        {data.errors?.email && (
          <p className="inputErrors">{data.errors.email[0]}</p>
        )}
      </div>
      <div className="grid gap-2 relative">
        {/* <Label htmlFor="email" className="text-[11px]">
          {t("labels.email")}
        </Label> */}
        <div className="text-2xl absolute top-1/2 -translate-1/2 left-4">
          <Phone size={16} className="fil-purple-200" />
        </div>
        <Input
          type="email"
          placeholder="     phone number"
          name="email"
          id="email"
          className=" shadow-[0_0_3px_grey]"
        />
        {data.errors?.email && (
          <p className="inputErrors">{data.errors.email[0]}</p>
        )}
      </div>
      {/* address */}
      <div className="grid gap-2 relative">
        {/* <Label htmlFor="userName" className="text-[11px]">
          {t("labels.name")}
        </Label> */}
        <div className="text-2xl absolute top-1/2 -translate-1/2 left-4">
          <LucideLocationEdit size={16} className="fil-purple-200" />
        </div>
        <Input
          id="userName"
          type="text"
          placeholder="     addres"
          name="username"
          className="py-0  shadow-[0_0_3px_grey]"
        />
        {data.errors?.username && (
          <p className="inputErrors">{data.errors.username[0]}</p>
        )}
      </div>
      {/* password */}
      <div className="grid gap-2 relative">
        {/* <Label htmlFor="password" className="text-[11px]">
          {t("labels.password")}
        </Label> */}
        <div className="text-2xl absolute top-1/2 -translate-1/2 left-4">
          <LockKeyhole size={16} className="fil-purple-200" />
        </div>
        <div className="w-full relative">
          <Input
            id="password"
            className="text-[11px]  shadow-[0_0_3px_grey] hover:outline-none hover:border-none   "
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
                <EyeOff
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
      <div className="grid gap-2 relative">
        {/* <Label htmlFor="confirmPassword" className="text-[11px]">
          {t("labels.confirm_password")}
        </Label> */}
        <div className="text-2xl absolute top-1/2 -translate-1/2 left-4">
          <LockKeyhole size={16} className="fil-purple-200" />
        </div>
        <div className="w-full relative">
          <Input
            id="confirmPassword"
            type={showPassword ? "text" : "password"}
            placeholder={t("placeholder.confirm_password")}
            name="confirm_password"
            className=" shadow-[0_0_3px_grey]"
          />
          {
            <div
              className={`absolute cursor-pointer ${locale == "en" ? "right-2" : "left-2"} top-1/2 -translate-y-1/2`}
            >
              {showPassword ? (
                <Eye onClick={() => setShowPassword(!showPassword)} size={15} />
              ) : (
                <EyeOff
                  className="text-[rgb(226,221,250)]"
                  onClick={() => setShowPassword(!showPassword)}
                  size={15}
                />
              )}
            </div>
          }
        </div>
      </div>

      <Button
        type="submit"
        className="bg-[rgb(58,43,135)] text-white py-5 rounded-3xl"
      >
        {t("btn_signup")}
      </Button>
    </form>
  );
}

export default SignupForm;
