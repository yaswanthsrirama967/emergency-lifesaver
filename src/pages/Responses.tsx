import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Tables } from "@/integrations/supabase/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { ClipboardList, Phone, CheckCircle, MapPin, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

type BloodRequest = Tables<"blood_requests">;

export default function Responses() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [accepting, setAccepting] = useState<string | null>(null);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    const { data } = await supabase
      .from("blood_requests")
      .select("*")
      .eq("status", "open")
      .order("created_at", { ascending: false });
    setRequests(data || []);
    setLoading(false);
  };

  const handleAccept = async (request: BloodRequest) => {
    if (!user) return;
    setAccepting(request.id);
    const { error } = await supabase.from("request_responses").insert({
      request_id: request.id,
      responder_id: user.id,
    });
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Response recorded!", description: `You accepted to help ${request.patient_name}` });
    }
    setAccepting(null);
  };

  const urgencyBadge = (urgency: string) => {
    const variants: Record<string, string> = {
      critical: "bg-red-100 text-red-700 border-red-200",
      urgent: "bg-orange-100 text-orange-700 border-orange-200",
      normal: "bg-green-100 text-green-700 border-green-200",
    };
    return variants[urgency] || variants.normal;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-amber-100">
          <ClipboardList className="h-6 w-6 text-amber-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold">Emergency Requests</h1>
          <p className="text-sm text-muted-foreground">Help someone in need</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading requests...</div>
      ) : requests.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <ClipboardList className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p>No open requests at the moment</p>
        </div>
      ) : (
        <div className="space-y-3">
          {requests.map(req => (
            <Card key={req.id} className="overflow-hidden">
              <CardContent className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                      {req.blood_group}
                    </div>
                    <div>
                      <p className="font-medium">{req.patient_name}</p>
                      <p className="text-xs text-muted-foreground">{req.hospital}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className={urgencyBadge(req.urgency)}>
                    {req.urgency}
                  </Badge>
                </div>
                {req.location && (
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {req.location}
                  </p>
                )}
                {req.notes && <p className="text-sm text-muted-foreground">{req.notes}</p>}
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {formatDistanceToNow(new Date(req.created_at), { addSuffix: true })}
                </p>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1" onClick={() => handleAccept(req)} disabled={accepting === req.id}>
                    <CheckCircle className="h-4 w-4 mr-1" />
                    {accepting === req.id ? "Accepting..." : "Accept"}
                  </Button>
                  {req.contact && (
                    <Button size="sm" variant="outline" asChild>
                      <a href={`tel:${req.contact}`}>
                        <Phone className="h-4 w-4" />
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
