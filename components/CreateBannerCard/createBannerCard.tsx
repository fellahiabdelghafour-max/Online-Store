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
import { CreateBannerCard } from "../../srverAction";
import z from "zod";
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
});

export default function FormDialog({
  open,
  setOpen,
}: {
  open: { openCreate: boolean; openDelete: boolean };
  setOpen: (open: { openCreate: boolean; openDelete: boolean }) => void;
}) {
  const handleClose = () => {
    setOpen({ ...open, openCreate: false });
    setInfo({
      title: "",
      desc: "",
      ButtonText: "",
      image: undefined,
    });
  };
  const [info, setInfo] = React.useState<z.infer<typeof BannerCardsProps>>({
    title: "",
    desc: "",
    ButtonText: "",
    image: undefined,
  });
  const handleSubmit = async () => {
    console.log(info);
    await CreateBannerCard({
      title: info.title,
      image: info.image,
      desc: info.desc,
      ButtonText: info.ButtonText,
    });
    handleClose();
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
