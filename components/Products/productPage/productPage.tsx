"use client";
import { useMutation, usePaginatedQuery, useQuery } from "convex/react";
import { Id } from "../../../convex/_generated/dataModel";
import { api } from "../../../convex/_generated/api";
import { Box, Button, Card, Stack, Typography } from "@mui/material";
import Image from "next/image";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import SyncAltIcon from "@mui/icons-material/SyncAlt";
import GppGoodOutlinedIcon from "@mui/icons-material/GppGoodOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useState } from "react";
import ProductCard from "../ProductCards/ProductCards";
import DeleteProducte from "../DeleteProduct/deleteProduct";
import EditeProducteDialog from "../EditeProduct/editeProduct";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import { useProductContext } from "../../../cotext/product_context";
import { authClient } from "../../../lib/auth-client";
import { useToastContext } from "../../../cotext/snack-bar-context";

const icon_desc = [
  { name: LocalShippingOutlinedIcon, desc: "Free Shipping" },
  { name: GppGoodOutlinedIcon, desc: "2 Year Warranty" },
  { name: SyncAltIcon, desc: "30 Day Returns" },
];

export default function ProductPageComponent({ id }: { id: Id<"Product"> }) {
  const { data } = authClient.useSession();
  const ToastContext = useToastContext();
  const Product = useQuery(api.Functions.product.getProductById, { id });
  const ProductContext = useProductContext();
  const RelatedProducts = usePaginatedQuery(
    api.Functions.product.getProducts,
    {
      brand: Product?.brand,
      sort: "desc",
      minP: ProductContext?.price.min,
      maxP: ProductContext?.price.max,
    },
    { initialNumItems: 8 },
  );
  const [counter, setCounter] = useState(1);
  const [open, setOpen] = useState<"edite" | "create" | "delete" | null>(null);
  const [Id, setId] = useState<Id<"Product"> | undefined>(undefined);
  const ProductFav = useQuery(api.Functions.Fav.getFavProductById, { id: id });

  const createFavProductMutation = useMutation(
    api.Functions.Fav.addProductToFav,
  );
  const deleteFavProductMutation = useMutation(
    api.Functions.Fav.deleteFavProduct,
  );

  function createORdeleteFavProduct() {
    if (!ProductFav) {
      const UserId = data?.user.id;
      if (!UserId) return;
      createFavProductMutation({ UserId: UserId, ProductId: id });
    } else {
      if (!data) return;
      deleteFavProductMutation({ id: ProductFav._id });
    }
  }

  const addProductToCartMutation = useMutation(
    api.Functions.cart.addProductToCart,
  );

  const updateProductAmountMutation = useMutation(
    api.Functions.cart.updateCartProductQuantity,
  );
  const ProductExist = useQuery(api.Functions.cart.getProductCartById, {
    id: id,
  });

  if (!ToastContext) return;
  const { setOpenT, setTypeM, setMessage } = ToastContext;

  function AddNewProductToCart() {
    if (!data) {
      setMessage("please sign in first");
      setTypeM("error");
      setOpenT(true);
      return;
    }
    if (Product && Product?.amount < counter) {
      setMessage("this quantity is not avilable");
      setTypeM("error");
      setOpenT(true);
      return;
    }
    if (!Product || !data || Product.amount < counter) return;
    try {
      const UserId = data?.user.id;
      if (ProductExist) {
        const newQuantity = ProductExist.quantity + counter;
        updateProductAmountMutation({
          id: ProductExist._id,
          quantity: newQuantity,
        });
      } else {
        addProductToCartMutation({
          UserId: UserId,
          ProductId: id,
          quantity: counter,
        });
      }
      setCounter(1);
      setMessage("Success");
      setTypeM("success");
      setOpenT(true);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : typeof error === "string"
            ? error
            : "Un expected Error";
      setMessage(message);
      setTypeM("error");
      setOpenT(true);
    }
  }
  if (!Product?.image) return;
  return (
    <Box sx={{ width: "100%", px: { xs: 2, md: 4 }, py: 2 }}>
      <Box
        sx={{
          width: "100%",
          minHeight: { xs: "100vh", sm: "100vh", md: "70vh" },
          maxHeight: { xs: "120vh", sm: "120vh", md: "70vh" },
          bgcolor: "background.default",
          mt: 20,
          display: "flex",
          flexDirection: { xs: "column", sm: "column", md: "row" },
          justifyContent: "center",
          alignItems: { xs: "center", sm: "center", md: "flex-start" },
          gap: 5,
          pb: 0,
          position: "relative",
        }}
      >
        <EditeProducteDialog
          open={open}
          setOpen={setOpen}
          id={Id}
          setId={setId}
        />
        <DeleteProducte open={open} setOpen={setOpen} id={Id} />
        <Box
          sx={{
            width: { xs: 0, md: 110 },
            height: { xs: 0, md: 130 },
            position: "relative",
            border: "1px solid #ffffff",
            boxShadow: "0px 0px 10px 3px #1f6dff",
            display: { xs: "none", md: "block" },
            overflow: "hidden",
            borderRadius: 2,
          }}
        >
          <Image
            src={Product.image}
            alt="Product image"
            fill
            sizes="110px"
            style={{ objectFit: "contain", objectPosition: "center" }}
          />
        </Box>
        <Box
          sx={{
            width: { xs: "100%", sm: "90%", md: 700 },
            maxWidth: { xs: 420, sm: 560, md: 700 },
            aspectRatio: "1 / 1",
            position: "relative",
            justifySelf: "center",
            alignSelf: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "background.paper",
            borderRadius: 3,
            overflow: "hidden",
            p: { xs: 1.5, sm: 2 },
          }}
        >
          <Image
            src={Product.image}
            alt={Product.name || "Product image"}
            fill
            sizes="(max-width: 900px) 100vw, 700px"
            style={{ objectFit: "contain", objectPosition: "center" }}
            priority
          />
        </Box>

        <Stack
          sx={{
            justifyContent: "flex-start",
            height: "100vh",
            width: { xs: "100%", sm: "100%", md: "50%" },
          }}
          spacing={1}
        >
          <Typography
            sx={{
              color: "text.disabled",
              fontSize: { xm: "15px", sm: "15px", md: "25px" },
              fontWeight: 700,
            }}
          >
            {Product.brand}
          </Typography>
          <Typography
            sx={{
              fontSize: { xm: "25px", sm: "25px", md: "35px" },
              fontWeight: 900,
            }}
          >
            {Product.name}
          </Typography>
          <Stack direction={"row"} spacing={2} sx={{ alignItems: "flex-end" }}>
            <Typography sx={{ fontSize: "30px", fontWeight: 900 }}>
              {Product.price}DA
            </Typography>
            {Product.oldPrice && Product.oldPrice > 0 ? (
              <Typography
                sx={{
                  color: "text.disabled",
                  textDecoration: "line-through 2px",
                  fontSize: { xm: "10px", sm: "10px", md: "20px" },
                  fontWeight: 700,
                }}
              >
                {Product.oldPrice}DA
              </Typography>
            ) : null}
          </Stack>

          <Typography
            sx={{
              fontSize: { xm: "17px", sm: "17px", md: "27px" },
              fontWeight: 700,
            }}
          >
            {Product.description}
          </Typography>
          <Box>
            {Product.amount === 0 ? (
              <Typography
                sx={{
                  color: "error.main",
                  fontSize: { xm: "15px", sm: "15px", md: "20px" },
                }}
              >
                This product is currently unavailable.
              </Typography>
            ) : (
              <Stack
                direction={"row"}
                spacing={1}
                sx={{
                  borderBottom: "1px #adadad solid",
                  borderTop: "1px #adadad solid",
                  p: 5,
                  mt: 4,
                  mb: 4,
                }}
              >
                <Typography sx={{ fontSize: "20px", fontWeight: 700 }}>
                  Quantity
                </Typography>
                <Stack
                  direction={"row"}
                  spacing={1}
                  sx={{
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: "background.paper",
                    borderRadius: "13px",
                  }}
                >
                  <Button
                    sx={{ color: "text.primary" }}
                    onClick={() => {
                      if (counter > 1) {
                        setCounter(counter - 1);
                      }
                    }}
                  >
                    <RemoveIcon />
                  </Button>
                  <Typography>{counter}</Typography>
                  <Button
                    sx={{ color: "text.primary" }}
                    onClick={() => {
                      if (counter < Product.amount) {
                        setCounter(counter + 1);
                      }
                    }}
                  >
                    <AddIcon />
                  </Button>
                </Stack>
                <Typography
                  sx={{
                    fontSize: { xm: "15px", sm: "15px", md: "20px" },
                    fontWeight: 700,
                    color: "text.disabled",
                  }}
                >
                  {Product.amount}Available{" "}
                </Typography>
              </Stack>
            )}
          </Box>
          <Box>
            <Stack direction={"row"} sx={{ width: "100%", mb: 4 }} spacing={1}>
              <Button
                onClick={AddNewProductToCart}
                sx={{ width: "80%", height: "60px" }}
                color="primary"
                variant="contained"
              >
                Add to Cart
                <ShoppingCartOutlinedIcon />
              </Button>
              <Button
                disabled={data ? false : true}
                color={ProductFav && data ? "error" : "secondary"}
                variant={ProductFav && data ? "contained" : "text"}
                onClick={createORdeleteFavProduct}
                sx={{
                  border: "solid 0.5px",
                  color: ProductFav && data ? "" : "text.primary",
                  fontWeight: 900,
                  ":hover": {
                    color: ProductFav && data ? "" : "#1f79ff",
                  },
                }}
              >
                <FavoriteBorderIcon />
              </Button>
            </Stack>
          </Box>

          <Stack direction={"row"} spacing={2}>
            {icon_desc.map((D, i) => (
              <Card
                key={i}
                sx={{
                  width: "30%",
                  minHeight: "70px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "background.paper",
                }}
              >
                <D.name
                  color="primary"
                  sx={{ fontSize: { xm: "20px", sm: "20px", md: "30px" } }}
                />
                <Typography>{D.desc}</Typography>
              </Card>
            ))}
          </Stack>
        </Stack>
      </Box>
      <ProductCard
        Product={RelatedProducts}
        Title="Related Products"
        setId={setId}
        setOpen={setOpen}
      />
      <Button
        variant="contained"
        onClick={() => RelatedProducts.loadMore(8)}
        loading={RelatedProducts.isLoading}
        loadingPosition="start"
        sx={{
          color: "text.primary",
          bgcolor: "background.paper",
          width: "400px",
          height: "60px",
          display: RelatedProducts.status === "CanLoadMore" ? "" : "none",
        }}
      >
        Load More <ArrowRightAltIcon />
      </Button>
    </Box>
  );
}
