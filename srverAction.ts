"use server";

import { fetchMutation } from "convex/nextjs";
import { api } from "./convex/_generated/api";
import { BannerCardsProps } from "./components/BannerCard/CreateBannerCard/createBannerCard";
import z from "zod";
import { Id } from "./convex/_generated/dataModel";

export async function CreateBannerCard({
  title,
  desc,
  ButtonText,
  image,
  distination
}: z.infer<typeof BannerCardsProps>) {
  const uploadUrl = await fetchMutation(api.bannerCard.generateUploadUrl);
  const result = await fetch(uploadUrl, {
    method: "POST",
    headers: image ? { "Content-Type": image.type } : undefined,
    body: image,
  });

  const { storageId } = await result.json();

  await fetchMutation(api.bannerCard.createBannerCard, {
    title: title,
    image: storageId,
    ButtonText: ButtonText,
    desc: desc,
    distination:distination
  });
}

export async function EditeBannerCard({
  title,
  desc,
  ButtonText,
  image,
  id,
  distination
}: z.infer<typeof BannerCardsProps> & { id: Id<"bannerCard"> }) {
  const uploadUrl = await fetchMutation(api.bannerCard.generateUploadUrl);
  const result = await fetch(uploadUrl, {
    method: "POST",
    headers: image ? { "Content-Type": image.type } : undefined,
    body: image,
  });
  const {storageId}= await result.json();
  await fetchMutation(api.bannerCard.editeBannerCardById,{
    id:id,
    title:title,
    desc:desc,
    ButtonText:ButtonText,
    image:storageId,
    distination:distination
  })

}