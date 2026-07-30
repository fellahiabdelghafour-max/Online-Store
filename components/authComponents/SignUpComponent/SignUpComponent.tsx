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

import { useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { redirect } from "next/navigation";

export default function SingUpComopnent() {
  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const Auth = useAuthContext();
  const UpInfo = Auth?.UpInfo;
  const setUpInfo = Auth?.setUpInfo;
  const userExist=useQuery(api.Functions.debugListUsers.checkEmailExists,{email:UpInfo?.Email ?? ''})
  const createEmailVerificationCode=useMutation(api.Functions.emailVerify.createEmailVerification)
  if (!(UpInfo && setUpInfo)) return;

   function transferToVerification(){
       if(UpInfo?.Email===''||UpInfo?.Password===''||UpInfo?.UserName===''){
            console.log('please fill all gaps')
       }
       else if(userExist){
             console.log('this user already exist')
       }
       else{
           const email=UpInfo?.Email ?? ''
           createEmailVerificationCode({email:email})
           redirect('/auth/verifyEmail');
       }
   }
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
          Full User
        </Typography>
        <TextField
          value={UpInfo.UserName}
          onChange={(e) => {
            setUpInfo({ ...UpInfo, UserName: e.target.value });
          }}
          placeholder="Enter the user name"
          label="Full User"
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
          value={UpInfo.Email}
          onChange={(e) => {
            setUpInfo({ ...UpInfo, Email: e.target.value });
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
        <Typography
          sx={{
            fontSize: { xs: "16px", sm: "18px", md: "22px" },
            fontWeight: 700,
            color: "text.primary",
          }}
        >
          Password
        </Typography>
        <FormControl
          fullWidth
          sx={{ m: 0, bgcolor: "background.default" }}
          variant="outlined"
        >
          <InputLabel sx={{ color: "text.disabled" }}>Password</InputLabel>
          <OutlinedInput
            value={UpInfo.Password}
            onChange={(e) => {
              setUpInfo({ ...UpInfo, Password: e.target.value });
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
          onClick={transferToVerification}
          variant="contained"
          sx={{
            alignSelf: "stretch",
            py: 1.5,
            mt: 1,
            fontWeight: 700,
          }}
        >
          Create Account
          <EastIcon />
        </Button>
      </Card>
      <Stack direction={"row"} spacing={1}>
        <Typography
          sx={{ fontSize: "18px", fontWeight: 600, color: "text.disabled" }}
        >
          already have an account ?
        </Typography>
        <Link href={"/auth/login"} style={{ textDecoration: "none" }}>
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
            Sign In
          </Typography>
        </Link>
      </Stack>
    </Box>
  );
}
