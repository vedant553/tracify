import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, MapPin, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

interface ProductGalleryProps {
  searchQuery?: string;
  showActions?: boolean;
}

const MOCK_PRODUCTS = [
  {
    id: "PROD-001",
    name: "Organic Coffee Beans",
    batch: "BATCH-2024-001",
    origin: "Colombia, Antioquia",
    date: "2024-01-15",
    status: "verified",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&h=300&fit=crop",
  },
  {
    id: "PROD-002",
    name: "Premium Olive Oil",
    batch: "BATCH-2024-002",
    origin: "Greece, Crete",
    date: "2024-02-01",
    status: "in-transit",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=300&fit=crop",
  },
  {
    id: "PROD-003",
    name: "Artisan Chocolate",
    batch: "BATCH-2024-003",
    origin: "Switzerland, Zurich",
    date: "2024-02-10",
    status: "verified",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=300&fit=crop",
  },
];

const ProductGallery = ({ searchQuery = "", showActions = true }: ProductGalleryProps) => {
  const filteredProducts = MOCK_PRODUCTS.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.batch.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {filteredProducts.map((product) => (
        <Card key={product.id} className="overflow-hidden shadow-card transition-all hover:shadow-glow">
          <div className="aspect-video overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform hover:scale-105"
            />
          </div>
          <div className="p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold">{product.name}</h3>
                <p className="text-sm text-muted-foreground">{product.id}</p>
              </div>
              <Badge
                variant={product.status === "verified" ? "default" : "secondary"}
                className={
                  product.status === "verified"
                    ? "bg-secondary text-secondary-foreground"
                    : "bg-accent text-accent-foreground"
                }
              >
                {product.status === "verified" ? "Verified" : "In Transit"}
              </Badge>
            </div>
            <div className="space-y-1 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {product.origin}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {product.date}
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

export default ProductGallery;
