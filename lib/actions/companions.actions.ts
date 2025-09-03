"use server" ;
import { auth } from "@clerk/nextjs/server"
import { supabaseCreateClient } from "../supabase";



export const createCompanion = async (formdata: CreateCompanion) => {
    const {userId: author} = await auth() ;
    const supabase = supabaseCreateClient() ;

    const {data , error} = await supabase.from('saas_app').insert({...formdata , author}).select() ;
    if (error || !data) throw new Error(error?.message || "failed to create a companion") ;

    return data[0] ;
}