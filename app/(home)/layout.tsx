import type { Metadata } from "next";
import "../globals.css";

import { Menu } from "lucide-react";
import Link from "next/link";
import { ThemeProvider } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  // DropdownMenuLabel,
  // DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { inconsolata, limelight, zenKakuGothicNew } from "@/utils/fonts";

export const metadata: Metadata = {
  title: "Limbre.net",
  description: "W.I.P",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="jp"
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        // "font-sans",
        zenKakuGothicNew.variable,
        inconsolata.variable,
      )} //, inter.variable)}
    >
      <body
        className={cn(
          "min-h-full flex flex-col",
          // "bg-white dark:bg-black",
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div
            className={cn("flex flex-col h-screen flex-1", limelight.className)}
          >
            <div className="h-0 sticky top-0">
              <header className="TopBar flex flex-col">
                <Card className="py-0 rounded-xs">
                  <div className={cn("flex flex-1 p-2")}>
                    <Link href="/" className="flex items-center">
                      <div className="flex font-bold text-2xl text-center justify-center px-2">
                        Limbre.net
                      </div>
                    </Link>
                    <NaviMenu />
                  </div>
                  {/* <Separator /> */}
                </Card>
              </header>
            </div>

            {/* main scroll area */}
            {/* <div className="overflow-auto"></div> */}
            <div className="flex flex-col items-center justify-center w-full top-0 min-h-screen pt-12.5">
              {/* <header className="TopBar flex flex-col absolute top-0 left-0 right-0 z-10 h-12.5 w-full sticky"> */}

              <main
                className={cn(
                  "flex-1 w-full max-w-180 justify-between lg:max-w-4xl md:px-0 px-4",
                  zenKakuGothicNew.className,
                )}
              >
                {children}
              </main>
              <footer
                className={cn(
                  "w-full max-w-3xl justify-between lg:max-w-4xl md:px-0 px-4 mt-2",
                )}
              >
                <Separator />

                <div className="flex flex-col justify-between items-center w-full">
                  <div className="flex py-2">
                    <div>test footer</div>
                  </div>
                </div>
              </footer>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

const NaviMenu = () => {
  return (
    <>
      {/* link list */}
      <div className="ml-auto items-center gap-4 hidden md:flex">
        <Link href="/">
          <div>menu1</div>
        </Link>
        <Link href="/">
          <div>menu2</div>
        </Link>
        <Link href="/">
          <div>menu3</div>
        </Link>
        <Link href="/">
          <div>menu4</div>
        </Link>
        <Link href="/">
          <div>menu5</div>
        </Link>
      </div>

      {/* hamburger menu */}
      <div className="ml-auto items-center gap-10 flex md:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button data-slot="dropdown-menu-trigger" variant="outline">
                <Menu />
                {/* Menu */}
              </Button>
            }
          ></DropdownMenuTrigger>
          <DropdownMenuContent
            className={`md:hidden block ${limelight.className}`}
          >
            <DropdownMenuGroup>
              {/* <DropdownMenuLabel>My Account</DropdownMenuLabel> */}
              <DropdownMenuItem>
                <Link href="/" className="w-full">
                  <div>menu1</div>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/" className="w-full">
                  <div>menu2</div>
                </Link>
              </DropdownMenuItem>
              {/* </DropdownMenuGroup> */}
              {/* <DropdownMenuSeparator /> */}
              {/* <DropdownMenuGroup> */}
              <DropdownMenuItem>
                <Link href="/" className="w-full">
                  <div>menu3</div>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/" className="w-full">
                  <div>menu4</div>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  );
};
