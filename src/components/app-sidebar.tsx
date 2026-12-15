"use client";

import { useState } from "react";
import {
  ChevronLeftIcon,
  CreditCardIcon,
  CrownIcon,
  FolderOpenIcon,
  HistoryIcon,
  KeyIcon,
  LogOutIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const menuItems = [
  {
    title: "Workflows",
    icon: FolderOpenIcon,
    url: "/workflows",
  },
  {
    title: "Credentials",
    icon: KeyIcon,
    url: "/credentials",
  },
  {
    title: "Executions",
    icon: HistoryIcon,
    url: "/executions",
  },
];

const ROW = 44;

export const AppSidebar = () => {
  const [open, setOpen] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  const activeIndex = menuItems.findIndex((item) =>
    item.url === "/" ? pathname === "/" : pathname?.startsWith(item.url)
  );

  const handleSignOut = () => {
    authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/signin");
        },
      },
    });
  };

  return (
    <aside
      aria-label="Main navigation"
      className={cn(
        "sticky top-0 flex h-svh shrink-0 flex-col border-r bg-muted/30 p-2 text-foreground transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        open ? "w-56" : "w-15"
      )}
    >
      {/* Brand Header */}
      <Link
        href="/"
        prefetch
        title={open ? undefined : "NeuralNode"}
        className="flex h-11 items-center gap-3 overflow-hidden rounded-lg px-2.5 outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Image
          src="/logos/logo.svg"
          alt="NeuralNode"
          width={24}
          height={24}
          className="size-6 shrink-0"
        />
        <span
          className={cn(
            "whitespace-nowrap text-sm font-semibold tracking-tight transition-opacity duration-200",
            open ? "opacity-100 delay-100" : "opacity-0"
          )}
        >
          NeuralNode
        </span>
      </Link>

      {/* Main Navigation */}
      <nav className="mt-3 flex-1">
        <ul className="relative">
          {activeIndex !== -1 && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 rounded-lg bg-background shadow-sm ring-1 ring-border transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{
                height: ROW - 4,
                transform: `translateY(${activeIndex * ROW + 2}px)`,
              }}
            />
          )}

          {menuItems.map((item) => {
            const isActive =
              item.url === "/"
                ? pathname === "/"
                : Boolean(pathname?.startsWith(item.url));

            return (
              <li key={item.title} style={{ height: ROW }}>
                <Link
                  href={item.url}
                  prefetch
                  title={open ? undefined : item.title}
                  aria-label={item.title}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative flex h-full w-full items-center gap-3 overflow-hidden rounded-lg px-3 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <item.icon
                    className="size-4.5 shrink-0"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span
                    className={cn(
                      "whitespace-nowrap transition-opacity duration-200",
                      open ? "opacity-100 delay-100" : "opacity-0"
                    )}
                  >
                    {item.title}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer Actions */}
      <div className="mt-auto flex flex-col gap-1 border-t border-border/60 pt-2">
        <button
          type="button"
          title={open ? undefined : "Upgrade to Pro"}
          aria-label="Upgrade to Pro"
          onClick={() => {}}
          className="flex h-10 w-full items-center gap-3 overflow-hidden rounded-lg px-3 text-sm text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <CrownIcon
            className="size-4.5 shrink-0"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <span
            className={cn(
              "whitespace-nowrap transition-opacity duration-200",
              open ? "opacity-100 delay-100" : "opacity-0"
            )}
          >
            Upgrade to Pro
          </span>
        </button>

        <button
          type="button"
          title={open ? undefined : "Billing Portal"}
          aria-label="Billing Portal"
          onClick={() => {}}
          className="flex h-10 w-full items-center gap-3 overflow-hidden rounded-lg px-3 text-sm text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <CreditCardIcon
            className="size-4.5 shrink-0"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <span
            className={cn(
              "whitespace-nowrap transition-opacity duration-200",
              open ? "opacity-100 delay-100" : "opacity-0"
            )}
          >
            Billing Portal
          </span>
        </button>

        <button
          type="button"
          title={open ? undefined : "Sign out"}
          aria-label="Sign out"
          onClick={handleSignOut}
          className="flex h-10 w-full items-center gap-3 overflow-hidden rounded-lg px-3 text-sm text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <LogOutIcon
            className="size-4.5 shrink-0"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <span
            className={cn(
              "whitespace-nowrap transition-opacity duration-200",
              open ? "opacity-100 delay-100" : "opacity-0"
            )}
          >
            Sign out
          </span>
        </button>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
          className="mt-1 flex h-10 w-full items-center gap-3 overflow-hidden rounded-lg px-3 text-sm text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronLeftIcon
            className={cn(
              "size-4.5 shrink-0 transition-transform duration-300",
              !open && "rotate-180"
            )}
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <span
            className={cn(
              "whitespace-nowrap transition-opacity duration-200",
              open ? "opacity-100 delay-100" : "opacity-0"
            )}
          >
            Collapse
          </span>
        </button>
      </div>
    </aside>
  );
};