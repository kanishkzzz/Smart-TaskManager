import {
  Search,
  Bell
} from "lucide-react"

import {
  Avatar,
  AvatarFallback
} from "@/components/ui/avatar"

import { Input } from "@/components/ui/input"

import { Button } from "@/components/ui/button"

import { useAuth } from "@/context/AuthContext"

export default function Navbar() {

  const { user } = useAuth()

  return (

    <header className="h-[70px] border-b border-border/50 bg-background/70 backdrop-blur-xl px-6 flex items-center justify-between sticky top-0 z-50">

      <div>

        <h2 className="text-2xl font-bold tracking-tight">
          Dashboard
        </h2>

      </div>

      <div className="flex items-center gap-4">

        <div className="relative hidden md:block">

          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

          <Input
            placeholder="Search..."
            className="w-[250px] pl-10 bg-card border-border/50"
          />

        </div>

        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
        >

          <Bell className="h-5 w-5" />

        </Button>

        <div className="flex items-center gap-3 pl-2 border-l border-border/50">

          <div className="text-right hidden sm:block">

            <p className="text-sm font-medium">
              {user?.email?.split("@")[0]}
            </p>

            <p className="text-xs text-muted-foreground">
              {user?.email}
            </p>

          </div>

          <Avatar className="h-10 w-10 border border-border">

            <AvatarFallback className="bg-primary text-white font-semibold">

              {user?.email?.[0]?.toUpperCase()}

            </AvatarFallback>

          </Avatar>

        </div>

      </div>

    </header>
  )
}