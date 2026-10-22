"use client";
import { Button } from "@/components/ui/button";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";

import { useLocale, useTranslations } from "next-intl";
import React, { useActionState, useState } from "react";
import JalaliDatePicker from "./jalali-date-picker";
import EndDateShamsi from "./exp-Date-Jalali";
import { Textarea } from "@/components/ui/textarea";
import { addProduct } from "@/lib/actions/Product_actions";
import { srLatn } from "date-fns/locale";

function InsertProductForm() {
  const [ManDate, setManDate] = useState<any>();
  const [expDate, setExpDate] = useState<any>();
  const [typeProduct, setTypeProduct] = useState("");
  const [moreColor, setMoreColor] = useState(false);
  const t = useTranslations("dashbord.insertProduct");
  const locale = useLocale();
  // const validationMessages = t("ddashbor.insertProduct.errors");
  const [state, func, isPending] = useActionState(addProduct, {
    status: false,
    message: "",
    // validationMessageErrors: validationMessages,
  });
  return (
    <form action={func} className="w-full grid grid-cols-2 gap-4">
      {/* input name */}
      <div className="grid gap-2">
        <Label htmlFor="name" className="font-mono">
          {t("labels.name")}
        </Label>
        <Input
          type="text"
          id="name"
          name="name"
          placeholder={t("placeholder.name")}
        />
        {state.error?.name && (
          <p className="text-red-800 text-xs">{state.error.name}</p>
        )}
      </div>
      {/* input price */}
      <div className="relative grid gap-2 ">
        <Label htmlFor="price">{t("labels.price")}</Label>
        <Input
          type="number"
          name="price"
          id="price"
          placeholder={t("placeholder.price")}
        />
        <div
          className={`absolute ${locale === "en" ? "right-2" : "left-2"} top-1/2 pt-1 text-[10px] h-6 text-center dark:bg-[rgb(33,34,34)] bg-white`}
        >
          {locale == "en" ? "AFG" : "افغانی"}
        </div>
      </div>
      {/* input size*/}
      <div className="grid gap-2">
        <Label htmlFor="size">{t("labels.size")}</Label>
        <Input
          type="text"
          id="size"
          name="size"
          placeholder={t("placeholder.size")}
        />
        {state.error?.size && (
          <p className="inputErrors">{state.error.size[0]}</p>
        )}
      </div>
      {/* input brand */}
      <div className="grid gap-2">
        <Label htmlFor="brand">{t("labels.brand")}</Label>
        <Input
          type="text"
          id="brand"
          name="brand"
          placeholder={t("placeholder.brand")}
        />
        {state.error?.brand && (
          <p className="inputErrors">{state.error.brand[0]}</p>
        )}
      </div>
      {/* input qty */}
      <div className="grid gap-2">
        <Label htmlFor="qty">{t("labels.qty")}</Label>
        <Input
          type="number"
          id="qty"
          name="qty"
          placeholder={t("placeholder.qty")}
        />
        {state.error?.qty && (
          <p className="inputErrors">{state.error.qty[0]}</p>
        )}
      </div>

      {/* alert_qty */}
      <div className="grid gap-2">
        <Label htmlFor="alert_qty">{t("labels.alert_qty")}</Label>
        <Input
          type="number"
          id="alert_qty"
          name="alert_qty"
          placeholder={t("placeholder.alert_qty")}
        />
        {state.error?.alert_qty && (
          <p className="inputErrors">{state.error.alert_qty[0]}</p>
        )}
      </div>

      {/* fron image */}
      <div className="grid gap-2">
        <Label htmlFor="front_image">{t("labels.front_image")}</Label>
        <Input
          type="file"
          accept="image/*"
          id="front_image"
          name="front_image"
        />
        {state.error?.font_image && (
          <p className="text-red-700 text-xs">{state.error.font_image[0]}</p>
        )}
      </div>
      {/* back image */}
      <div className="grid gap-2">
        <Label htmlFor="back_image">{t("labels.back_image")}</Label>
        <Input type="file" accept="image/*" id="back_image" name="back_image" />
        {state.error?.back_image && (
          <p className="inputErrors">{state.error.back_image[0]}</p>
        )}
      </div>
      {/* input type */}
      <div>
        <label htmlFor="">{t("labels.type")}</label>
        <Select
          name="product_type"
          value={typeProduct}
          onValueChange={setTypeProduct}
        >
          <SelectTrigger className="w-full">Select Type</SelectTrigger>
          <SelectContent>
            <SelectItem value="clothe">
              {t("labels.product_type.cloth")}
            </SelectItem>
            <SelectItem value="shoes">
              {t("labels.product_type.shoes")}
            </SelectItem>
            <SelectItem value="cosmiticItem">
              {t("labels.product_type.cosmatic_Items")}
            </SelectItem>
          </SelectContent>
        </Select>
        {state.error?.product_type && (
          <p className="inputErrors">state.error.product_type[0]</p>
        )}
      </div>
      {/* man_date */}
      <div
        className={`${typeProduct == "cosmiticItem" ? "blovk" : "hidden"} w-full`}
      >
        <Label>{t("labels.man_date")}</Label>

        <JalaliDatePicker manDate={ManDate} setManDate={setManDate} />
        <Input
          type="text"
          name="man_date"
          value={ManDate ? ManDate.format("YYYY/MM/DD") : ""}
          onChange={() => setManDate(ManDate)}
          className="hidden"
        />
        {state.error?.man_date && (
          <p className="inputErrors">{state.error.man_date[0]}</p>
        )}
      </div>
      {/* exp_date */}
      <div
        className={`${typeProduct == "cosmiticItem" ? "block" : "hidden"} w-full `}
      >
        <Label>{t("labels.exp_date")}</Label>
        <EndDateShamsi expDate={expDate} setExpDate={setManDate} />
        <Input
          name="exp_date"
          type="text"
          value={expDate ? expDate.format("YYYY/MM/DD") : ""}
          onChange={() => setExpDate(expDate)}
          className="hidden"
        />
        {state.error?.exp_date && (
          <p className="inputErrors">{state.error.exp_date[0]}</p>
        )}
      </div>

      {/* labels colors */}
      <div className="flex-wrap grid-cols-1 flex gap-5  items-center">
        {/* brown */}
        <div className="flex gap-1 items-center">
          <div className="flex gap-1">
            <div className="w-4 h-4 bg-amber-900 rounded-full"></div>
            <Label htmlFor="brown">{t("labels.color.brown")}</Label>
          </div>
          <Checkbox name="color" value="brown" />
        </div>
        {/* purple */}
        <div className="flex gap-1 items-center">
          <div className="flex gap-1">
            <div className="w-4 h-4 flex  bg-purple-800 rounded-full"></div>
            <Label htmlFor="purple">{t("labels.color.purple")}</Label>
          </div>
          <Checkbox name="color" value="purple" />
        </div>

        {/* green */}
        <div className="flex gap-1 items-center">
          <div className="flex gap-1">
            <div className="w-4 h-4 bg-green-600 rounded-full"></div>
            <Label htmlFor="green">{t("labels.color.green")}</Label>
          </div>
          <Checkbox name="color" value="green" />
        </div>
        {/* red */}
        <div className="flex gap-1 items-center">
          <div className="flex gap-1">
            <div className="w-4 h-4 bg-red-600 rounded-full"></div>
            <Label htmlFor="red">{t("labels.color.red")}</Label>
          </div>
          <Checkbox name="color" value="red" />
        </div>
        {/* blue */}
        <div className={`${moreColor ? "flex" : "hidden"} gap-1 items-center`}>
          <div className="flex gap-1">
            <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
            <Label htmlFor="blue">{t("labels.color.blue")}</Label>
          </div>
          <Checkbox name="color" value="blue" />
        </div>
        {/* yellow */}
        <div className={`${moreColor ? "flex" : "hidden"} gap-1 items-center`}>
          <div className="flex gap-1">
            <div className="w-4 h-4 bg-yellow-600 rounded-full"></div>
            <Label htmlFor="yellow">{t("labels.color.yellow")}</Label>
          </div>
          <Checkbox name="color" value="yellow" />
        </div>
        {/* pink */}
        <div className={`${moreColor ? "flex" : "hidden"} gap-1 items-center`}>
          <div className="flex gap-1">
            <div className="w-4 h-4 bg-pink-600 rounded-full"></div>
            <Label htmlFor="pink">{t("labels.color.pink")}</Label>
          </div>
          <Checkbox name="color" value="pink" />
        </div>
        {/* white */}
        <div className={`${moreColor ? "flex" : "hidden"} gap-1 items-center`}>
          <div className="flex gap-1">
            <div className="w-4 h-4 border bg-white rounded-full"></div>
            <Label htmlFor="white">{t("labels.color.white")}</Label>
          </div>
          <Checkbox name="color" value="white" />
        </div>
        {/* cyan */}
        <div className={`${moreColor ? "flex" : "hidden"} gap-1 items-center`}>
          <div className="flex gap-1">
            <div className="w-4 h-4 bg-cyan-600 rounded-full"></div>
            <Label htmlFor="cyan">{t("labels.color.cyan")}</Label>
          </div>
          <Checkbox name="color" value="cyan" />
        </div>
        {/* gray */}
        <div className={`${moreColor ? "flex" : "hidden"} gap-1 items-center`}>
          <div className="flex gap-1">
            <div className="w-4 h-4 bg-gray-600 rounded-full"></div>
            <Label htmlFor="gray">{t("labels.color.gray")}</Label>
          </div>
          <Checkbox name="color" value="gray" />
        </div>
        {/* black */}
        <div className={`${moreColor ? "flex" : "hidden"}  gap-1 items-center`}>
          <div className="flex gap-1">
            <div className="w-4 h-4 bg-black rounded-full"></div>
            <Label htmlFor="black">{t("labels.color.black")}</Label>
          </div>
          <Checkbox name="color" value="black" />
        </div>
        {/* orange */}
        <div className={`${moreColor ? "flex" : "hidden"} gap-1 items-center`}>
          <div className="flex gap-1">
            <div className="w-4 h-4 bg-orange-600 rounded-full"></div>
            <Label htmlFor="orange">{t("labels.color.orange")}</Label>
          </div>
          <Checkbox name="color" value="orange" />
        </div>

        <Button onClick={() => setMoreColor(!moreColor)}>
          {moreColor ? "نمایش کمتر" : "نمایش بیشتر"}
        </Button>
        {state.error?.color && (
          <p className="inputErrors">{state.error.color[0]}</p>
        )}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="description">{t("labels.description")}</Label>
        <Textarea
          className="w-full h-28 resize-none"
          placeholder={t("placeholder.description")}
        />
        <Input className="hidden" name="description" />
        {state.error?.description && (
          <p className="inputErrors">{state.error.description[0]}</p>
        )}
      </div>

      <Button type="submit">{t("labels.save_btn")}</Button>
    </form>
  );
}

export default InsertProductForm;
