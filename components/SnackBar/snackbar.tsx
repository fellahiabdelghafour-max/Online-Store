'use client'
import Snackbar, { SnackbarCloseReason } from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { useToastContext } from '../../cotext/snack-bar-context';

export default function CustomizedSnackbars() {
    const Toast=useToastContext()
      if(!Toast) return;
      const {openT,setOpenT, message, typeM}=Toast



  const handleClose = (
    event?: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpenT(false);
  };

  return (
    <div>
      <Snackbar open={openT} autoHideDuration={6000} onClose={handleClose}>
        <Alert
          onClose={handleClose}
          severity={typeM}
          variant="filled"
          sx={{ width: '100%',color:'#fff' }}
        >
          {message}
        </Alert>
      </Snackbar>
    </div>
  );
}
