import { Box, Card, Grid, Skeleton, Typography } from "@mui/material";

export default function SkeletonCategory() {
  return (
    <Box sx={{ px: 2, mt: 2, position:'relative' }}>
              <Typography
                sx={{
                  fontSize: { sm: "20px", md: "30px" },
                  fontWeight: 900,
                  borderTop: "solid 4px #006aff",
                  display: "inline",
                  borderRadius: "3px",
                  pb:2,
                }}
              >
                {" "}
                Shop By Category
              </Typography>
      <Grid container spacing={2} sx={{ width: "100%" }}>
        {Array(4).fill(null).map((_, i) => (
          <Grid key={i} size={{ xs: 6, sm: 6, md: 3 }} sx={{p:2}}>
            <Card
              sx={{
                position: "relative",
                bgcolor: "background.paper",
                width: "100%",
                aspectRatio: "4 / 5",
                overflow: "hidden",
                borderRadius: "12px",
              }}
            >
              <Skeleton
                variant="rectangular"
                sx={{ width: "100%", height: "100%" }}
              />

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
                <Skeleton sx={{ width: "70%", height: "40px" }} />
                <Skeleton sx={{ width: "50%", height: "30px", mt: 0.5 }} />
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}