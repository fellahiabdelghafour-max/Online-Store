import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { Id } from "../../../convex/_generated/dataModel";
import { fetchMutation } from "convex/nextjs";
import { api } from "../../../convex/_generated/api";
import { useToastContext } from "../../../cotext/snack-bar-context";

export default function DeleteBannerCard({
  open,
  setOpen,
  id,
}: {
  open: { openCreate: boolean; openDelete: boolean; openEdite: boolean };
  setOpen: (open: { openCreate: boolean; openDelete: boolean; openEdite: boolean }) => void;
  id: Id<"bannerCard"> | undefined;
}) {
  const handleClose = () => {
    setOpen({ ...open, openDelete: false });
  };
  const [isPending, startTransition] = React.useTransition();
  const Toast = useToastContext();
  if (!Toast) return;
  const { setOpenT, setMessage, setTypeM } = Toast;

  const handleSubmit = () => {
    try {
      startTransition(async () => {
        if (id) await fetchMutation(api.Functions.bannerCard.deleteBannerCardById, { id });
        setMessage("Deleted successfully");
        setTypeM("success");
        setOpenT(true);
        handleClose();
      });
    } catch (error) {
      setTypeM("error");
      console.log(error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : typeof error === "string"
            ? error
            : "An unexpected error occurred";
      setMessage(errorMessage);
    }
  };

  return (
    <Dialog
      open={open.openDelete}
      onClose={handleClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      role="alertdialog"
      slotProps={{
        paper: {
          sx: {
            bgcolor: "background.paper",
            borderRadius: "12px",
            minWidth: "380px",
          },
        },
      }}
    >
      <DialogTitle
        id="alert-dialog-title"
        sx={{ color: "black", fontWeight: 600 ,bgcolor:"white"}}
      >
        Delete banner card?
      </DialogTitle>

      <DialogContent sx={{ color: "black", bgcolor:'white'}}>
        <DialogContentText id="alert-dialog-description" sx={{ color: "black", bgcolor:'white'}}>
          Are you sure? If you delete this banner now, you cannot restore it later.
        </DialogContentText>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1, bgcolor:"white" }}>
        <Button
          onClick={handleClose}
          autoFocus
          variant="outlined"
          sx={{color:'black'}}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          color="error"
          onClick={handleSubmit}
          loading={isPending}
          loadingPosition="start"
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
}