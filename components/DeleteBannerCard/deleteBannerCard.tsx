import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { Id } from "../../convex/_generated/dataModel";
import { fetchMutation } from "convex/nextjs";
import { api } from "../../convex/_generated/api";

export default function DeleteBannerCard({
  open,
  setOpen,
  id,
}: {
  open: { openCreate: boolean; openDelete: boolean };
  setOpen: ({
    openCreate,
    openDelete,
  }: {
    openCreate: boolean;
    openDelete: boolean;
  }) => void;
  id: Id<"bannerCard"> | undefined;
}) {
  const handleClose = () => {
    setOpen({ ...open, openDelete: false });
  };

  const handleSubmit = async () => {
    if (id) await fetchMutation(api.bannerCard.deleteBannerCardById, { id });
    handleClose();
  };
  return (
    <React.Fragment>
      <Dialog
        open={open.openDelete}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">
          {"Use Google's location service?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Let Google help apps determine location. This means sending
            anonymous location data to Google, even when no apps are running.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} autoFocus>
            cancel
          </Button>
          <Button color="error" onClick={handleSubmit}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
