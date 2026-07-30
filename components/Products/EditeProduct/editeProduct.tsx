/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import * as React from "react";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import z from "zod";
import { useToastContext } from "../../../cotext/snack-bar-context";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import imageCompression from "browser-image-compression";
import { EditeProducte } from "../../../srverAction";
import { emptyInfo, ProductProps } from "../CreateProduct/createProduct";
import { VisuallyHiddenInput } from "../CreateProduct/createProduct";
import { textFieldSx } from "../CreateProduct/createProduct";
import { selectSx } from "../CreateProduct/createProduct";
import { BRANDS_BY_CATEGORY } from "../CreateProduct/createProduct";
import { Id } from "../../../convex/_generated/dataModel";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";


export default function EditeProducteDialog({
  open,
  setOpen,
  id,
  setId
}: {
  open: 'edite'|'create'|'delete'|null;
  setOpen: (open: 'edite'|'create'|'delete'|null) => void;
  id:Id<'Product'>|undefined;
  setId:(i:Id<'Product'> | undefined)=> void;
}) {

  const [info, setInfo] = React.useState<z.infer<typeof ProductProps>>(emptyInfo);

  const Product =  useQuery(api.Functions.product.getProductById,id? { id } :'skip');

  React.useEffect(() => {
    if (!Product) return;

    const nextInfo: z.infer<typeof ProductProps > = {
      name: Product.name || "",
      Category: Product.Category || "",
      price: Product.price || 0,
      brand: Product.brand || "",
      image: undefined,
      amount: Product.amount || 0,
      description: Product.description || "",
      oldPrice: Product.oldPrice || 0,
      discount:Product.discount,
      sold:Product.sold,
      type:''
    };

    setInfo((prevInfo) => {
      if (
        prevInfo.name === nextInfo.name &&
        prevInfo.Category === nextInfo.Category &&
        prevInfo.price === nextInfo.price &&
        prevInfo.brand === nextInfo.brand &&
        prevInfo.amount === nextInfo.amount &&
        prevInfo.description === nextInfo.description &&
        prevInfo.discount === nextInfo.discount &&
        prevInfo.image === nextInfo.image
      ) {
        return prevInfo;
      }
      return nextInfo;
    });
  }, [Product,id]);

  const [isPending, startTransition] = React.useTransition();
  const Toast = useToastContext();
  if (!Toast) return;
  const { setOpenT, setMessage, setTypeM } = Toast;

  const availableBrands = info.Category ? BRANDS_BY_CATEGORY[info.Category] ?? [] : [];

  const handleClose = () => {
    setOpen(null);
    setInfo(emptyInfo);
    setId(undefined)
  };

  const handleCategoryChange = (value: string) => {
    setInfo({ ...info, Category: value, brand: "" });
  };

  const handleSubmit = () => {
    if (
      info.name === "" ||
      info.Category === "" ||
      info.brand === "" ||
      info.price === 0 ||
      info.amount === 0 ||
      info.description === ""
    ) {
      setTypeM("warning");
      setMessage("Please fill all spaces");
      setOpenT(true);
      return;
    }
    try {
      startTransition(async () => {
        if(!id) throw new Error ('No Id')
        const compressedFile = info.image instanceof File? await imageCompression(info.image, {
          maxSizeMB: 1,
          maxWidthOrHeight: 1920,
        }):undefined;
        await EditeProducte({
          name: info.name,
          Category: info.Category,
          price: info.price,
          brand: info.brand,
          image: compressedFile,
          amount: info.amount,
          description: info.description,
          discount: info.oldPrice && info.oldPrice>0 ? true :false,
          sold:info.sold,
          oldPrice:info.oldPrice,
          id:id,
          type:''
        });
        setTypeM("success");
        setMessage("Product edited successfully");
        handleClose();
        setOpenT(true);
      });
    } catch (error) {
      setTypeM("error");
      const errorMessage =
        error instanceof Error
          ? error.message
          : typeof error === "string"
            ? error
            : "An unexpected error occurred";
      setMessage(errorMessage);
      setOpenT(true);
    }
  };

  return (
    <Dialog open={open==='edite'} onClose={handleClose}>
      <DialogTitle sx={{ color: "#000000", fontWeight: 600, pb: 1, bgcolor: "white" }}>
        Add new product
      </DialogTitle>

      <DialogContent sx={{ pt: 1, bgcolor: "white" }}>
        <DialogContentText sx={{ color: "#555555", mb: 2 }}>
          Enter product information.
        </DialogContentText>

        <TextField
          value={info.name}
          onChange={(e) => setInfo({ ...info, name: e.target.value })}
          placeholder="Wireless Headphones"
          autoFocus
          margin="dense"
          name="name"
          label="Product name"
          type="text"
          fullWidth
          sx={textFieldSx}
        />

        <TextField
          value={info.description}
          onChange={(e) => setInfo({ ...info, description: e.target.value })}
          margin="dense"
          name="desc"
          label="Description"
          type="text"
          fullWidth
          multiline
          rows={2}
          placeholder="Short description of the product"
          sx={textFieldSx}
        />

        <TextField
          value={info.price || ""}
          onChange={(e) => setInfo({ ...info, price: Number(e.target.value) })}
          margin="dense"
          name="price"
          label="Price"
          type="number"
          fullWidth
          placeholder="15000"
          sx={textFieldSx}
        />

        <TextField
          value={info.oldPrice || ''}
          onChange={(e) => setInfo({ ...info, oldPrice: Number(e.target.value) })}
          margin="dense"
          name="discount"
          label="Old price (optional)"
          type="number"
          fullWidth
          placeholder="12000"
          sx={textFieldSx}
        />

        <TextField
          value={info.amount || ""}
          onChange={(e) => setInfo({ ...info, amount: Number(e.target.value) })}
          margin="dense"
          name="amount"
          label="Stock quantity"
          type="number"
          fullWidth
          placeholder="10"
          sx={textFieldSx}
        />

        <FormControl fullWidth sx={{ mb: 1.5 }}>
          <InputLabel id="product-category-label" sx={{ color: "black" }}>
            Category
          </InputLabel>
          <Select
            labelId="product-category-label"
            id="product-category-select"
            value={info.Category}
            label="Category"
            onChange={(e) => handleCategoryChange(e.target.value)}
            sx={selectSx}
          >
            {Object.keys(BRANDS_BY_CATEGORY).map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth sx={{ mb: 1.5 }} disabled={!info.Category}>
          <InputLabel id="product-brand-label" sx={{ color: "black" }}>
            Brand
          </InputLabel>
          <Select
            labelId="product-brand-label"
            id="product-brand-select"
            value={info.brand}
            label="Brand"
            onChange={(e) => setInfo({ ...info, brand: e.target.value })}
            sx={selectSx}
          >
            {availableBrands.map((brand) => (
              <MenuItem key={brand} value={brand}>
                {brand}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <InputFileUpload setInfo={setInfo} info={info} />
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, bgcolor: "white" }}>
        <Button
          onClick={handleClose}
          variant="outlined"
          sx={{ color: "#000000", borderColor: "#b2abab", borderRadius: "10px" }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          sx={{ color: "#fff", borderRadius: "10px", px: 3 }}
          onClick={handleSubmit}
          loading={isPending}
          loadingPosition="start"
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

interface InputFileUploadProps {
  setInfo: (info: z.infer<typeof ProductProps>) => void;
  info: z.infer<typeof ProductProps>;
}

function InputFileUpload({ setInfo, info }: InputFileUploadProps) {
  return (
    <Button
      component="label"
      variant="outlined"
      sx={{ color: "#000000", borderColor: "#b2abab", borderRadius: "10px", width: "100%" }}
      startIcon={<CloudUploadIcon />}
    >
      Upload Image
      <VisuallyHiddenInput
        type="file"
        onChange={(e) => setInfo({ ...info, image: e.target.files?.[0] })}
      />
    </Button>
  );
}