import { useEffect, useState } from "react"

import DashboardLayout from "@/components/layout/DashboardLayout"

import {
  Card,
  CardContent
} from "@/components/ui/card"

import {
  FolderKanban,
  CheckSquare,
  Clock3
} from "lucide-react"

import { getDashboardStats } from "@/services/api"

export default function DashboardPage() {

  const [stats, setStats] = useState({
    total_projects: 0,
    total_tasks: 0,
    pending_tasks: 0
  })

  useEffect(() => {

    async function fetchStats() {

      try {

        const data = await getDashboardStats()

        setStats(data)

      } catch (err) {

        console.log(err)
      }
    }

    fetchStats()

  }, [])

  const cards = [
    {
      title: "Total Projects",
      value: stats.total_projects,
      icon: FolderKanban
    },
    {
      title: "Total Tasks",
      value: stats.total_tasks,
      icon: CheckSquare
    },
    {
      title: "Pending Tasks",
      value: stats.pending_tasks,
      icon: Clock3
    }
  ]

  return (

    <DashboardLayout>

      <div className="space-y-8">

        <div>

          <h1 className="text-4xl font-bold tracking-tight">
            Welcome Back 👋
          </h1>

          <p className="text-muted-foreground mt-2">
            Here's an overview of your workspace.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {
            cards.map((card) => {

              const Icon = card.icon

              return (

                <Card
                  key={card.title}
                  className="border-border/50 bg-card/70 backdrop-blur-xl hover:scale-[1.02] transition-all duration-300 shadow-xl"
                >

                  <CardContent className="p-6">

                    <div className="flex items-start justify-between">

                      <div>

                        <p className="text-sm text-muted-foreground">
                          {card.title}
                        </p>

                        <h2 className="text-4xl font-bold mt-4">
                          {card.value}
                        </h2>

                      </div>

                      <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">

                        <Icon className="h-6 w-6 text-primary" />

                      </div>

                    </div>

                  </CardContent>

                </Card>
              )
            })
          }

        </div>

      </div>

    </DashboardLayout>
  )
}