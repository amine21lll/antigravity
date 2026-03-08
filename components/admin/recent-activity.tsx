import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Ticket, Users, Calendar, Settings } from "lucide-react"

const activities = [
  {
    id: 1,
    type: "ticket",
    icon: Ticket,
    title: "Ticket Purchase",
    description: "12 tickets bought for USA-Mexico",
    time: "5 mins ago",
    user: "Ahmed M.",
  },
  {
    id: 2,
    type: "volunteer",
    icon: Users,
    title: "New Application",
    description: "Request for Welcome mission",
    time: "15 mins ago",
    user: "Fatima B.",
  },
  {
    id: 3,
    type: "match",
    icon: Calendar,
    title: "Match Modified",
    description: "Schedule for Canada-Brazil updated",
    time: "1h ago",
    user: "Admin",
  },
  {
    id: 4,
    type: "settings",
    icon: Settings,
    title: "Configuration",
    description: "VIP ticket prices modified",
    time: "2h ago",
    user: "Admin",
  },
  {
    id: 5,
    type: "ticket",
    icon: Ticket,
    title: "Refund",
    description: "2 tickets refunded",
    time: "3h ago",
    user: "Support",
  },
]

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest actions on the platform</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3">
              <Avatar className="h-9 w-9 bg-muted">
                <AvatarFallback className="bg-primary/10">
                  <activity.icon className="h-4 w-4 text-primary" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{activity.title}</p>
                <p className="text-sm text-muted-foreground truncate">{activity.description}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">{activity.user}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
