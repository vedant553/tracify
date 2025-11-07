import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import ProductGalleryLive from "./ProductGalleryLive";

const ProducerView = () => {
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    const formData = new FormData(e.target as HTMLFormElement);

    try {
      const { error } = await supabase.from("products").insert({
        owner_id: user.id,
        product_name: formData.get("productName") as string,
        batch_number: formData.get("batchNumber") as string,
        origin_location: formData.get("origin") as string,
        harvest_date: formData.get("date") as string,
        description: formData.get("description") as string,
        status: "registered",
      });

      if (error) throw error;

      toast({
        title: "Product Registered",
        description: "Your product has been successfully registered on the blockchain.",
      });
      setShowForm(false);
      (e.target as HTMLFormElement).reset();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Product Management</h2>
          <p className="text-muted-foreground">Register and track your products</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2">
          <Plus className="h-4 w-4" />
          Register Product
        </Button>
      </div>

      {showForm && (
        <Card className="p-6 shadow-card">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="productName">Product Name</Label>
                <Input name="productName" id="productName" placeholder="Organic Coffee Beans" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="batchNumber">Batch Number</Label>
                <Input name="batchNumber" id="batchNumber" placeholder="BATCH-2024-001" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="origin">Origin Location</Label>
                <Input name="origin" id="origin" placeholder="Colombia, Antioquia" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Harvest/Manufacture Date</Label>
                <Input name="date" id="date" type="date" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                name="description"
                id="description"
                placeholder="Describe your product..."
                className="min-h-[100px]"
                required
              />
            </div>
            <div className="flex gap-4">
              <Button type="submit" className="gap-2" disabled={loading}>
                <CheckCircle className="h-4 w-4" />
                {loading ? "Registering..." : "Register Product"}
              </Button>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      <ProductGalleryLive />
    </div>
  );
};

export default ProducerView;
