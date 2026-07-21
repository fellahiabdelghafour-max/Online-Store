'use server'

import { fetchMutation } from "convex/nextjs"
import { api } from "./convex/_generated/api"
import {z} from 'zod'
export const BannerCardsProps=z.object({
    title:z.string(),
    desc:z.string(),
    ButtonText:z.string(),
    image:z.file()
})
export async function CreateBannerCard({title,desc,ButtonText,image}:z.infer<typeof BannerCardsProps>){
    const uploadUrl= await fetchMutation(api.bannerCard.generateUploadUrl);
    const result = await fetch(uploadUrl,{
        method:"POST",
        headers:{'Content-Type':image.type},
        body:image
    })

    const {storageId}= await result.json();
     
   const upload= fetchMutation(api.bannerCard.createBannerCard,{
                title:title,
                image:storageId,
                ButtonText:ButtonText,
                desc:desc,
            })
    console.log(upload);
}