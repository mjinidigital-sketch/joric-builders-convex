import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ModeToggle } from "./ModeToggle"
import { NavUser } from "./nav-user"
import { NotificationsBell } from "./notifications-bell"

export function SiteHeader() {
  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 h-4 data-vertical:self-auto"
        />
       <div className="flex items-center justify-between gap-2 w-full"> <h1 className="text-base font-bold">Admin Dashboard</h1>
       <div className="flex py-1 gap-2"> <NotificationsBell chatHref="/admin/chats" />
       <ModeToggle />
        <NavUser/></div>
        </div>
      </div>

    </header>
  )
}
