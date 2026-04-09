import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Users, Droplets, ClipboardList, UserCheck, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const { isAdmin, signOut } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalUsers: 0, totalDonors: 0, activeUsers: 0, totalRequests: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAdmin) {
      navigate("/");
      return;
    }
    fetchStats();
  }, [isAdmin]);

  const fetchStats = async () => {
    const [usersRes, donorsRes, activeRes, requestsRes] = await Promise.all([
      supabase.from("profiles").select("id", { count: "exact", head: true }),
      supabase.from("profiles").select("id", { count: "exact", head: true }).eq("available", true),
      supabase.from("profiles").select("id", { count: "exact", head: true }).neq("blood_group", ""),
      supabase.from("blood_requests").select("id", { count: "exact", head: true }),
    ]);

    setStats({
      totalUsers: usersRes.count || 0,
      totalDonors: donorsRes.count || 0,
      activeUsers: activeRes.count || 0,
      totalRequests: requestsRes.count || 0,
    });
    setLoading(false);
  };

  if (!isAdmin) return null;

  const statCards = [
    { icon: Users, label: "Total Users", value: stats.totalUsers, color: "text-blue-600", bg: "bg-blue-100" },
    { icon: Droplets, label: "Total Donors", value: stats.totalDonors, color: "text-primary", bg: "bg-red-100" },
    { icon: UserCheck, label: "Active Users", value: stats.activeUsers, color: "text-green-600", bg: "bg-green-100" },
    { icon: ClipboardList, label: "Total Requests", value: stats.totalRequests, color: "text-purple-600", bg: "bg-purple-100" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-primary/10">
            <Shield className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">Platform overview</p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={signOut}>
          <LogOut className="h-4 w-4 mr-1" /> Logout
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading stats...</div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {statCards.map(card => (
            <Card key={card.label}>
              <CardContent className="p-4 space-y-2">
                <div className={`p-2 rounded-lg ${card.bg} w-fit`}>
                  <card.icon className={`h-5 w-5 ${card.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold">{card.value}</p>
                  <p className="text-xs text-muted-foreground">{card.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
