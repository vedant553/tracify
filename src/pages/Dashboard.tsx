import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, Truck, ScanLine } from "lucide-react";
import ProducerView from "@/components/dashboard/ProducerView";
import LogisticsView from "@/components/dashboard/LogisticsView";
import ConsumerView from "@/components/dashboard/ConsumerView";
import Header from "@/components/Header";
import { useAuth } from "@/hooks/useAuth";

const Dashboard = () => {
  const [activeRole, setActiveRole] = useState("producer");
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Select your role to access relevant features
          </p>
        </div>

        <Tabs value={activeRole} onValueChange={setActiveRole} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="producer" className="gap-2">
              <Package className="h-4 w-4" />
              Producer
            </TabsTrigger>
            <TabsTrigger value="logistics" className="gap-2">
              <Truck className="h-4 w-4" />
              Logistics
            </TabsTrigger>
            <TabsTrigger value="consumer" className="gap-2">
              <ScanLine className="h-4 w-4" />
              Consumer
            </TabsTrigger>
          </TabsList>

          <TabsContent value="producer" className="mt-8">
            <ProducerView />
          </TabsContent>

          <TabsContent value="logistics" className="mt-8">
            <LogisticsView />
          </TabsContent>

          <TabsContent value="consumer" className="mt-8">
            <ConsumerView />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Dashboard;
