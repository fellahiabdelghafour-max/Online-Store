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
import { CreateBannerCard } from "../../../srverAction";
import z from "zod";
import { useToastContext } from "../../../cotext/snack-bar-context";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import imageCompression from "browser-image-compression";
const VisuallyHiddenInput = styled("input")({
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

export const BannerCardsProps = z.object({
  title: z.string(),
  desc: z.string(),
  ButtonText: z.string(),
  image: z.instanceof(File).optional(),
  distination: z.string(),
});

export default function FormDialog({
  open,
  setOpen,
}: {
  open: { openCreate: boolean; openDelete: boolean; openEdite: boolean };
  setOpen: (open: {
    openCreate: boolean;
    openDelete: boolean;
    openEdite: boolean;
  }) => void;
}) {
  const handleClose = () => {
    setOpen({ ...open, openCreate: false });
    setInfo({
      title: "",
      desc: "",
      ButtonText: "",
      image: undefined,
      distination: "",
    });
  };
  const [info, setInfo] = React.useState<z.infer<typeof BannerCardsProps>>({
    title: "",
    desc: "",
    ButtonText: "",
    image: undefined,
    distination: "",
  });

  const [isPending, startTransition] = React.useTransition();
  const Toast = useToastContext();
  if (!Toast) return;
  const { setOpenT, setMessage, setTypeM } = Toast;

  const handleSubmit = () => {
    if (
      !info.image ||
      info.title === "" ||
      info.ButtonText === "" ||
      info.desc === "" 
    ) {
      setTypeM("warning");

      setMessage("Please fill all spaces");

      setOpenT(true);
      return;
    }
    try {
      startTransition(async () => {
        if(!info.image) throw new Error ('No image')
          const compressedFile = await imageCompression(info.image, {
            maxSizeMB: 1,
            maxWidthOrHeight: 1920,
          });
        await CreateBannerCard({
          title: info.title,
          image: compressedFile,
          desc: info.desc,
          ButtonText: info.ButtonText,
          distination: info.distination,
        });
        setTypeM("success");
        setMessage("Creating Successfully");
        handleClose();
        setInfo({
          title: "",
          desc: "",
          ButtonText: "",
          image: undefined,
          distination: "",
        });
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
    <Dialog open={open.openCreate} onClose={handleClose}>
      <DialogTitle
        sx={{ color: "#000000", fontWeight: 600, pb: 1, bgcolor: "white" }}
      >
        Add banner card
      </DialogTitle>

      <DialogContent sx={{ pt: 1, bgcolor: "white" }}>
        <DialogContentText sx={{ color: "#555555", mb: 2 }}>
          Enter banner card information.
        </DialogContentText>

        <TextField
          value={info.title}
          onChange={(e) => {
            setInfo({ ...info, title: e.target.value });
          }}
          placeholder="Products"
          autoFocus
          margin="dense"
          name="title"
          label="Title"
          type="text"
          fullWidth
          sx={{
            mb: 1.5,
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              border: "#a1a1a1 solid 0.5px",
              color: "#000000",
              ":hover": { border: "#000000 solid 0.5px" },
            },
            "& .MuiInputLabel-root": { color: "black" },
          }}
        />
        <TextField
          value={info.desc}
          onChange={(e) => {
            setInfo({ ...info, desc: e.target.value });
          }}
          margin="dense"
          name="desc"
          label="Description"
          type="text"
          fullWidth
          multiline
          rows={2}
          sx={{
            mb: 1.5,
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              border: "#a1a1a1 solid 0.5px",
              color: "#000000",
              ":hover": { border: "#000000 solid 0.5px" },
            },
            "& .MuiInputLabel-root": { color: "black" },
          }}
        />
        <TextField
          value={info.ButtonText}
          onChange={(e) => {
            setInfo({ ...info, ButtonText: e.target.value });
          }}
          margin="dense"
          name="buttonText"
          label="Button text"
          type="text"
          fullWidth
          placeholder="Shop now"
          sx={{
            mb: 1.5,
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              border: "#a1a1a1 solid 0.5px",
              color: "#000000",
              ":hover": { border: "#000000 solid 0.5px" },
            },
            "& .MuiInputLabel-root": { color: "black" },
          }}
        />
        <FormControl fullWidth sx={{ mb: 1.5 }}>
          <InputLabel id="category-select-label" sx={{ color: "black" }}>
            Category
          </InputLabel>
          <Select
            labelId="category-select-label"
            id="category-select"
            value={info.distination}
            label="Category"
            onChange={(e) => setInfo({ ...info, distination: e.target.value })}
            sx={{
              color: "black",
              borderRadius: "10px",
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#a1a1a1",
                color: "black",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "black",
              },
            }}
          >
            <MenuItem value={"kitchenware"}>kitchenware</MenuItem>
            <MenuItem value={"Electronics"}>Electronics</MenuItem>
            <MenuItem value={"Fashion"}>Fashion</MenuItem>
            <MenuItem value={"Gaming"}>Gaming</MenuItem>
          </Select>
        </FormControl>
        <InputFileUpload setInfo={setInfo} info={info} />
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, bgcolor: "white" }}>
        <Button
          onClick={handleClose}
          variant="outlined"
          sx={{
            color: "#000000",
            borderColor: "#b2abab",
            borderRadius: "10px",
          }}
        >
          Cancel
        </Button>
        <Button
          form="subscription-form"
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
  setInfo: (info: z.infer<typeof BannerCardsProps>) => void;
  info: z.infer<typeof BannerCardsProps>;
}

function InputFileUpload({ setInfo, info }: InputFileUploadProps) {
  return (
    <Button
      component="label"
      variant="outlined"
      sx={{
        color: "#000000",
        borderColor: "#b2abab",
        borderRadius: "10px",
        width: "100%",
      }}
      startIcon={<CloudUploadIcon />}
    >
      Upload Image
      <VisuallyHiddenInput
        type="file"
        onChange={(e) => {
          setInfo({ ...info, image: e.target.files?.[0] });
        }}
        multiple
      />
    </Button>
  );
}
