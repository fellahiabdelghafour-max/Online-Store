"use client";

import { useState, useTransition } from "react";
import { useAuthContext } from "../../cotext/auth_context";
import { authClient } from "../../lib/auth-client";
import { useToastContext } from "../../cotext/snack-bar-context";
import { useRouter } from "next/navigation";

export default function useAuth() {
  const Auth = useAuthContext();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const ToastContext=useToastContext();
  const router=useRouter()
  if (!Auth || !ToastContext) return;
  const { InInfo, setInInfo, UpInfo, setUpInfo } = Auth;
  const {setOpenT,setMessage,setTypeM}=ToastContext;

  function SignUp() {
    const normalizedEmail = UpInfo.Email.trim().toLowerCase();
    setError(null);

      try{
    startTransition(async () => {
      await authClient.signUp.email({
        password: UpInfo.Password,
        email: normalizedEmail,
        name:UpInfo.UserName
      });
     }); 
      setMessage('Welcom');
      setTypeM('success');
      setOpenT(true);
      setUpInfo({
        Email:'',
        Password:'',
        UserName:'',
      })
      router.push('/');
  }catch(error){
      const M= error instanceof Error?
         error.message:
         typeof error==='string'?
         error:
         'UnExprected Error';
               setMessage(M);
      setTypeM('error');
      setOpenT(true);
  }
  }

  function SignIn() {
    const normalizedEmail = InInfo.Email.trim().toLowerCase();
    setError(null);
  try{
    startTransition(async () => {
      await authClient.signIn.email({
        password: InInfo.Password,
        email: normalizedEmail,
      });
     }); 
      setMessage('Welcom');
      setTypeM('success');
      setOpenT(true);
            setInInfo({
        Email:'',
        Password:'',
      })
      router.push('/');
  }catch(error){
      const M= error instanceof Error?
         error.message:
         typeof error==='string'?
         error:
         'UnExprected Error';
               setMessage(M);
      setTypeM('error');
      setOpenT(true);
  }





    
  }

  function SignOut() {
    startTransition(async () => {
      await authClient.signOut({});
    });
  }

  return { SignOut, SignIn, SignUp, isPending, error };
}
