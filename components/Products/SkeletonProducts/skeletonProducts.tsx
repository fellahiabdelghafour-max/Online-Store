import { Box, Card, Skeleton, Typography } from "@mui/material";

export default function SkeletonProducts() {
  return (
    <Box sx={{ width: "100%", minHeight: "100vh", p: { xs: 2, md: 4 },mt: 10, }}>
      <Typography
        sx={{
          fontSize: { xs: "20px", md: "30px" },
          fontWeight: 900,
          borderTop: "solid 4px #006aff",
          display: "inline-block",
          borderRadius: "3px",
          mb: 3,
        }}
      >
        Products
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(3, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
          gap: { xs: 1.5, sm: 2, md: 3 },
          mt: { xs: 3, md: 4 },
          width: "100%",
        }}
      >
        {Array(8)
          .fill(null)
          .map((_, i) => (
            <Box
              key={i}
              sx={{
                position: "relative",
                width: "100%",
                maxWidth: "400px",
                bgcolor: "background.paper",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "flex-end",
                flexDirection: "column",
                p: 1.5,
                borderRadius: "16px",
              }}
            >
              <Card
                sx={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  mb: 2,
                  borderRadius: "10px",
                }}
              />
              <Skeleton
                sx={{ width: "90%", height: "50px", borderRadius: "16px" }}
              />
              <Skeleton
                sx={{ width: "90%", height: "50px", borderRadius: "16px" }}
              />
              <Skeleton
                sx={{ width: "90%", height: "50px", borderRadius: "16px" }}
              />
            </Box>
          ))}
      </Box>
    </Box>
  );
}
