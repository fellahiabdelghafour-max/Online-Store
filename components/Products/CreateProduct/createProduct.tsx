"use client";
import * as React from "react";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { styled } from "@mui/material/styles";
import Button from "@mui/material/Button";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import z from "zod";
import { useToastContext } from "../../../cotext/snack-bar-context";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import imageCompression from "browser-image-compression";
import { CreateProducte } from "../../../srverAction";

export const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

export const textFieldSx = {
  mb: 1.5,
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    border: "#a1a1a1 solid 0.5px",
    color: "#000000",
    ":hover": { border: "#000000 solid 0.5px" },
  },
  "& .MuiInputLabel-root": { color: "black" },
};

export const selectSx = {
  color: "black",
  borderRadius: "10px",
  "& .MuiOutlinedInput-notchedOutline": { borderColor: "#a1a1a1" },
  "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "black" },
};

export const BRANDS_BY_CATEGORY: Record<string, string[]> = {
  kitchenware: [
    "Tefal", "Zwilling", "KitchenAid", "Le Creuset", "Philips", "Moulinex",
    "Cuisinart", "Ninja", "Braun", "Bosch", "WMF", "Fissler", "OXO", "Pyrex",
    "Tupperware", "Lodge", "All-Clad", "Instant Pot", "Russell Hobbs", "Kenwood",
  ],
  Electronics: [
    "Samsung", "Sony", "LG", "Apple", "Xiaomi", "Huawei", "Lenovo", "Dell",
    "HP", "Asus", "Acer", "JBL", "Bose", "Anker", "TCL", "Panasonic", "Philips",
    "Canon", "Nikon", "GoPro", "Logitech", "Belkin", "Xbox", "PlayStation",
  ],
  Fashion: [
    "Nike", "Adidas", "Zara", "H&M", "Puma", "Levi's", "Gucci", "Louis Vuitton",
    "Chanel", "Prada", "Calvin Klein", "Tommy Hilfiger", "Ralph Lauren",
    "Under Armour", "New Balance", "Reebok", "Uniqlo", "Mango", "Bershka",
    "Pull & Bear", "Converse", "Vans", "Guess", "Lacoste",
  ],
  Gaming: [
    "PlayStation", "Xbox", "Nintendo", "Razer", "Logitech", "ASUS ROG",
    "Corsair", "SteelSeries", "HyperX", "MSI", "Alienware", "Turtle Beach",
    "Elgato", "8BitDo", "SCUF Gaming", "Secretlab", "NZXT", "Thrustmaster",
  ],
};

export const TYPES_BY_CATEGORY: Record<string, string[]> = {
  kitchenware: [
    "Pots & Pans", "Knives", "Cutting Boards", "Mixers & Blenders",
    "Coffee Makers", "Kettles", "Toasters", "Air Fryers", "Pressure Cookers",
    "Bakeware", "Cookware Sets", "Storage Containers", "Cutlery",
    "Plates & Dishes", "Kitchen Scales",
  ],
  Electronics: [
    "TV", "Laptop", "Desktop Computer", "Smartphone", "Tablet", "Headphones",
    "Speaker", "Smartwatch", "Camera", "Printer", "Monitor", "Router",
    "Power Bank", "External Hard Drive", "Keyboard & Mouse","Mother Board"
  ],
  Fashion: [
    "T-Shirts", "Jeans", "Jackets", "Dresses", "Shoes", "Sneakers",
    "Sweaters", "Suits", "Skirts", "Shorts", "Hats", "Bags", "Belts",
    "Sunglasses", "Watches",
  ],
  Gaming: [
    "Console", "Controller", "Gaming Headset", "Gaming Keyboard",
    "Gaming Mouse", "Gaming Chair", "Monitor", "Graphics Card", "VR Headset",
    "Game Discs", "Mouse Pad", "Webcam", "Microphone", "Cooling Pad",
  ],
};

export const ProductProps = z.object({
  name: z.string(),
  Category: z.string(),
  price: z.number(),
  brand: z.string(),
  image: z.instanceof(File).optional(),
  amount: z.number(),
  description: z.string(),
  discount: z.boolean(),
  oldPrice:z.number().optional(),
  sold:z.number(),
  type:z.string(),
});

 export const emptyInfo: z.infer<typeof ProductProps> = {
    name: "",
    Category: "",
    price: 0,
    brand: "",
    image: undefined,
    amount: 0,
    description: "",
    discount:false,
    oldPrice:0,
    sold:0,
    type:''
  };


export default function CreateProducteDialog({
  open,
  setOpen,
}: {
  open: 'edite'|'create'|'delete'|null;
  setOpen: (open: 'edite'|'create'|'delete'|null) => void;
}) {
  const [info, setInfo] = React.useState<z.infer<typeof ProductProps>>(emptyInfo);
  const [isPending, startTransition] = React.useTransition();
  const Toast = useToastContext();
  if (!Toast) return;
  const { setOpenT, setMessage, setTypeM } = Toast;

  const availableBrands = info.Category ? BRANDS_BY_CATEGORY[info.Category] ?? [] : [];
  const availableTypes = info.Category ? TYPES_BY_CATEGORY[info.Category] ?? [] : [];
  const handleClose = () => {
    setOpen(null);
    setInfo(emptyInfo);
  };

  const handleCategoryChange = (value: string) => {
    setInfo({ ...info, Category: value, brand: "" });
  };

  const handleSubmit = () => {
    if (
      !info.image ||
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
        if (!info.image) throw new Error("No image");
        const compressedFile = await imageCompression(info.image, {
          maxSizeMB: 1,
          maxWidthOrHeight: 1920,
        });
        await CreateProducte({
          name: info.name,
          Category: info.Category,
          price: info.price,
          brand: info.brand,
          image: compressedFile,
          amount: info.amount,
          description: info.description,
          discount:info.oldPrice && info.oldPrice>0 ? true : false,
          oldPrice:info.oldPrice,
          sold:0,
          type:info.type
        });
        setTypeM("success");
        setMessage("Product created successfully");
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
    <Dialog open={open==='create'} onClose={handleClose}>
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

        <FormControl fullWidth sx={{ mb: 1.5 }} disabled={!info.Category}>
          <InputLabel id="product-type-label" sx={{ color: "black" }}>
            Type
          </InputLabel>
          <Select
            labelId="product-type-label"
            id="product-type-select"
            value={info.type}
            label="type"
            onChange={(e) => setInfo({ ...info, type: e.target.value })}
            sx={selectSx}
          >
            {availableTypes.map((type) => (
              <MenuItem key={type} value={type}>
                {type}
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
          Create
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