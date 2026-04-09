import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";
import { Card, CardContent } from "@/components/ui/card";
import { History, Droplets, Calendar } from "lucide-react";
import { format } from "date-fns";

type DonationRecord = Tables<"donation_history">;

export default function DonationHistory() {
  const { user } = useAuth();
  const [records, setRecords] = useState<DonationRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("donation_history")
      .select("*")
      .eq("user_id", user.id)
      .order("date", { ascending: false })
      .then(({ data }) => {
        setRecords(data || []);
        setLoading(false);
      });
  }, [user]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-green-100">
          <History className="h-6 w-6 text-green-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold">Donation History</h1>
          <p className="text-sm text-muted-foreground">Your past donations and requests</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading history...</div>
      ) : records.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Droplets className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p>No donation history yet</p>
          <p className="text-xs mt-1">Your donation records will appear here</p>
        </div>
      ) : (
        <div className="space-y-3">
          {records.map(record => (
            <Card key={record.id}>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                  {record.blood_group}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{record.donor_name}</p>
                  {record.hospital && <p className="text-xs text-muted-foreground">{record.hospital}</p>}
                  {record.notes && <p className="text-xs text-muted-foreground mt-1">{record.notes}</p>}
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {format(new Date(record.date), "MMM dd, yyyy")}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
