import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ProductGalleryLive from "./ProductGalleryLive";

const LogisticsView = () => {
  const { toast } = useToast();

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Event Logged",
      description: "Supply chain checkpoint added to blockchain.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Supply Chain Events</h2>
        <p className="text-muted-foreground">Log checkpoints and track product movement</p>
      </div>

      <Card className="p-6 shadow-card">
        <h3 className="mb-4 text-lg font-semibold">Add Checkpoint</h3>
        <form onSubmit={handleAddEvent} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="productId">Product ID / Batch Number</Label>
              <Input id="productId" placeholder="Enter product ID" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="eventType">Event Type</Label>
              <Select required>
                <SelectTrigger>
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="quality-check">Quality Check</SelectItem>
                  <SelectItem value="shipping">Shipping Started</SelectItem>
                  <SelectItem value="warehouse">Warehouse Arrival</SelectItem>
                  <SelectItem value="retail">Retail Delivery</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" placeholder="City, Country" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="timestamp">Timestamp</Label>
              <Input id="timestamp" type="datetime-local" required />
            </div>
          </div>
          <Button type="submit" className="gap-2">
            <MapPin className="h-4 w-4" />
            Log Checkpoint
          </Button>
        </form>
      </Card>

      <div>
        <h3 className="mb-4 text-xl font-bold">Available Products</h3>
        <ProductGalleryLive showActions={false} />
      </div>
    </div>
  );
};

export default LogisticsView;
