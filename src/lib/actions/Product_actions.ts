"use server"
import { getTranslations } from "next-intl/server";
import {file, refine, z} from "zod";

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
    font_image:z.instanceof(File,{message:t("front_image")}).refine((file)=>imageFormat.includes(file.type),t("image_type")),
    back_image:z.instanceof(File,{message:t("back_image")}).refine((file)=>imageFormat.includes(file.type),t("image_type")),
    description:z.string().min(10,t("description")),
    product_type:z.string(),
    man_date:z.string(),
    exp_date:z.string()
}).refine((value)=>value.man_date<value.exp_date)
// const dateValidate=z.object({
//     man_Date:z.string(), 
//     exp_date:z.string()
// }).refine((value)=>value.man_Date<value.exp_date,t("manDate_error"))
// const allValidationSchema=formValidateSchema.and(dateValidate)
const validationChecker=formValidateSchema.safeParse({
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
if(!validationChecker.success){
return{
    status:false, 
    message:"Validation Error",
    // validationMessageErrors:"",
    error:validationChecker.error.flatten().fieldErrors
}
    
}

    return{
    status:true,
    message:"",
    // validationMessageErrors:"",
}
}