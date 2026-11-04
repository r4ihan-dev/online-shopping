"use server"
import { supabaseInfo } from "@/db/db.config";
import { getTranslations } from "next-intl/server";
import {date, file, refine, z} from "zod";

const imageFormat=["PNG,JPG,JPEG,GIF,WEBP"]
export async function addProduct(_prevState:any,formData:FormData){
    const t =await getTranslations("dashbord.insertProduct.errors")
    const formValidateSchema=z.object({
    name:z.string().min(3,t("name_min")),
    price:z.coerce.number().positive(t("price_positive")),
    size:z.string(t("size")),
    color:z.array(z.string()).min(1,t("color_min")),
    brand:z.string().min(3,t("brand_min")),
    qty:z.number().positive(t("qty")), 
    alert_qty:z.number().positive(t("alert_qty")),
    front_image:z.instanceof(File,{message:t("front_image")}).refine((file)=>imageFormat.includes(file.type),t("image_type")),
    back_image:z.instanceof(File,{message:t("back_image")}).refine((file)=>imageFormat.includes(file.type),t("image_type")),
    description:z.string().min(10,t("description")),
    product_type:z.string(),
    man_date:z.string().nullable(),
    exp_date:z.string().nullable(),
}).refine((value)=>value.man_date && value.exp_date ? value.man_date < value.exp_date:true)
// const dateValidate=z.object({
//     man_Date:z.string(), 
//     exp_date:z.string()
// }).refine((value)=>value.man_Date<value.exp_date,t("manDate_error"))
// const allValidationSchema=formValidateSchema.and(dateValidate)
const formInfo=formValidateSchema.safeParse({
   name:formData.get("name"),
   price:Number(formData.get("price")),
   size:formData.get("size"), 
   brand:formData.get("brand"),
   color:formData.getAll("color"),
   qty:formData.get("qty"),
   alert_qty:formData.get("alert_qty"),
   description:formData.get("description"),
   front_image:formData.get("front image") as File,
   back_image:formData.get("back_image") as File,
   man_date:formData.get("man_date"),
   exp_date:formData.get("exp_date"),
   product_type:formData.get("product_type")
})
if(!formInfo.success){
return{
    status:false, 
    message:"Validation Error",
    // validationMessageErrors:"",
    // (error) it revers the error (flatten) it change error the string and reverse text in arrey todarto (fieldError) it show error under the own fild 
    error:formInfo.error.flatten().fieldErrors
};  
}
else{
    // the func from get the data from data base and in func from ba enwan argument it get the name of table from data base , the func insert() it insert the data and the func select it read and revers/بازگشتthe data
//  const {data,error}= await  supabaseInfo.from("products").insert({formInfo}).select();
// if(error){
//     console.log(error);
// }
// else{
//     console.log(data)
// }
// در اینجا عکس را از داخل  استوریج گرفته و ذخیره میکنیم

// 1.برای اینکه عکس ها گرفتع و ذخیره شود اول باید یک مسیر برایش ساختع شود
// (
// new Date()=> برای عکس توسط تاریخ جدید مسیر ایجاد کردیم 
// const frontImagePathh=`${new Date()} - ${formInfo.data.front_image.name}`;
// )
// (
// Date.now =>  برای عکس توسط تاریخ یک مسیر ایجاد کردیک که مسیر عکس تاریخ همان لحظه را بگیرد
// const backImmage=`${Date.now}-${formInfo.data.back_image.name}`;
// )
// crypto.randomUUID()=> برای عکس یک مسیر اعداد تصادفی ایجاد میکنه  مسیر هر عکس منحصر به فرد میباشد
// .name=> نام عکس را میگیرد
const frontImagePath =`${crypto.randomUUID()} - formInfo.data.front_image.name`;
const backImagePath = `${crypto.randomUUID()} - formInfo.data.back_iamage.name`;
// مرحله اول تمام شد برای عکس مسیر ساخته شد
// 2.اینجا عکس را در داخل استوریج اضافه می کنیم
// {data:frontImageURL,error:frontError}اینجا دیستکچر کده همه معلومات را گرفتیم
// data= اشاره به یو آر ایل عکس میکنه  مسیر عکس را میدهد
// data:frontImageURL=تایپ دیتا  را خودمان مشخص میکنیم  به صورت دستی
// error=ایرور را بازگشت میدهد  اگر کدام ایرور موجود بودو
//  در وقت اضافه کردن عکس شاید ایرور داشته باشد
const {data:frontImageURL,error:frontImageError} = await supabaseInfo.storage.from("image_products").upload(frontImagePath,formInfo.data.front_image);
// upload=دو آرگیومنت میگیرد 1:مسیر عکس 2::خود عکس را میگیرد
const {data:backImageURL,error:backImageError} = await supabaseInfo.storage.from("image_products").upload(backImagePath,formInfo.data.back_image);
// در اینجا اگر که ایرور موجود نبود  مسیر/url
//  عکس را میگیریم در داخل table ذخیره میکنیم
 if(!frontImageError && !backImageError){
const frontURL = await supabaseInfo.storage.from("image_products").getPublicUrl(frontImageURL.path);
const backURL = await supabaseInfo.storage.from("image_products").getPublicUrl(backImageURL.path);
// در اینجا همه معلومات را ذخیره میکنیم  
const {data,error}= await supabaseInfo.from("products").insert({...formInfo.data,back_image:backURL,front_image:frontURL}).select();
}

    return{
    status:true,
    message:"",
    // validationMessageErrors:"",
}
}
}