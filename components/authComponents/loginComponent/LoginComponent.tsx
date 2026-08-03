"use client";

import Box from "@mui/material/Box";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useState } from "react";
import { Button, Card, IconButton, Stack, Typography } from "@mui/material";
import EastIcon from "@mui/icons-material/East";
import Link from "next/link";
import { useAuthContext } from "../../../cotext/auth_context";
import useAuth from "../../../hook/useAuth/useAuth";
import { redirect } from "next/navigation";

export default function LoginComopnent() {
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const AuthContext = useAuthContext();
  const AuthHook = useAuth();
  const SignIn = AuthHook?.SignIn;
  const isPending = AuthHook?.isPending;
  if (!AuthContext) return;
  const { InInfo, setInInfo } = AuthContext;

  return (
    <Box
      sx={{
        minWidth: "90%",
        minHeight: "100%",
        bgcolor: "background.default",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        py: { xs: 6, md: 10 },
        px: { xs: 2, sm: 4, md: 6 },
        gap: 3,
        flexDirection: "column",
      }}
    >
      <Stack direction={"row"} spacing={1} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            width: "30px",
            height: "30px",
            bgcolor: "#2d6bfd",
            borderRadius: "3px",
          }}
        ></Box>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "30px",
          }}
        >
          Meridian
        </Typography>
      </Stack>

      <Typography
        sx={{
          fontWeight: 600,
          fontSize: "20px",
          color: "text.disabled",
        }}
      >
        Create your account
      </Typography>
      <Card
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          justifyContent: "center",
          p: { xs: 3, sm: 4 },
          m: 1,
          gap: 2,
          width: "100%",
          maxWidth: { xs: 300, sm: 400, md: 520 },
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "0px 0px 7px 1px #828282",
          borderRadius: 4,
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: "16px", sm: "18px", md: "22px" },
            fontWeight: 700,
            color: "text.primary",
          }}
        >
          Email address
        </Typography>
        <TextField
          value={InInfo.Email}
          onChange={(e) => {
            setInInfo({ ...InInfo, Email: e.target.value });
          }}

          placeholder="you@eaxample.com"
          label="Email address"
          fullWidth
          sx={{
            bgcolor: "background.default",
            borderRadius: 2,
            "& .MuiOutlinedInput-root": {
              color: "text.primary",
            },
            "& .MuiInputLabel-root": {
              color: "text.disabled",
            },
            "& .MuiInputLabel-root.Mui-focused": {
              color: "text.disabled",
            },
          }}
        />
        <Stack direction={"row"} sx={{ justifyContent: "space-between" }}>
          <Typography
            sx={{
              fontSize: { xs: "16px", sm: "18px", md: "22px" },
              fontWeight: 700,
              color: "text.primary",
            }}
          >
            Password
          </Typography>
          <Typography
           onClick={()=>{console.log('This feature will be available soon.')}}
            sx={{
              alignSelf: "flex-end",
              color: "#3590ff",
              fontSize: "17px",
              ":hover": {
                cursor: "pointer",
                textDecoration: "underline",
                textShadow: "0px 0px 3px #3590ff",
              },
            }}
          >
            Forget password?
          </Typography>
        </Stack>

        <FormControl
          fullWidth
          sx={{ m: 0, bgcolor: "background.default" }}
          variant="outlined"
        >
          <InputLabel sx={{ color: "text.disabled" }}>Password</InputLabel>
          <OutlinedInput
            value={InInfo.Password}
            onChange={(e) => {
              setInInfo({ ...InInfo, Password: e.target.value });
            }}

            placeholder="*************"
            fullWidth
            type={showPassword ? "text" : "password"}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label={
                    showPassword ? "hide the password" : "display the password"
                  }
                  onClick={handleClickShowPassword}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
            label="Password"
          />
        </FormControl>
        <Button
          loading={isPending}
          loadingPosition="start"
          onClick={()=>{SignIn?.();redirect('/')}}
          variant="contained"
          sx={{
            alignSelf: "stretch",
            py: 1.5,
            mt: 1,
            fontWeight: 700,
          }}
        >
          Sign in
          <EastIcon />
        </Button>
      </Card>
      <Stack direction={"row"} spacing={1}>
        <Typography
          sx={{ fontSize: "18px", fontWeight: 600, color: "text.disabled" }}
        >
          {"Don't have an account?"}
        </Typography>
        <Link href={"/auth/signup"} style={{ textDecoration: "none" }}>
          <Typography
            sx={{
              fontSize: "17px",
              color: "#3590ff",
              fontWeight: 600,
              ":hover": {
                cursor: "pointer",
                textDecoration: "underline",
                textShadow: "0px 0px 3px #3590ff",
              },
            }}
          >
            Create one
          </Typography>
        </Link>
      </Stack>
    </Box>
  );
}
