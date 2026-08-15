"use client";
import { Box, Button, Card, Grid, Typography, Stack } from "@mui/material";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import Link from "next/link";
import Edite from "./editeCategory/editeCategory";
import { useState } from "react";
import { Id } from "../../convex/_generated/dataModel";
import SkeletonCategory from "./SkeletonCategory/SkeletonCategory";

export default function CtegoryCards() {
  const Categories = useQuery(api.Functions.category.getCategories) ?? null;
  const [open, setOpen] = useState(false);
  const [id, setId] = useState<undefined | Id<"Category">>(undefined);
  
  if(!Categories) return <SkeletonCategory/>
  return (
    <Box sx={{ px: 2, mt: 2, position:'relative' }}>
      <Edite id={id} open={open} setId={setId} setOpen={setOpen} />
      <Typography
        sx={{
          fontSize: { sm: "20px", md: "30px" },
          fontWeight: 900,
          borderTop: "solid 4px #006aff",
          display: "inline",
          borderRadius: "3px",
          
        }}
      > 
        Shop By Category
      </Typography>
      <Grid container spacing={2}>
        {Categories.map((Category) => (
          <Grid key={Category._id} size={{ xs: 6, sm: 6, md: 3 }}>
            <Card
              sx={{
                position: "relative",
                bgcolor: "background.paper",
                width: "100%",
                aspectRatio: "4 / 5",
                overflow: "hidden",
                borderRadius: "12px",
                backgroundImage: Category.image
                  ? `url(${Category.image})`
                  : "none",
                backgroundSize: { xs: "cover", sm: "cover",md:'190%',lg:'190%' },
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                transition: "all .3s ease",
                ":hover": {
                  backgroundSize:{ xs:'cover',sm:'cover',md:"210%",lg:'210%'},
                },
              }}
            >
              <Button
                sx={{ position: "absolute", right: 4, top: 2,display:'none' }}
                color="info"
                variant="contained"
                onClick={()=>{
                  setOpen(true);
                  setId(Category._id)
                }}
              >
                Edite
              </Button>
              {!Category.image && (
                <Typography sx={{ fontSize: "22px", fontWeight: 800, p: 2 }}>
                  {Category.name}
                </Typography>
              )}

              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "100%",
                  bgcolor: "background.default",
                  px: 2,
                  py: 1.5,
                }}
              >
                {" "}
                <Typography
                  sx={{
                    fontSize: "18px",
                    fontWeight: 800,
                    color: "text.primary",
                  }}
                >
                  {Category.name}
                </Typography>
                <Link href={`/products/${Category.name}?category=${Category.name}`}>
                  <Button
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      flexDirection: "column",
                      width: "100%",
                      ":after": {
                        content: '""',
                        width: "100%",
                        bgcolor: "#006aff",
                        height: "3px",
                        transform: "scaleX(0)",
                        transition: "transform .5s ease",
                        transformOrigin: "left",
                      },
                      ":hover::after": {
                        transform: "scaleX(1)",
                      },
                    }}
                  >
                    <Stack direction={"row"} sx={{ alignItems: "center" }}>
                      {Category.description && (
                        <Typography
                          sx={{
                            fontSize: { sm: "15px", md: "20px" },
                            color: "#a3a1a1",
                            mt: 0.5,
                          }}
                        >
                          {Category.description}
                        </Typography>
                      )}
                      <ArrowRightAltIcon
                        sx={{
                          color: "#a3a1a1",
                          fontSize: { sm: "30px", md: "40px" },
                        }}
                      />
                    </Stack>
                  </Button>
                </Link>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
