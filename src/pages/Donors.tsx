import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Phone, MapPin, Droplets } from "lucide-react";

const bloodGroups = ["All", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

type Profile = Tables<"profiles">;

export default function Donors() {
  const [donors, setDonors] = useState<Profile[]>([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDonors();
  }, [filter]);

  const fetchDonors = async () => {
    setLoading(true);
    let query = supabase.from("profiles").select("*").eq("available", true);
    if (filter !== "All") {
      query = query.eq("blood_group", filter);
    }
    const { data } = await query.order("name");
    setDonors(data || []);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-blue-100">
          <Search className="h-6 w-6 text-blue-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold">Find Donors</h1>
          <p className="text-sm text-muted-foreground">Search available blood donors</p>
        </div>
      </div>

      <Select value={filter} onValueChange={setFilter}>
        <SelectTrigger><SelectValue /></SelectTrigger>
        <SelectContent>
          {bloodGroups.map(bg => (
            <SelectItem key={bg} value={bg}>{bg === "All" ? "All Blood Groups" : bg}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading donors...</div>
      ) : donors.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Droplets className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p>No donors found for this blood group</p>
        </div>
      ) : (
        <div className="space-y-3">
          {donors.map(donor => (
            <Card key={donor.id} className="hover:shadow-sm transition-shadow">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  {donor.blood_group || "?"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{donor.name || "Anonymous"}</p>
                  {donor.location && (
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {donor.location}
                    </p>
                  )}
                </div>
                {donor.phone && (
                  <Button size="sm" variant="outline" asChild>
                    <a href={`tel:${donor.phone}`}>
                      <Phone className="h-4 w-4" />
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
