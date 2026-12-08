import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { ThemeProvider, ThemeToggle } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Nav, NavItem } from "@/components/nav";
import { Separator } from "@/components/ui/separator";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {

  const items: NavItem[] = [
    {
      href: "",
      title: "About",
    }
  ];
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", geist.variable)}
    >
      <body>
        <ThemeProvider>
          <header className="pt-2 sticky top-0">
            <div className="flex max-w-3xl mx-auto justify-between p-4 border bg-background gap-2">
              <div className="logo text-primary flex justify-center font-black text-xl items-center size-8 border">
                H
              </div>
              <div className="flex-1" />
              <Nav items={items} className="px-2" />
              <Separator orientation="vertical" />
              <ThemeToggle />
            </div>
          </header>
          <div className="max-w-3xl border-x mx-auto">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
