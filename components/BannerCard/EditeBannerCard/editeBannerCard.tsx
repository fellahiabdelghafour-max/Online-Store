/* eslint-disable react-hooks/set-state-in-effect */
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
import { Id } from "../../../convex/_generated/dataModel";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { EditeBannerCard } from "../../../srverAction";
import { useToastContext } from "../../../cotext/snack-bar-context";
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

const textFieldSx = {
  mb: 1.5,
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    border: "#a1a1a1 solid 0.5px",
    color: "#000000",
    ":hover": { border: "#000000 solid 0.5px" },
  },
  "& .MuiInputLabel-root": { color: "black" },
};

export const BannerCardsProps = z.object({
  title: z.string(),
  desc: z.string(),
  ButtonText: z.string(),
  image: z.instanceof(File).optional(),
  distination: z.string(),
});

export default function Edite({
  open,
  setOpen,
  id,
  setId,
}: {
  open: { openCreate: boolean; openDelete: boolean; openEdite: boolean };
  setOpen: (open: {
    openCreate: boolean;
    openDelete: boolean;
    openEdite: boolean;
  }) => void;
  id: Id<"bannerCard"> | undefined;
  setId: (i: Id<"bannerCard"> | undefined) => void;
}) {
  const [info, setInfo] = React.useState<z.infer<typeof BannerCardsProps>>({
    title: "",
    desc: "",
    ButtonText: "",
    image: undefined,
    distination: "",
  });

  const banner = useQuery(api.Functions.bannerCard.getBannerById, id ? { id } : "skip");

  React.useEffect(() => {
    if (banner) {
      setInfo({
        title: banner.title ?? "",
        desc: banner.desc ?? "",
        ButtonText: banner.ButtonText ?? "",
        image: undefined,
        distination: banner.distination,
      });
    }
  }, [banner]);
  const [isPending, startTransition] = React.useTransition();
  const Toast = useToastContext();
  if (!Toast) return;
  const { setOpenT, setMessage, setTypeM } = Toast;
  const handleClose = () => {
    setOpen({ ...open, openEdite: false });
  };

  const handleSubmit = () => {
    if (
      !(info.image && id) ||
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
        if (!info.image) throw new Error("No image");
        const compressedFile = await imageCompression(info.image, {
          maxSizeMB: 1,
          maxWidthOrHeight: 1920,
        });
        await EditeBannerCard({
          title: info.title,
          image: compressedFile,
          desc: info.desc,
          ButtonText: info.ButtonText,
          id,
          distination: banner?.distination ?? "",
        });
        setTypeM("success");
        setMessage("Updated Successfully");
        handleClose();
        setInfo({
          title: "",
          desc: "",
          ButtonText: "",
          image: undefined,
          distination: "",
        });
        setId(undefined);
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

  if (!id) return null;

  return (
    <Dialog open={open.openEdite} onClose={handleClose}>
      <DialogTitle
        sx={{ color: "#000000", fontWeight: 600, pb: 1, bgcolor: "white" }}
      >
        Edit banner card
      </DialogTitle>

      <DialogContent sx={{ pt: 1, bgcolor: "white" }}>
        <DialogContentText sx={{ color: "#555555", mb: 2 }}>
          Update banner card information.
        </DialogContentText>

        <TextField
          value={info.title}
          onChange={(e) => setInfo({ ...info, title: e.target.value })}
          placeholder="Products"
          autoFocus
          margin="dense"
          name="title"
          label="Title"
          type="text"
          fullWidth
          sx={textFieldSx}
        />
        <TextField
          value={info.desc}
          onChange={(e) => setInfo({ ...info, desc: e.target.value })}
          margin="dense"
          name="desc"
          label="Description"
          type="text"
          fullWidth
          multiline
          rows={2}
          sx={textFieldSx}
        />
        <TextField
          value={info.ButtonText}
          onChange={(e) => setInfo({ ...info, ButtonText: e.target.value })}
          margin="dense"
          name="buttonText"
          label="Button text"
          type="text"
          fullWidth
          placeholder="Shop now"
          sx={textFieldSx}
        />

        <InputFileUpload setInfo={setInfo} info={info} />
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          pb: 2.5,
          bgcolor: "white",
        }}
      >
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
        onChange={(e) => setInfo({ ...info, image: e.target.files?.[0] })}
      />
    </Button>
  );
}
