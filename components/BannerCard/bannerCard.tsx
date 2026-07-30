"use client";
import {
  Box,
  Button,
  Card,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import useBannerCard from "../../hook/bannerCardTranslate/useBannerCard";
import FormDialogProps from "./CreateBannerCard/createBannerCard";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import DeleteBannerCard from "./DeleteBannerCard/deleteBannerCard";
import { Id } from "../../convex/_generated/dataModel";
import Edite from "./EditeBannerCard/editeBannerCard";
import Link from "next/link";

export default function BannerCard() {
  const [
    prev,
    next,
    currentIndex,
    transition,
    handleTransitionEnd,
    open,
    setOpen,
    BannerId,
    setBannerId,
  ] = useBannerCard();
  const Banners = useQuery(api.Functions.bannerCard.getBannerCards);

  const hasBanners = Banners && Banners.length > 0;

  const FakeBanners = hasBanners
    ? [Banners[Banners.length - 1], ...Banners, Banners[0]]
    : [
        { title: "No Banners", desc: "", ButtonText: "", image: "", _id: "" ,distination:''},
        { title: "No Banners", desc: "", ButtonText: "", image: "", _id: "" ,distination:''},
        { title: "No Banners", desc: "", ButtonText: "", image: "", _id: "" ,distination:''},
      ];

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          width: "100vw",
          height: "100vh",
          transform: `translateX(${-(currentIndex * 100)}%)`,
          transition: transition ? "transform .5s ease" : "none",
          display: "flex",
        }}
          onTransitionEnd={handleTransitionEnd}
      >
        {FakeBanners.map((Banner, i) => (
          <Card
            key={i}
            
            sx={{
              bgcolor: "background.paper",
              width: "100vw",
              height: "100vh",
              backgroundImage: `url(${Banner.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              flexShrink: 0,
              position: "relative",
            }}
          >
            <Button
              color="primary"
              variant="contained"
              onClick={() => setOpen({ ...open, openCreate: true })}
              sx={{
                position: "absolute",
                top: 200,
                right: 200,
              }}
            >
              Creat Banner Card
            </Button>

            <Button
              color="warning"
              variant="contained"
              onClick={() => {
                setOpen({ ...open, openDelete: true });
                setBannerId(Banner._id as Id<"bannerCard"> | undefined);
              }}
              sx={{
                position: "absolute",
                top: 200,
                right: 100,
              }}
            >
              Delete
            </Button>

            <Button
              color="info"
              variant="contained"
              onClick={() => {
                setOpen({ ...open, openEdite: true });
                setBannerId(Banner._id as Id<"bannerCard"> | undefined);
              }}
              sx={{
                position: "absolute",
                top: 250,
                right: 100,
              }}
            >
              Edite
            </Button>
            <Edite  open={open} setOpen={setOpen} id={BannerId} setId={setBannerId}/>
            <DeleteBannerCard open={open} setOpen={setOpen} id={BannerId} />
            <FormDialogProps open={open} setOpen={setOpen} />
            <Stack
              direction={"column"}
              spacing={4}
              sx={{
                transform: "translate(10%,150%)",
              }}
            >
              <Typography variant="h3" sx={{color:'white', fontWeight:900}}>{Banner.title}</Typography>
              <Typography variant="h6" sx={{color:'white', fontWeight:700}}>{Banner.desc}</Typography>
            <Link href={`/products/${Banner.distination }?category=${Banner.distination}`} style={{maxWidth:'300px'}}>
              <Button
                color="primary"
                variant="contained"
                sx={{
                  width: "300px",
                  height: "50px",
                  fontWeight:800,
                }}
              >
                {Banner.ButtonText}
                <ArrowForwardIcon />
              </Button>
            </Link>

            </Stack>
            <IconButton
              onClick={prev}
              sx={{
                position: "absolute",
                left: 80,
                top: "50%",
                color: "black",
                backdropFilter: "blur(10px)",
                height: "60px",
                width: "60px",
                bgcolor: "#ffffff0e",
              }}
            >
              <ArrowBackIosIcon />
            </IconButton>
            <IconButton
              onClick={next}
              sx={{
                position: "absolute",
                right: 80,
                top: "50%",
                color: "black",
                backdropFilter: "blur(10px)",
                height: "60px",
                width: "60px",
                bgcolor: "#ffffff0e",
              }}
            >
              <ArrowForwardIosIcon />
            </IconButton>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
