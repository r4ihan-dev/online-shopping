
import {file, refine, z} from "zod";


export function addProduct(prevState:any,formData:FormData){
    const formValidateSchema=z.object({
    name:z.string().min(3,prevState.validationMessageErrors.name),
    price:z.number().positive(prevState.validationMessageErrors.price_posirive),
    size:z.string(prevState.validationMessageErrors.size),
    color:z.array(z.string()).min(1,prevState.validationMessageErrors.color_min),
    brand:z.string(prevState.validationMessageErrors.brand),
    qty:z.number().positive(prevState.validationMessageErrors.qty), 
    alert_qty:z.number().positive(prevState.validationMessageErrors.alert_qty),
    font_image:z.instanceof(File,{message:"Image is requared"}).refine((File)=>["PNG,JPG,JPEG,GIF,WEBP"]),
    back_image:z.instanceof(File,{message:"Image is requared"}).refine((File)=>["PNG,JPG,JPEG,GIF,WEBP"]),

    description:z.string().min(10,prevState.validationMessageErrors.description)
})
const validationChecker=formValidateSchema.safeParse({
   name:formData.get("name"),
   price:Number(formData.get("price")),
   size:formData.get("size"),
   brand:formData.get("brand"),
   color:formData.getAll("color"),
   qty:formData.get("qty"),
   alert_qty:formData.get("alert_qty"),
   description:formData.get("description"),
   front_image:formData.get("front image"),
   back_image:formData.get("back_image")
})
if(!validationChecker.success){
return{
    status:false, 
    message:"Validation Error",
    validationMessageErrors:"",
    error:validationChecker.error.flatten().fieldErrors
}
    
}

    return{
    status:true,
    message:"",
    validationMessageErrors:"",
}
}