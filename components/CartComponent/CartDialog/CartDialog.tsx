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
import { useToastContext } from "../../../cotext/snack-bar-context";
import { authClient } from "../../../lib/auth-client";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";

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



interface ProductProps{
    FullName: string,
  phoneN: number|'',
  wilaya: string,
  Daira: string,
  City: string
}

export const emptyInfo:  ProductProps= {
  FullName: "",
  phoneN: '',
  wilaya: "",
  Daira: "",
  City: "",
};

export default function CartDialog({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const createOrderMutation = useMutation(api.Functions.order.CreateOrder);
  const [info, setInfo] =
    React.useState< ProductProps>(emptyInfo);
  const [isPending, startTransition] = React.useTransition();
  const Toast = useToastContext();
  if (!Toast) return;
  const { setOpenT, setMessage, setTypeM } = Toast;
  const { data } = authClient.useSession();
  const handleClose = () => {
    setOpen(false);
    setInfo(emptyInfo);
  };

  function CreateOrder() {
    if (!data?.user.id) return;

    try {
      createOrderMutation({
        UserId: data.user.id,
        Wilaya: info.wilaya,
        Daira: info.Daira,
        City: info.City,
        PhoneN: info.phoneN,
        FullName: info.FullName,
      });
    } catch (error) {
      console.log(error);
    }
  }
  const handleSubmit = () => {
    if (
      info.FullName === "" ||
      (info.phoneN).toString().length !== 9 ||
      info.wilaya === "" ||
      info.Daira === "" ||
      info.City === ""
    ) {
      setTypeM("warning");
      setMessage("Please fill all spaces correctly");
      setOpenT(true);
      return;
    }
    try {
      startTransition(() => {
        CreateOrder();
        setTypeM("success");
        setMessage("Order created successfully");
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
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle
        sx={{ color: "#000000", fontWeight: 600, pb: 1, bgcolor: "white" }}
      >
        Add new product
      </DialogTitle>

      <DialogContent sx={{ pt: 1, bgcolor: "white" }}>
        <DialogContentText sx={{ color: "#555555", mb: 2 }}>
          Enter product information.
        </DialogContentText>

        <TextField
          value={info.FullName}
          onChange={(e) => setInfo({ ...info, FullName: e.target.value })}
          placeholder="Enter your full name"
          autoFocus
          margin="dense"
          name="name"
          label="Full Name"
          type="text"
          fullWidth
          sx={textFieldSx}
        />

        <TextField
          value={info.wilaya}
          onChange={(e) => setInfo({ ...info, wilaya: e.target.value })}
          margin="dense"
          name="desc"
          label="Wilaya"
          type="text"
          fullWidth
          multiline
          rows={2}
          placeholder="Enter your Wilaya"
          sx={textFieldSx}
        />

        <TextField
          value={info.Daira}
          onChange={(e) => setInfo({ ...info, Daira: e.target.value })}
          margin="dense"
          name="desc"
          label="Daira"
          type="text"
          fullWidth
          multiline
          rows={2}
          placeholder="Enter your Daira"
          sx={textFieldSx}
        />
        <TextField
          value={info.City}
          onChange={(e) => setInfo({ ...info, City: e.target.value })}
          margin="dense"
          name="desc"
          label="City"
          type="text"
          fullWidth
          multiline
          rows={2}
          placeholder="Enter your City"
          sx={textFieldSx}
        />
        <TextField
          value={info.phoneN}
          onChange={(e) => setInfo({ ...info, phoneN:e.target.value===''?'':e.target.value.length>9?info.phoneN: Number(e.target.value) })}
          margin="dense"
          name="price"
          label="Phone Number"
          type="Phone Number"
          fullWidth
          placeholder="5XXXXXXXX"
          sx={textFieldSx}
        />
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
