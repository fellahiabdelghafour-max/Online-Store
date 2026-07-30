import { Cursor, FunctionReference } from "convex/server";
import { Id } from "../../../convex/_generated/dataModel";
import { Box, Typography } from "@mui/material";
import { UsePaginatedQueryReturnType } from "convex/react";
import Link from "next/link";
import ProductCard from "./ProductCard/ProductCard";

interface ProducteCardsProps {
  Product: UsePaginatedQueryReturnType<
    FunctionReference<
      "query",
      "public",
      {
        Category?: string | undefined;
        brand?: string | undefined;
        minP?: number | undefined;
        maxP?: number | undefined;
        sort: "desc" | "asc";
        paginationOpts: {
          id?: number;
          endCursor?: string | null;
          maximumRowsRead?: number;
          maximumBytesRead?: number;
          numItems: number;
          cursor: string | null;
        };
      },
      {
        page: {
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
        }[];
        isDone: boolean;
        continueCursor: Cursor;
        splitCursor?: Cursor | null;
        pageStatus?: "SplitRecommended" | "SplitRequired" | null;
      },
      string | undefined
    >
  >;
  setOpen: (o: "edite" | "create" | "delete" | null) => void;
  setId: (i: Id<"Product">) => void;
  Title: string;
}
export default function ProductCards({
  Product,
  setOpen,
  setId,
  Title,
}: ProducteCardsProps) {
  return (
    <Box
      sx={{
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Typography
        sx={{
          fontSize: { xs: "20px", md: "30px" },
          fontWeight: 900,
          borderTop: "solid 4px #006aff",
          display: "inline-block",
          borderRadius: "3px",
          mt: 10,
        }}
      >
        {Title}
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
        {Product.results?.map((P) => (
          <Link
            key={P._id}
            href={`/productPage/${P._id}`}
            style={{
              textDecoration: "none",
              color: "inherit",
              display: "block",
              width: "100%",
            }}
          >
            <ProductCard P={P} setOpen={setOpen} setId={setId} />
          </Link>
        ))}
      </Box>
    </Box>
  );
}
