"use server"
import { toActionResult, ActionError } from "@/app/helpers/actionResult";
import { signIn } from "@/app/auth";
import { LoginFormValues } from "@/schemas/loginSchema"
import { customFetch } from "@/app/helpers/customFetch";
export interface LoginResponse {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
  accessToken: string;
}
const apiUrl=`${process.env.BACK_END_URL}/api/users/login`
console.log(apiUrl)
async function loginActionImpl(
  payload: LoginFormValues
): Promise<LoginResponse> {
  const response = await customFetch(
    apiUrl,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    }
  );
  console.log(response)
  const data = await response.json();

  if (!response.ok) {
    throw new ActionError(data?.message || "Invalid email or password.");
  }
   
           await signIn("credentials", {
        accessToken: data.data.accessToken ,
        refreshToken: data.data.refreshToken ,
        email: data.data.user?.email ?? payload.email,
        // No server redirect: it throws NEXT_REDIRECT, which the client mutation reports as an error.
        redirect: false,
        })
       
  return data;
}

export async function loginAction(...args: Parameters<typeof loginActionImpl>) {
  return toActionResult(() => loginActionImpl(...args));
}
