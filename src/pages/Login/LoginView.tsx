import { Button } from "@mui/material"
import { useAuth } from "../../hooks/useAuth"
import type { UserLogin } from "../../data/Entities/UserLogin";

export const LoginView = () => {
  const { loginAsync } = useAuth();
  return (
    <>
        <div>LoginView</div>
        <Button onClick={ () => loginAsync({
            Username: "test",
            Password: "test"
        } as UserLogin).then(() => console.log("Logged in successfully")).catch(err => console.error("Login failed", err)) }>
            Login
        </Button>
    </>
  )
}
