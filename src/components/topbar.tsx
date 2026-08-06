import { useNavigate } from "@tanstack/react-router";
import { Bell, Moon, Search, Sun, UserRound } from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useTheme } from "@/hooks/use-theme";
import { TOOLS } from "@/lib/tools";

const notifications = [
  {
    title: "Welcome to your AI workspace",
    body: "All five AI tools are unlocked — no sign-up required.",
  },
  {
    title: "Session-only by design",
    body: "Generated content lives in this browser tab and is never stored.",
  },
  {
    title: "Tip: try the Task Planner",
    body: "Paste your whole to-do list and get a realistic schedule back.",
  },
];

export function Topbar() {
  const { theme, toggle } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();

  const destinations = useMemo(
    () => [
      { name: "Dashboard", path: "/" },
      ...TOOLS.map((t) => ({ name: t.name, path: t.path })),
      { name: "Help", path: "/help" },
      { name: "About", path: "/about" },
    ],
    [],
  );

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b bg-background/80 px-3 backdrop-blur-xl sm:px-5">
      <SidebarTrigger className="shrink-0" />

      <button
        type="button"
        onClick={() => setSearchOpen(true)}
        className="ml-1 flex min-w-0 flex-1 items-center gap-2 rounded-full border bg-card px-3.5 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-accent/50 sm:max-w-sm"
      >
        <Search className="size-4 shrink-0" />
        <span className="truncate">Search tools and pages…</span>
      </button>

      <div className="ml-auto flex shrink-0 items-center gap-1">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
              <Bell className="size-4" />
              <span className="absolute right-2 top-2 size-2 rounded-full bg-coral" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <div className="border-b px-4 py-3">
              <p className="text-sm font-semibold">Notifications</p>
            </div>
            <ul className="divide-y">
              {notifications.map((n) => (
                <li key={n.title} className="px-4 py-3">
                  <p className="text-sm font-medium">{n.title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{n.body}</p>
                </li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>

        <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={toggle}>
          {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </Button>

        <Badge
          variant="secondary"
          className="hidden gap-1.5 rounded-full py-1.5 pl-1.5 pr-3 sm:inline-flex"
        >
          <span className="grid size-5 place-items-center rounded-full bg-primary text-primary-foreground">
            <UserRound className="size-3" />
          </span>
          Guest user
        </Badge>
      </div>

      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="overflow-hidden p-0 sm:max-w-lg">
          <DialogHeader className="sr-only">
            <DialogTitle>Search</DialogTitle>
          </DialogHeader>
          <Command>
            <CommandInput placeholder="Search AI tools and pages…" />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Go to">
                {destinations.map((d) => (
                  <CommandItem
                    key={d.path}
                    value={d.name}
                    onSelect={() => {
                      setSearchOpen(false);
                      void navigate({ to: d.path });
                    }}
                  >
                    {d.name}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </header>
  );
}
