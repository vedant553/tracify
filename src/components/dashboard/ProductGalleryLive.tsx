import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, MapPin, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Product {
  id: string;
  product_name: string;
  batch_number: string;
  origin_location: string;
  harvest_date: string;
  status: string;
  image_url: string | null;
}

interface ProductGalleryLiveProps {
  searchQuery?: string;
  showActions?: boolean;
}

const ProductGalleryLive = ({ searchQuery = "", showActions = true }: ProductGalleryLiveProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (error: any) {
      toast({
        title: "Error loading products",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(
    (product) =>
      product.product_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.batch_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="h-[400px] animate-pulse bg-muted" />
        ))}
      </div>
    );
  }

  if (filteredProducts.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-muted-foreground">
          {searchQuery ? "No products found matching your search." : "No products registered yet."}
        </p>
      </Card>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
      case "delivered":
        return "bg-secondary text-secondary-foreground";
      case "in-transit":
        return "bg-accent text-accent-foreground";
      default:
        return "bg-primary text-primary-foreground";
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {filteredProducts.map((product) => (
        <Card key={product.id} className="overflow-hidden shadow-card transition-all hover:shadow-glow">
          <div className="aspect-video overflow-hidden bg-muted">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.product_name}
                className="h-full w-full object-cover transition-transform hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-muted-foreground">
                No image
              </div>
            )}
          </div>
          <div className="p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold">{product.product_name}</h3>
                <p className="text-sm text-muted-foreground">{product.batch_number}</p>
              </div>
              <Badge className={getStatusColor(product.status)}>
                {product.status}
              </Badge>
            </div>
            <div className="space-y-1 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {product.origin_location}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {new Date(product.harvest_date).toLocaleDateString()}
              </div>
            </div>
            {showActions && (
              <Link to={`/product/${product.id}`}>
                <Button variant="outline" className="w-full gap-2">
                  <Eye className="h-4 w-4" />
                  View Details
                </Button>
              </Link>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
};

export default ProductGalleryLive;
