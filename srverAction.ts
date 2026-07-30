"use server";

import { fetchMutation } from "convex/nextjs";
import { api } from "./convex/_generated/api";
import { BannerCardsProps } from "./components/BannerCard/CreateBannerCard/createBannerCard";
import {ProductProps} from './components/Products/CreateProduct/createProduct'
import z from "zod";
import { Id } from "./convex/_generated/dataModel";

export async function CreateBannerCard({
  title,
  desc,
  ButtonText,
  image,
  distination,
}: z.infer<typeof BannerCardsProps>) {
  const uploadUrl = await fetchMutation(
    api.Functions.bannerCard.generateUploadUrl,
  );
  const result = await fetch(uploadUrl, {
    method: "POST",
    headers: image ? { "Content-Type": image.type } : undefined,
    body: image,
  });

  const { storageId } = await result.json();

  await fetchMutation(api.Functions.bannerCard.createBannerCard, {
    title: title,
    image: storageId,
    ButtonText: ButtonText,
    desc: desc,
    distination: distination,
  });
}

export async function EditeBannerCard({
  title,
  desc,
  ButtonText,
  image,
  id,
  distination,
}: z.infer<typeof BannerCardsProps> & { id: Id<"bannerCard"> }) {
  const uploadUrl = await fetchMutation(
    api.Functions.bannerCard.generateUploadUrl,
  );
  const result = await fetch(uploadUrl, {
    method: "POST",
    headers: image ? { "Content-Type": image.type } : undefined,
    body: image,
  });
  const { storageId } = await result.json();
  await fetchMutation(api.Functions.bannerCard.editeBannerCardById, {
    id: id,
    title: title,
    desc: desc,
    ButtonText: ButtonText,
    image: storageId,
    distination: distination,
  });
}

export async function EditeCategory({
  image,
  id,
  description,
}: {
  image: File;
  id: Id<"Category">;
  description: string;
}) {
  const uploadUrl = await fetchMutation(
    api.Functions.bannerCard.generateUploadUrl,
  );

  const result = await fetch(uploadUrl, {
    method: "POST",
    headers: { "Content-Type": image.type },
    body: image,
  });

  const { storageId } = await result.json();

  await fetchMutation(api.Functions.category.editeCategory, {
    id,
    image: storageId,
    description,
  });
}

export async function CreateProducte({image,name,description,price,discount,amount,Category,brand,oldPrice,sold,type}: z.infer<typeof ProductProps>) {
    const uploadUrl= await fetchMutation(api.Functions.bannerCard.generateUploadUrl);

    const result = await fetch(uploadUrl,{
        method:'POST',
        headers: image ? {'Content-Type': image.type} : undefined,
        body:image,
    });

    const {storageId}= await result.json();

    await fetchMutation(api.Functions.product.generateProducte,{ 
        name,
        amount,
        description,
        price,
        category:Category,
        discount,
        brand,
        image:storageId,
        oldPrice,
        sold,
        type
    });
}

export async function EditeProducte({
  image,
  name,
  description,
  price,
  discount,
  amount,
  Category,
  brand,
  id,
  sold,
  oldPrice,
  type
}: z.infer<typeof ProductProps> & { id: Id<'Product'> }) {
    if(!image){
        const NewProducte = await fetchMutation(api.Functions.product.editeProduct, {
            id,
            name,
            amount,
            description,
            price,
            category:Category,
            discount,
            brand,
            image:undefined,
            sold,
            oldPrice,
            type
        });

        return NewProducte;
    }

    const uploadUrl= await fetchMutation(api.Functions.bannerCard.generateUploadUrl);

    const result = await fetch(uploadUrl,{
        method:'POST',
        headers: image ? {'Content-Type': image.type} : undefined,
        body:image,
    });

    const {storageId}= await result.json();

    const NewProducte=await fetchMutation(api.Functions.product.generateProducte,{
        name,
        amount,
        description,
        price,
        category:Category,
        discount,
        brand,
        image:storageId,
        oldPrice,
        sold, 
        type
    });

    return NewProducte;
}
