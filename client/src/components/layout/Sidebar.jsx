import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  LogOut,
  Sparkles
} from "lucide-react"

import {
  useLocation,
  useNavigate
} from "react-router-dom"

import { Button } from "@/components/ui/button"

import { supabase } from "@/lib/supabase"

const navItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard"
  },
  {
    label: "Projects",
    icon: FolderKanban,
    path: "/projects"
  },
  {
    label: "Tasks",
    icon: CheckSquare,
    path: "/tasks"
  }
]

export default function Sidebar() {

  const navigate = useNavigate()

  const location = useLocation()

  async function handleLogout() {

    await supabase.auth.signOut()

    navigate("/auth")
  }

  return (

    <aside className="w-[280px] min-h-screen border-r border-border/50 bg-card/40 backdrop-blur-xl flex flex-col">

      <div className="h-[70px] border-b border-border/50 flex items-center px-6">

        <div className="flex items-center gap-3">

          <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-violet-500/30">

            <Sparkles className="h-5 w-5 text-white" />

          </div>

          <div>

            <h1 className="text-xl font-bold tracking-tight">
              TaskFlow
            </h1>

            <p className="text-xs text-muted-foreground">
              Project Management
            </p>

          </div>

        </div>

      </div>

      <div className="flex-1 p-4 space-y-2">

        {
          navItems.map((item) => {

            const Icon = item.icon

            const active =
              location.pathname === item.path

            return (

              <Button
                key={item.path}
                variant={active ? "default" : "ghost"}
                onClick={() => navigate(item.path)}
                className={`
                  w-full justify-start h-11 text-sm font-medium transition-all
                  ${active
                    ? "bg-primary hover:bg-primary/90 shadow-lg shadow-violet-500/20"
                    : "hover:bg-muted/70"
                  }
                `}
              >

                <Icon className="mr-3 h-4 w-4" />

                {item.label}

              </Button>
            )
          })
        }

      </div>

      <div className="p-4 border-t border-border/50">

        <Button
          variant="outline"
          className="w-full h-11 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/30 transition-all"
          onClick={handleLogout}
        >

          <LogOut className="mr-2 h-4 w-4" />

          Logout

        </Button>

      </div>

    </aside>
  )
}