import { AuthForm } from "@/components/auth/auth-form";

export default function SignupPage() {
  return (
    <div className="grid min-h-[70vh] place-items-center">
      <AuthForm mode="signup" />
    </div>
  );
}
