import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import Link from "next/link";

const Shope = [
  { label: "All Products", href: "/products/All_Products" },
  { label: "New Arrivals", href: "/products/New_Arivals?sort=desc"},
  { label: "Discounted", href: "/products/Discounted?discounted=true" },
  { label: "Best Sellers", href: "/products/Best_Sellers?bestSeller=desc" },
];

const Support = [
  { label: "My Account", href: "/account" },
  { label: "Order Tracking", href: "/orders" },
  { label: "Contact Us", href: "/contact" },
];

const TitleStyle = {
  fontWeight: 900,
  fontSize: "20px",
};

const descStyle = {
  fontWeight: 600,
  fontSize: "15px",
  color: "text.disabled",
  transition: "color .2s ease",
  ":hover": {
    color: "#2d6bfd",
  },
};

export default function Footer() {
  return (
    <Box
      sx={{
        minHeight: "25vh",
        width: "100%",
        bgcolor: "background.paper",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: { xs: 3, sm: 6, md: 10 },
        py: { xs: 5, md: 3 },
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 4, md: 2 }}
        sx={{ width: "100%", maxWidth: "1200px", justifyContent: "space-between",alignItems:'center' }}
      >
        <Stack spacing={1.5}>
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center" }}
          >
            <Box
              sx={{
                width: "20px",
                height: "20px",
                bgcolor: "#2d6bfd",
                borderRadius: "3px",
              }}
            />
            <Typography sx={TitleStyle}>Meridian</Typography>
          </Stack>

          <Typography sx={{ fontSize: "17px", fontWeight: 600, wordBreak: "break-word", maxWidth: "260px" }}>
            Precision-crafted commerce. Every element earns its place.
          </Typography>
        </Stack>

        <Stack spacing={1.5}>
          <Typography sx={TitleStyle}>Shop</Typography>
          {Shope.map((S, i) => (
            <Link href={S.href} key={i} style={{ textDecoration: "none" }}>
              <Typography sx={descStyle}>{S.label}</Typography>
            </Link>
          ))}
        </Stack>

        <Stack spacing={1.5}>
          <Typography sx={TitleStyle}>Support</Typography>
          {Support.map((S, i) => (
            <Link href={S.href} key={i} style={{ textDecoration: "none" }}>
              <Typography sx={descStyle}>{S.label}</Typography>
            </Link>
          ))}
        </Stack>

        <Stack spacing={1.5} sx={{ maxWidth: "280px" }}>
          <Typography sx={TitleStyle}>Newsletter</Typography>
          <TextField placeholder="Email address" size="small" />
          <Button variant="contained">Subscribe</Button>
        </Stack>
      </Stack>
    </Box>
  );
}