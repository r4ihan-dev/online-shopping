
import {z} from "zod";
const formValidateSchema=z.object({
    name:z.string().min(3,"the name of product should not be smaller then 3 carecters"),
    price:z.number().positive("price should be positive number"),
    size:z.string(),
    color:z.array(z.string()).min(1,"حداقل یک رنگ انتخابشود"),
    // brand:
    // qty:, 
    // alert_qty:
    // font_image:
    // back_image:
    // description:



})

export function addProduct(prevState:unknown,formData:FormData){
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
    error:validationChecker.error.flatten().fieldErrors
}
    
}

    return{
    status:true,
    message:""
}
}