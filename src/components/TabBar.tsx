"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Quote, Moon, Heart, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "الرئيسية", icon: Home },
  { href: "/quotes", label: "حكم", icon: Quote },
  { href: "/dreams", label: "الأحلام", icon: Moon },
  { href: "/favorites", label: "المفضلة", icon: Heart },
  { href: "/settings", label: "الإعدادات", icon: Settings },
];

export default function TabBar() {
  const pathname = usePathname();

  return (
    <nav className="bg-background/80 backdrop-blur-sm border-t shadow-[0_-4px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_-4px_12px_rgba(255,255,255,0.05)]">
      <div className="mx-auto flex h-20 max-w-md justify-around">
        {navItems.map((item) => {
          const isActive = (pathname === "/" && item.href === "/") || (pathname.startsWith(item.href) && item.href !== "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 w-full text-text-gray transition-colors duration-200",
                isActive ? "text-accent" : "text-muted-foreground"
              )}
              aria-current={isActive ? "page" : undefined}
            >
              <item.icon className="h-6 w-6" strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
