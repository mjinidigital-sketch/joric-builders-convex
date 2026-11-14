import { LoaderCircle } from "lucide-react"

export default function AdminLoading() {
  return (
    <div className="flex h-[60vh] items-center justify-center">
      <LoaderCircle className="size-8 animate-spin text-muted-foreground" />
    </div>
  )
}
