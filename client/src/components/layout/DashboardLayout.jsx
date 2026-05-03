import Sidebar from "./Sidebar"
import Navbar from "./Navbar"

export default function DashboardLayout({ children }) {

  return (

    <div className="min-h-screen bg-background text-foreground flex">

      <Sidebar />

      <main className="flex-1 overflow-auto">

        <Navbar />

        <div className="p-6">
          {children}
        </div>

      </main>

    </div>
  )
}