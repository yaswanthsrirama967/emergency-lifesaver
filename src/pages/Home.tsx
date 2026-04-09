import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Droplets, Search, AlertTriangle, History, User, Heart } from "lucide-react";

export default function Home() {
  const { profile } = useAuth();
  const navigate = useNavigate();

  const quickActions = [
    { icon: Search, label: "Find Donors", description: "Search available blood donors", path: "/donors", color: "text-blue-600" },
    { icon: AlertTriangle, label: "Emergency Request", description: "Submit urgent blood request", path: "/request", color: "text-primary" },
    { icon: History, label: "My History", description: "View donation records", path: "/history", color: "text-green-600" },
    { icon: User, label: "My Profile", description: "Manage your profile", path: "/profile", color: "text-purple-600" },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">
          Welcome{profile?.name ? `, ${profile.name}` : ""}! 👋
        </h1>
        <p className="text-muted-foreground">
          Every drop counts. Help save lives today.
        </p>
      </div>

      {/* Status Card */}
      <Card className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-primary/20">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-primary/10">
            <Heart className="h-8 w-8 text-primary" />
          </div>
          <div className="flex-1">
            <p className="font-semibold">Donor Status</p>
            <p className="text-sm text-muted-foreground">
              {profile?.available
                ? "You're available to donate"
                : "Set your availability in Profile"}
            </p>
          </div>
          {profile?.blood_group && (
            <div className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-bold">
              {profile.blood_group}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        {quickActions.map(action => (
          <Card
            key={action.path}
            className="cursor-pointer hover:shadow-md transition-shadow border-border/50"
            onClick={() => navigate(action.path)}
          >
            <CardContent className="p-4 space-y-2">
              <action.icon className={`h-6 w-6 ${action.color}`} />
              <div>
                <p className="font-medium text-sm">{action.label}</p>
                <p className="text-xs text-muted-foreground">{action.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
