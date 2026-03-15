"use client";

import { Search } from "lucide-react";
import { Input } from "./ui/input";

type SearchBarProps = React.InputHTMLAttributes<HTMLInputElement>;

export default function SearchBar(props: SearchBarProps) {
  return (
    <div className="relative">
      <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
      <Input
        type="search"
        className="w-full rounded-full bg-muted pl-4 pr-10 py-2 h-12 text-base"
        {...props}
      />
    </div>
  );
}
