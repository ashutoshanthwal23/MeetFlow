import { ReactNode } from "react";
import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Inter } from "next/font/google";

import "@stream-io/video-react-sdk/dist/css/styles.css";
import "react-datepicker/dist/react-datepicker.css";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MeetFlow",
  description: "Video calling App",
  icons: {
    icon: "/icons/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <ClerkProvider
  appearance={{
    layout: {
      socialButtonsVariant: "blockButton", // 👈 IMPORTANT (iconButton causes issues)
    },
    variables: {
      colorText: "#E5E7EB",
      colorPrimary: "#4F46E5",
      colorBackground: "#0B1120",
      colorInputBackground: "#111827",
      colorInputText: "#F9FAFB",
    },
    elements: {
      /* Card */
      card: {
        backgroundColor: "#0B1120",
        border: "1px solid #1F2937",
      },

      /* 🔥 FORCE ALL SOCIAL BUTTONS VISIBLE */
      socialButtonsBlockButton: {
        backgroundColor: "#FFFFFF",
        color: "#000000",
        border: "1px solid #D1D5DB",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
      },

      /* 🔥 FORCE ICON VISIBILITY */
      socialButtonsBlockButtonIcon: {
        filter: "invert(1)", // makes dark icon visible
      },

      /* specifically GitHub */
      socialButtonsBlockButton__github: {
        backgroundColor: "#FFFFFF",
        color: "#000000",
      },
    },
  }}
>
        <body className={`${inter.className} bg-dark-2`}>
          <Toaster />
          {children}
        </body>
      </ClerkProvider>
    </html>
  );
}
