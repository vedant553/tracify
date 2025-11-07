import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScanLine, Search } from "lucide-react";
import ProductGalleryLive from "./ProductGalleryLive";

const ConsumerView = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleScan = () => {
    // Mock QR scanner - would open camera in real implementation
    alert("QR Scanner would open here. In a real app, this would use the device camera to scan product QR codes.");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Verify Products</h2>
        <p className="text-muted-foreground">Scan QR codes or search to view product history</p>
      </div>

      <Card className="p-6 shadow-card">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by product ID or batch number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Button onClick={handleScan} className="gap-2">
            <ScanLine className="h-4 w-4" />
            Scan QR Code
          </Button>
        </div>
      </Card>

      <div>
        <h3 className="mb-4 text-xl font-bold">Verified Products</h3>
        <ProductGalleryLive searchQuery={searchQuery} />
      </div>
    </div>
  );
};

export default ConsumerView;
