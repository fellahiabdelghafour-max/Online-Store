"use client";

import { useTransition } from "react";
import { useAuthContext } from "../../cotext/auth_context";
import { authClient } from "../../lib/auth-client";

export default function useAuth() {
  const Auth = useAuthContext();
  const [isPending, startTransition] = useTransition();
  if (!Auth) return;
  const { InInfo, setInInfo, UpInfo, setUpInfo } = Auth;
  function SignUp() {
    const normalizedEmail = UpInfo.Email.trim().toLowerCase();

    try {
      startTransition(() => {
       const result= authClient.signUp.email({
          name: UpInfo.UserName,
          password: UpInfo.Password,
          email: normalizedEmail,
        });
    console.log('reuslt:'+result)
      });
    } catch (error) {
      console.log('error:'+error);
    }
    setUpInfo({
      UserName: "",
      Email: "",
      Password: "",
    });
  }
  function SignIn() {
    const normalizedEmail = InInfo.Email.trim().toLowerCase();

    try {
      startTransition(() => {
        authClient.signIn.email({
          password: InInfo.Password,
          email: normalizedEmail,
        });
      });
    } catch (error) {
      console.log(error);
    }

    setInInfo({
      Email: "",
      Password: "",
    });
  }

  function SignOut() {
    startTransition(() => {
      authClient.signOut({});
    });
  }

  return { SignOut, SignIn, SignUp, isPending };
}
