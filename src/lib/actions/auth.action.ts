import { supabaseInfo } from "@/db/db.config";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

import z from "zod"

 const rigesterScama=z.object({
    username:z.string().min(3,),
    email:z.string().min(10,),
    password:z.string().min(8,),
    confirmPassword:z.string("koko")
 })
 
 export async function userRegister(_prevState:any,formData:FormData) {
    const regesterInfo=rigesterScama.safeParse({
        username:formData.get("username"),
        email:formData.get("email"),
        password:formData.get("password"),
        confirmPassword:formData.get("confirm_password")
    });
    if(!regesterInfo.success){
        return{
            state:false,
            message:"Validation error",
            errors:regesterInfo.error.flatten().fieldErrors,
        }
    }
    else{
        const authSupabase= await createClient();
        const {data,error}=   await supabaseInfo.auth.signUp({email:regesterInfo.data.email,password:regesterInfo.data.password,
        options:{
            data:{
                username:regesterInfo.data.username
            }
        }
     });
     if(error){
        return{

            state:false,
            message:error.message
         }
        }
        else{
            redirect('confirm_email') 
        }
        }
    
    return{
        state:false,
        message:""
    }
}