import { supabaseInfo } from "@/db/db.config";

import { redirect } from "next/navigation";

import z, { email } from "zod"


import { error } from "console";
import { createClient } from "./server";



 const rigesterScama=z.object({
    username:z.string().min(3,),
    email:z.string().min(10,),
    password:z.string().min(8,),
    confirmPassword:z.string()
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
        const authSupabase= await createClient()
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
            redirect('/signup/confirm_email') 
        }
        }
    
    return{
        state:false,
        message:""
    }
};

const sinInSchama=z.object({
    email:z.string().min(10,""),
    password:z.string().min(8,"")
})
export async function rigesterSinInRigester(_prevState:any,formData:FormData){
    const sinInInfo =sinInSchama.safeParse({
        email:formData.get("email"),
        password:formData.get("password")
    });
    if(!sinInInfo.success){
        return{
            state:false,
            message:"sinIn validation error",
            errors:sinInInfo.error.flatten().fieldErrors
        }
    }else{
        const supabaseSinIn = await createClient()
        const {data,error}= await supabaseInfo.auth.signInWithPassword({email:sinInInfo.data.email,password:sinInInfo.data.password})


        if(error){
            return{
                state:false,
                message:error.message,
            }
        }else{
            redirect("/dassbord")
            return{
                state:true,
                massage:""
            }
        }

    }
 
    return{
        state:false,
        message:""
    }
}