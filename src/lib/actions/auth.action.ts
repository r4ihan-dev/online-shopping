import z from "zod"

 const rigesterScama=z.object({
    username:z.string().min(3,),
    email:z.string().min(10,),
    password:z.string().min(8,),
    confirmPassword:z.string("koko")
 })
 
 export async function userRegister(_prevState:any,formData:FormData) {
    const data=rigesterScama.safeParse({
        username:formData.get("username"),
        email:formData.get("email"),
        password:formData.get("password"),
        confirmPassword:formData.get("confirm_password")
    });
    if(!data.success){
        return{
            state:false,
            message:"Validation error",
            errors:data.error.flatten().fieldErrors,
        }
    }
    
    return{
        state:false,
        message:""
    }
}