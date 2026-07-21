'use client'

import { useMutation } from "convex/react"
import { api } from "../../convex/_generated/api"

export default  function useCreateBannerCard(){
     const createBannerCardMutation=useMutation(api.bannerCard.createBannerCard);
     
}

