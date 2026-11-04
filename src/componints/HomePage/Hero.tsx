import { Button } from "@/components/ui/button";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";
import { en } from "zod/v4/locales";

function Hero() {
  const locale = useLocale();
  const t = useTranslations("homePage");
  return (
    <div className="w-full items-center justify-center mx-auto max-w-6xl grid grid-cols-2 ">
      {/* image card */}
      <div className="   col-span-1 items-center ">
        <Image
          className="h-screen  pr-24  "
          // src={"/images/images1.jpg"}
          src={"/images/raihana.png"}
          alt="this is hero section"
          height={1000}
          width={1000}
        />
      </div>
      {/* card text */}
      <div className="mt-18 col-span-1 space-y-3.5 ">
        <h1 className="text-7xl font-bold text-[rgb(8,54,118)]">
          {t("hero.title")}
        </h1>
        <p className=" text-xs hover:text-[rgb(8,54,118)] mt-8">
          {t("hero.description")}
        </p>
        <div className="flex gap-5 mt-6">
          <Button className="dark:text-white bg-[rgb(8,54,118)] hover:bg-[rgb(159,189,231)] hover:text-[rgb(8,54,118)] hover:border-1 hover:font-bold hover:border-[rgb(8,54,118)]">
            {t("hero.btn-explore")}
          </Button>
          <Button className="px-7  dark:text-white  hover:bg-transparent bg-[rgb(8,54,118)] hover:bg-[rgb(159,189,231)] hover:text-[rgb(8,54,118)] hover:border-1 hover:font-bold hover:border-[rgb(8,54,118)] transition-colors duration-300">
            {t("hero.btn-join")}
          </Button>
        </div>
      </div>
      {/* <div className="grid-cols-1 ml-24 mt-14 "></div> */}
    </div>
  );
}

export default Hero;
