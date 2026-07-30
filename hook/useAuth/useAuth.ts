"use client";

import { useState, useTransition } from "react";
import { useAuthContext } from "../../cotext/auth_context";
import { authClient } from "../../lib/auth-client";

export default function useAuth() {
  const Auth = useAuthContext();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  if (!Auth) return;
  const { InInfo, setInInfo, UpInfo, setUpInfo } = Auth;

  function SignUp() {
    const normalizedEmail = UpInfo.Email.trim().toLowerCase();
    setError(null);

    startTransition(async () => {
      const result = await authClient.signUp.email({
        name: UpInfo.UserName,
        password: UpInfo.Password,
        email: normalizedEmail,
      });

      if (result.error) {
        console.error("SignUp error:", result.error);
        setError(result.error.message || "Sign up failed");
        return;
      }

      console.log("SignUp success:", result.data);
      setUpInfo({
        UserName: "",
        Email: "",
        Password: "",
      });
    });
  }

  function SignIn() {
    const normalizedEmail = InInfo.Email.trim().toLowerCase();
    setError(null);

    startTransition(async () => {
      const result = await authClient.signIn.email({
        password: InInfo.Password,
        email: normalizedEmail,
      });

      if (result.error) {
        console.error("SignIn error:", result.error);
        setError(result.error.message || "Sign in failed");
        return;
      }

      console.log("SignIn success:", result.data);
      setInInfo({
        Email: "",
        Password: "",
      });
    });
  }

  function SignOut() {
    startTransition(async () => {
      await authClient.signOut({});
    });
  }

  return { SignOut, SignIn, SignUp, isPending, error };
}
