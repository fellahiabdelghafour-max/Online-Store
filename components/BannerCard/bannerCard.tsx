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
        {
          title: "Please wait ...",
          desc: "",
          ButtonText: "",
          image: "",
          _id: "",
          distination: "",
        },
        {
          title: "Please wait ...",
          desc: "",
          ButtonText: "",
          image: "",
          _id: "",
          distination: "",
        },
        {
          title: "Please wait ...",
          desc: "",
          ButtonText: "",
          image: "",
          _id: "",
          distination: "",
        },
      ];

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        pt: { xs: "81px", sm: "81px", md: "" },
      }}
    >
      <Box
        sx={{
          width: "100vw",
          height: { xs: "40vh", sm: "40vh", md: "100vh" },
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
              height: "100%",
              backgroundImage: `url(${Banner.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              flexShrink: 0,
              position: "relative",
              display: { xs: "flex", sm: "flex", md: "block" },
              alignItems: "center",
              justifyContent:'center',
            }}
          >
            <Box sx={{ display: "none" }}>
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
            </Box>

            <Edite
              open={open}
              setOpen={setOpen}
              id={BannerId}
              setId={setBannerId}
            />
            <DeleteBannerCard open={open} setOpen={setOpen} id={BannerId} />
            <FormDialogProps open={open} setOpen={setOpen} />
            <Stack
              direction={"column"}
              spacing={{ xs: 1, sm: 1, md: 4 }}
              sx={{
                transform: { xs: "", sm: "", md: "translate(10%,150%)" },
                width: { xs: "75%", sm: "75%", md: "100%" },
              }}
            >
              <Typography
                sx={{
                  color: "white",
                  fontWeight: {xs:700,sm:700,md:900},
                  fontSize: { xs: "27px", sm: "27px", md: "30px" },
                }}
              >
                {Banner.title}
              </Typography>
              <Typography
                sx={{
                  color: "white",
                  fontWeight: {xs:500,sm:500,md:700},
                  fontSize: { xs: "17px", sm: "17px", md: "20px" },
                }}
              >
                {Banner.desc}
              </Typography>
              <Link
                href={`/products/${Banner.distination}?category=${Banner.distination}`}
                style={{ maxWidth: "300px" }}
              >
                <Button
                  color="primary"
                  variant="contained"
                  sx={{
                    width: { xs: "100px", sm: "150px", md: "300px" },
                    height: "50px",
                    fontWeight: {xs:600,sm:600,md:800},
                    fontSize: { xs: "13px", sm: "13px", md: "20px" },
                    display:Banner.ButtonText===''?'none':'',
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
                left: { xs: 1, sm: 1, md: 80 },
                top: "50%",
                color: "black",
                backdropFilter: "blur(10px)",
                height: { xs: "30px", sm: "30px", md: "60px" },
                width: { xs: "30px", sm: "30px", md: "60px" },
                bgcolor: "#ffffff0e",
              }}
            >
              <ArrowBackIosIcon sx={{fontSize:{ xs: "15px", sm: "15px", md: "30px" },}} />
            </IconButton>
            <IconButton
              onClick={next}
              sx={{
                position: "absolute",
                right: { xs: 1, sm: 1, md: 80 },
                top: "50%",
                color: "black",
                backdropFilter: "blur(10px)",
                height: { xs: "30px", sm: "30px", md: "60px" },
                width: { xs: "30px", sm: "30px", md: "60px" },
                bgcolor: "#ffffff0e",
              }}
            >
              <ArrowForwardIosIcon sx={{fontSize:{ xs: "15px", sm: "15px", md: "30px" },}}/>
            </IconButton>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
