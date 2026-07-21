"use server";

import { fetchMutation } from "convex/nextjs";
import { api } from "./convex/_generated/api";
import { BannerCardsProps } from "./components/CreateBannerCard/createBannerCard";
import z from "zod";

export async function CreateBannerCard({
  title,
  desc,
  ButtonText,
  image,
}: z.infer<typeof BannerCardsProps>) {
  const uploadUrl = await fetchMutation(api.bannerCard.generateUploadUrl);
  const result = await fetch(uploadUrl, {
    method: "POST",
    headers: image ? { "Content-Type": image.type } : undefined,
    body: image,
  });

  const { storageId } = await result.json();

  const upload = fetchMutation(api.bannerCard.createBannerCard, {
    title: title,
    image: storageId,
    ButtonText: ButtonText,
    desc: desc,
  });
  console.log(upload);
}
