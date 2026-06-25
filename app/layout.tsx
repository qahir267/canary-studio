import type { Metadata } from "next";
import { auth } from "@/auth";
import { AuthSessionProvider } from "@/components/auth/auth-session-provider";
import { StudioShell } from "@/components/dashboard/studio-shell";
import { ThemeProvider } from "@/components/ui";
import { appConfig } from "@/config/app";
import "./globals.css";

export const metadata: Metadata = {
  title: appConfig.name,
  description: appConfig.description,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <html lang="en">
      <body>
        <AuthSessionProvider session={session}>
          <ThemeProvider>
            <StudioShell session={session}>{children}</StudioShell>
          </ThemeProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
