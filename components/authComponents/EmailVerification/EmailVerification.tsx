"use client";
import { Box, Button, Card, TextField, Typography } from "@mui/material";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useState } from "react";
import { useAuthContext } from "../../../cotext/auth_context";
import useAuth from "../../../hook/useAuth/useAuth";
import { redirect } from "next/navigation";

export default function EmailVerification() {
  const AuthHook = useAuth();
  const SignUp = AuthHook?.SignUp;
  const isPending = AuthHook?.isPending;
  const AuthContext = useAuthContext();
  const Email = AuthContext?.UpInfo.Email ?? "";
  const EmailV = useQuery(api.Functions.emailVerify.getEmailVerification, {
    email: Email,
  });
  console.log(EmailV);
  const [code, setCode] = useState<number | "">();
  if (!EmailV) return;

  function Create() {
    if (code === EmailV?.code && EmailV?.ExpiredAt && Date.now()<EmailV?.ExpiredAt) {
      SignUp?.();
      redirect('/');
    }
  }

  return (
    <Box sx={{ width: "100vw", height: "100vh",bgcolor:'background.default',justifyContent:'center',alignItems:'center' }}>
      <Card>
        <Typography>
          We sent a code verification to your email which is consisting of 6
          digits please enter it to verify the email
        </Typography>
        <TextField
          sx={{
            fontSize:'60px'
          }}
          placeholder="******"
          label="Code"
          type="number"
          value={code}
          onChange={(e) =>
            setCode(
              e.target.value.length >= 7
                ? code
                : Number(e.target.value) === 0
                  ? ""
                  : Number(e.target.value),
            )
          }
        />
        <Button
          loading={isPending}
          loadingPosition="start"
          onClick={Create}
          variant="contained"
          sx={{
            alignSelf: "stretch",
            py: 1.5,
            mt: 1,
            fontWeight: 700,
          }}
        >
          Verify
        </Button>
      </Card>
    </Box>
  );
}
