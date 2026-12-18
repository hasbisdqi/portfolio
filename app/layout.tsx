import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { ThemeProvider, ThemeToggle } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Nav, NavItem } from "@/components/nav";
import { Separator } from "@/components/ui/separator";
import { TooltipProvider } from "@/components/ui/tooltip";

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
      href: "#about",
      title: "About",
    },
    {
      href: "#projects",
      title: "Projects",
    },
    {
      href: "#exp",
      title: "Experience",
    },
    {
      href: "#contact",
      title: "Contact",
    },
  ];
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", geist.variable)}
    >
      <body>
        <ThemeProvider>
          <TooltipProvider>
            <header className="pt-1 sticky top-0 bg-background">
              <div className="relative left-1/2 w-screen -translate-x-1/2">
                <Separator />
              </div>
              <div className="flex max-w-3xl mx-auto justify-between px-2 py-2 border-x bg-background gap-2">
                <Button size={'icon'} variant={'outline'}>
                  <div className="logo text-primary text-center flex justify-center items-center size-full font-black text-xl">
                    H
                  </div>
                </Button>
                <div className="flex-1" />
                <Nav items={items} className="px-2" />
                <Separator orientation="vertical" />
                <ThemeToggle />
              </div>
              <div className="relative left-1/2 w-screen -translate-x-1/2">
                <Separator />
              </div>
            </header>
            <div className="max-w-3xl border-x mx-auto">
              {children}
            </div>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
