import { AuthForm } from "@/components/auth/auth-form";

export default function LoginPage() {
  return (
    <div className="grid min-h-[70vh] place-items-center">
      <AuthForm mode="login" />
    </div>
  );
}
