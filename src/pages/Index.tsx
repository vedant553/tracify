import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Package, ShieldCheck, Eye, ChevronRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const Index = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Package className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold">Tracify</span>
            </div>
            {user ? (
              <Link to="/dashboard">
                <Button>Go to Dashboard</Button>
              </Link>
            ) : (
              <Link to="/auth">
                <Button>Sign In</Button>
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 gradient-hero opacity-10" />
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl lg:text-7xl">
              Track Every Step of Your{" "}
              <span className="gradient-primary bg-clip-text text-transparent">
                Supply Chain
              </span>
            </h1>
            <p className="mb-8 text-lg text-muted-foreground md:text-xl">
              Blockchain-powered product authentication from origin to consumer. 
              Ensure transparency, fight counterfeiting, and build trust with immutable tracking.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link to="/dashboard">
                <Button size="lg" className="gap-2 shadow-glow">
                  Get Started
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline">
                View Demo Products
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
            Why Choose Tracify?
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {/* Anti-Counterfeiting */}
            <div className="rounded-xl border bg-card p-8 shadow-card transition-all hover:shadow-glow">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <ShieldCheck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-bold">Anti-Counterfeiting</h3>
              <p className="text-muted-foreground">
                Immutable blockchain records make it impossible to forge product histories. 
                Each item gets a unique digital identity that can't be duplicated.
              </p>
            </div>

            {/* Complete Transparency */}
            <div className="rounded-xl border bg-card p-8 shadow-card transition-all hover:shadow-glow">
              <div className="mb-4 inline-flex rounded-lg bg-secondary/10 p-3">
                <Eye className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="mb-3 text-xl font-bold">Complete Transparency</h3>
              <p className="text-muted-foreground">
                Track every step from farm to shelf. Consumers can verify authenticity 
                and see the complete journey of their products in real-time.
              </p>
            </div>

            {/* Build Trust */}
            <div className="rounded-xl border bg-card p-8 shadow-card transition-all hover:shadow-glow">
              <div className="mb-4 inline-flex rounded-lg bg-accent/10 p-3">
                <Package className="h-8 w-8 text-accent" />
              </div>
              <h3 className="mb-3 text-xl font-bold">Build Trust</h3>
              <p className="text-muted-foreground">
                Verified supply chain data builds consumer confidence. Demonstrate your 
                commitment to quality and ethical sourcing practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
            How It Works
          </h2>
          <div className="mx-auto max-w-4xl space-y-8">
            <div className="flex gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                1
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold">Register Products</h3>
                <p className="text-muted-foreground">
                  Producers mint NFTs representing physical products with origin details, 
                  images, and certifications stored on IPFS and blockchain.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                2
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold">Track Journey</h3>
                <p className="text-muted-foreground">
                  Logistics providers add checkpoints at each stage - processing, 
                  quality checks, shipping, and delivery - all recorded on-chain.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                3
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold">Verify Authenticity</h3>
                <p className="text-muted-foreground">
                  Consumers scan QR codes to view the complete verified history, 
                  ensuring product authenticity and ethical sourcing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            Ready to Secure Your Supply Chain?
          </h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Join the blockchain revolution in product tracking and authentication.
          </p>
          <Link to="/dashboard">
            <Button size="lg" className="gap-2 shadow-glow">
              Launch Dashboard
              <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
