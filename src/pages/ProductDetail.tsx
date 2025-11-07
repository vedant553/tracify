import { useParams, Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MapPin, Calendar, Package, CheckCircle, Truck, ExternalLink } from "lucide-react";
import Header from "@/components/Header";

const ProductDetail = () => {
  const { id } = useParams();

  // Mock data - in real app would fetch from blockchain
  const product = {
    id: id,
    name: "Organic Coffee Beans",
    batch: "BATCH-2024-001",
    origin: "Colombia, Antioquia",
    date: "2024-01-15",
    status: "verified",
    description: "Premium organic coffee beans harvested from sustainable farms in the Colombian highlands.",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&h=600&fit=crop",
    nftTokenId: "0x123...abc",
    txHash: "0x789...def",
    events: [
      {
        type: "Registered",
        location: "Colombia, Antioquia",
        timestamp: "2024-01-15 08:00",
        performer: "0x742d...5f3a",
      },
      {
        type: "Quality Check",
        location: "Colombia, Bogotá",
        timestamp: "2024-01-16 14:30",
        performer: "0x8b3e...9c2d",
      },
      {
        type: "Shipping",
        location: "Port of Cartagena",
        timestamp: "2024-01-18 09:15",
        performer: "0x3f7a...1b8c",
      },
      {
        type: "Warehouse Arrival",
        location: "Miami, USA",
        timestamp: "2024-01-25 16:45",
        performer: "0x9d2c...4e6f",
      },
      {
        type: "Retail Delivery",
        location: "New York, USA",
        timestamp: "2024-01-28 11:20",
        performer: "0x5c1b...7a9d",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <Link to="/dashboard">
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Product Image & Info */}
          <div>
            <Card className="overflow-hidden shadow-card">
              <img
                src={product.image}
                alt={product.name}
                className="aspect-video w-full object-cover"
              />
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-3xl font-bold">{product.name}</h1>
                    <p className="text-muted-foreground">{product.id}</p>
                  </div>
                  <Badge className="bg-secondary text-secondary-foreground">
                    <CheckCircle className="mr-1 h-3 w-3" />
                    Verified
                  </Badge>
                </div>

                <p className="text-muted-foreground">{product.description}</p>

                <div className="grid gap-3 border-t pt-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Batch:</span>
                    <span className="text-muted-foreground">{product.batch}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Origin:</span>
                    <span className="text-muted-foreground">{product.origin}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Date:</span>
                    <span className="text-muted-foreground">{product.date}</span>
                  </div>
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">NFT Token ID:</span>
                    <code className="text-xs">{product.nftTokenId}</code>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Transaction Hash:</span>
                    <a
                      href={`https://mumbai.polygonscan.com/tx/${product.txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-primary hover:underline"
                    >
                      <code className="text-xs">{product.txHash}</code>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Supply Chain Timeline */}
          <div>
            <Card className="p-6 shadow-card">
              <h2 className="mb-6 text-2xl font-bold">Supply Chain Journey</h2>
              <div className="space-y-6">
                {product.events.map((event, index) => (
                  <div key={index} className="relative pl-8">
                    {index !== product.events.length - 1 && (
                      <div className="absolute left-3 top-8 h-full w-0.5 bg-border" />
                    )}
                    <div className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      {index === product.events.length - 1 ? (
                        <CheckCircle className="h-4 w-4" />
                      ) : (
                        <Truck className="h-4 w-4" />
                      )}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{event.type}</h3>
                        {index === product.events.length - 1 && (
                          <Badge variant="secondary" className="text-xs">
                            Latest
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{event.location}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>{event.timestamp}</span>
                        <span>By: {event.performer}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;
