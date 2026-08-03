/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { Box, Button, Card, TextField, Typography } from "@mui/material";
import { useAction, useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useEffect, useState, useTransition } from "react";
import { useAuthContext } from "../../../cotext/auth_context";
import useAuth from "../../../hook/useAuth/useAuth";
import { redirect } from "next/navigation";

export default function ForgetPassword() {
  const AuthHook = useAuth();
  const SignUp = AuthHook?.SignUp;
  const isPending = AuthHook?.isPending;
  const AuthContext = useAuthContext();
  const Email = AuthContext?.UpInfo.Email ?? "";
  const [onSend, startTransition] = useTransition();
  const EmailV = useQuery(api.Functions.emailVerify.getEmailVerification, {
    email: Email,
  });
  const [code, setCode] = useState("");
  const deleteEmailV = useMutation(
    api.Functions.emailVerify.deleteEmailVerification,
  );
  const incAttempts = useMutation(api.Functions.emailVerify.increaseAttempts);
  const sendVerificationCodeAction = useAction(
    api.Functions.sendEmail.sendVerificationEmail,
  );
  const regenerateCodeMutation = useMutation(
    api.Functions.emailVerify.regenerateCode,
  );
  const [errorM, setErrorM] = useState("");
  useEffect(() => {
    if (EmailV) {
      sendVerificationCodeAction({
        code: EmailV.code,
        email: EmailV.Email,
      });
    }
  }, [EmailV?.code]);
  if (!EmailV) return null;

  function Create() {
    if (Number(code) !== EmailV?.code && EmailV?._id) {
      incAttempts({ id: EmailV._id });
      setErrorM("wrong try an other code");
      if (EmailV.attempts >= 10) {
        setErrorM("you wrote a wrong code 10 times please resent new code");
      }
      setTimeout(() => setErrorM(""), 4000);
    } else if (EmailV?.ExpiredAt && Date.now() > EmailV.ExpiredAt) {
      setErrorM("currepted code resent New one");
      setTimeout(() => setErrorM(""), 4000);
    } else if (EmailV?.ExpiredAt) {
      deleteEmailV({ id: EmailV._id });
      SignUp?.();
      redirect("/");
    }
  }

  function RegenerateCode() {
    try {
      startTransition(() => {
        const id = EmailV?._id;
        if (id) {
          regenerateCodeMutation({ id: id });
          console.log("the code is regenrate");
        }
      });
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        bgcolor: "background.default",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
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
          sx={{ textAlign: "center", color: "text.primary", fontSize: "20px" }}
        >
          We have sent a 6-digit verification code to your email. Please enter
          it below to verify your email.
        </Typography>

        <TextField
          fullWidth
          placeholder="000000"
          label="Verification Code"
          type="text"
          inputMode="numeric"
          value={code}
          onChange={(e) => {
            const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 6);
            setCode(digitsOnly);
          }}
          sx={{
            "& input": {
              fontSize: "28px",
              letterSpacing: "8px",
              textAlign: "center",
              "&. MuiInputLabel-root": {
                color: "text.disabled",
              },
            },
          }}
        />

        <Button
          fullWidth
          loading={isPending}
          loadingPosition="start"
          onClick={Create}
          variant="contained"
          disabled={code.length !== 6}
          sx={{
            py: 1.5,
            fontWeight: 700,
            borderRadius: "10px",
          }}
        >
          Verify
        </Button>
        <Typography
          sx={{
            display: errorM !== "" ? "" : "none",
            color: "red",
            fontWeight: 600,
          }}
        >
          {errorM}
        </Typography>
        <Button
          onClick={RegenerateCode}
          loading={onSend}
          sx={{
            fontSize: "17px",
            color: "#3590ff",
            fontWeight: 600,
            display: EmailV.attempts > 1 ? "" : "none",
            ":hover": {
              cursor: "pointer",
              textDecoration: "underline",
              textShadow: "0px 0px 3px #3590ff",
            },
          }}
        >
          Resent Code
        </Button>
      </Card>
    </Box>
  );
}
