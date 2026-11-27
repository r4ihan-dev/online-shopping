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
import Image from "next/image";
import { User, User2, User2Icon, UserCheck } from "lucide-react";

function signUP() {
  const t = useTranslations("signup");
  return (
    <div className="w-full h-screen  relative">
      {/* background image */}
      <div className="w-full relative">
        <Image
          src={"/background/background.png"}
          alt="Background"
          height={1000}
          width={1000}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="grid items-center justify-center w-full grid-cols-2 absolute top-5 right-5">
        <Card className=" absolute top-14 right-42 w-[500px] shadow-[0_0_3px_grey] col-span-1 backdrop-blur-md bg-[rgb(34,34,55)] ">
          <CardHeader className="flex items-center justify-center flex-col">
            {/* icon */}
            <div className="w-10 h-10 shadow-[0_0_3px_white] rounded-full bg-[rgb(48,32,126)]">
              <User2Icon
                size={23}
                className="fill-white  mt-2 mx-auto border-amber-50"
              />
            </div>
            <CardTitle className="text-white">{t("title")}</CardTitle>
            <CardDescription className="text-[rgb(226,221,250)]">
              {t("descriotion")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SignupForm />
            <div className="flex items-center text-white text-xs    justify-center">
              <p>or continue with</p>
            </div>
            {/* continue with */}
            <div className="flex items-center justify-center gap-3">
              <div className="rounded-lg  px-2.5 w-12 h-9 border">
                <span className="text-[12px] font-medium"></span>
              </div>
              {/* <div className="rounded-full py-1.5 px-2.5 w-full border">
              <span className="text-[12px] font-medium">{t("instagram")}</span>
            </div> */}
              {/* <div className="rounded-full py-1.5 px-2.5 w-full border">
              <span className="text-[10px] ">{t("facebook")}</span>
            </div> */}
              {/* <div className="rounded-full py-1.5 px-2.5 w-full border">
              <span className="text-[12px] font-medium">{t("github")}</span>
            </div> */}
              {/* github */}
              <div className="rounded-lg  px-2.5 w-12 h-9 border">
                <span className="text-[12px] font-medium"></span>
              </div>
              {/* instagram */}
              <div className="rounded-lg  px-2.5 w-12 h-9 border">
                <span className="text-[12px] font-medium"></span>
              </div>
              {/* faceBook */}
              <div className="rounded-lg  px-2.5 w-12 h-9 border">
                <span className="text-[12px] font-medium"></span>
              </div>
            </div>
            {/* have an account */}
            <div className="w-full flex px-20 justify-between text-white items-center">
              <p>already have an account? </p>
              <Link
                href="/signin"
                className="font-bold underline text-[rgb(144,129,222)]"
              >
                Login
              </Link>
            </div>
          </CardContent>
        </Card>
        {/*  */}
        <div className="flex flex-col  mt-42 ml-62 col-span-1">
          <p className="text-white font-black text-5xl">Creat Your</p>
          <span className=" text-[rgb(100,43,234)] font-black text-5xl">
            Account
          </span>
          <p className="text-[rgb(215,200,250)] mt-7 ">
            Join our online shop and
          </p>
          <p className="text-[rgb(216,202,248)]  "> start shopping smart ✨</p>
        </div>
      </div>
    </div>
  );
}

export default signUP;
