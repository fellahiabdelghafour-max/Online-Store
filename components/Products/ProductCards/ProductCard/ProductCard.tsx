import { Id } from "../../../../convex/_generated/dataModel";
import { Box, Button, Card, Stack, Typography } from "@mui/material";
import { MovableFrame } from "../../../MovableFrame/MovabledFrame";
import { useState } from "react";
import { authClient } from "../../../../lib/auth-client";

interface ProductProps {
  P: {
    image: string | null;
    _id: Id<"Product">;
    _creationTime: number;
    oldPrice?: number | undefined;
    name: string;
    Category: string;
    description: string;
    price: number;
    brand: string;
    amount: number;
    discount: boolean;
    sold: number;
  };
  setOpen: (o: "edite" | "create" | "delete" | null) => void;
  setId: (i: Id<"Product">) => void;
}

export default function ProductCard({ P, setOpen, setId }: ProductProps) {
  const [hovered, setHovered] = useState<Id<"Product"> | null>(null);

  return (
    <Box
      onMouseEnter={() => setHovered(P._id)}
      onMouseLeave={() => setHovered(null)}

      sx={{
        position: "relative",
        width: "100%",
        minWidth: 0,
        bgcolor: "background.paper",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "flex-end",
        flexDirection: "column",
        p: { xs: 1.25, sm: 1.5, md: 2 },
        mt: 1,
        borderRadius: "16px",
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
        "&:hover .top": {
          transform: "scaleX(1)",
          transitionDelay: ".4s",
        },
        "&:hover .right": {
          transform: "scaleY(1)",
          transitionDelay: ".2s",
        },
        "&:hover .left": {
          transform: "scaleY(1)",
          transitionDelay: ".6s",
        },
        "&:hover .bottom": {
          transform: "scaleX(1)",
          transitionDelay: "0s",
        },
        ":hover": {
          cursor: "pointer",
        },
      }}
    >
      <MovableFrame />
      <Box sx={{ display: hovered === P._id ? "" : "none" }}>
        <Button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setOpen("edite");
            setId(P._id);
          }}
          color="info"
          variant="contained"
          sx={{
            m: 0.5,
            position: "absolute",
            right: 8,
            top: 8,
            zIndex: 2,
            px: { xs: 0.8, sm: 1.2 },
            py: { xs: 0.35, sm: 0.6 },
            fontSize: { xs: "0.7rem", sm: "0.8rem" },
          }}
        >
          Edite
        </Button>
        <Button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setOpen("delete");
            setId(P._id);
          }}
          color="error"
          variant="contained"
          sx={{
            m: 0.5,
            position: "absolute",
            left: 8,
            top: 8,
            zIndex: 2,
            px: { xs: 0.8, sm: 1.2 },
            py: { xs: 0.35, sm: 0.6 },
            fontSize: { xs: "0.7rem", sm: "0.8rem" },
          }}
        >
          Delete
        </Button>
      </Box>

      {P.discount && P.oldPrice ? (
        <Box
          sx={{
            position: "absolute",
            top: 8,
            left: 8,
            bgcolor: "#e53935",
            color: "#fff",
            fontSize: "12px",
            fontWeight: 700,
            px: 1.2,
            py: 0.4,
            borderRadius: "6px",
          }}
        >
          SALE
        </Box>
      ) : null}

      <Card
        sx={{
          backgroundImage: `url(${P.image})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          width: "100%",
          height: { xs: 140, sm: 180, md: 220 },
          mb: 2,
          borderRadius: "12px",
          transition: "transform .25s ease, background-size .25s ease",
          ":hover": { transform: "scale(1.02)", backgroundSize: "110%" },
        }}
      />

      <Typography
        sx={{
          fontSize: { xs: "11px", sm: "12px", md: "13px" },
          fontWeight: 500,
          color: "text.disabled",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        {P.brand}
      </Typography>
      <Typography
        sx={{
          fontSize: { xs: "14px", sm: "15px", md: "16px" },
          fontWeight: 700,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          width: "100%",
          color: hovered === P._id ? "#1861ff" : "text.primary",
          transition: "color .2s ease",
          mb: 0.5,
        }}
      >
        {P.name}
      </Typography>

      <Stack
        direction="row"
        spacing={1}
        sx={{ mt: 0.5, flexWrap: "wrap", alignItems: "baseline" }}
      >
        <Typography
          sx={{
            fontSize: { xs: "11px", sm: "14px", md: "18px" },
            fontWeight: 700,
          }}
        >
          {P.price}DA
        </Typography>
        {P.oldPrice && P.oldPrice > 0 ? (
          <Typography
            sx={{
              fontSize: { xs: "10px", sm: "13px", md: "15px" },
              fontWeight: 500,
              color: "#7e7e7e",
              textDecoration: "line-through",
              textDecorationColor: "#7e7e7e",
            }}
          >
            {P.oldPrice}DA
          </Typography>
        ) : null}
      </Stack>
    </Box>
  );
}
