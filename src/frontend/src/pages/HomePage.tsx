import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Ruler, Sparkles, ShieldCheck } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export default function HomePage() {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center mb-16 max-w-4xl mx-auto">
        <div className="mb-8 flex justify-center">
          <img
            src="/assets/generated/kbc-brandmark.dim_512x512.png"
            alt="KemiBemjamin Creations"
            className="h-32 w-32 object-contain"
          />
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
          Perfect Fit, Every Time
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Welcome to KemiBemjamin Creations' intelligent sizing system. Get personalized size recommendations based on
          your unique measurements.
        </p>
        {isAuthenticated ? (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/measurements">My Measurements</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/recommendation">Get Size Recommendation</Link>
            </Button>
          </div>
        ) : (
          <p className="text-muted-foreground">Sign in to get started with your personalized sizing profile</p>
        )}
      </section>

      {/* Features */}
      <section className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto mb-16">
        <Card>
          <CardHeader>
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Ruler className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="font-serif">Precise Measurements</CardTitle>
            <CardDescription>
              Store your body measurements securely and access them anytime for accurate sizing
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="font-serif">Smart Recommendations</CardTitle>
            <CardDescription>
              Get intelligent size suggestions based on your measurements and our curated size charts
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="font-serif">Secure & Private</CardTitle>
            <CardDescription>
              Your measurements are stored securely on the blockchain with Internet Identity authentication
            </CardDescription>
          </CardHeader>
        </Card>
      </section>

      {/* How It Works */}
      <section className="max-w-3xl mx-auto">
        <h2 className="font-serif text-3xl font-bold text-center mb-8">How It Works</h2>
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
              1
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold mb-2">Sign In</h3>
              <p className="text-muted-foreground">
                Create your secure account using Internet Identity - no passwords needed
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
              2
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold mb-2">Enter Measurements</h3>
              <p className="text-muted-foreground">
                Add your body measurements including bust/chest, waist, hips, height, and inseam
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
              3
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold mb-2">Get Recommendations</h3>
              <p className="text-muted-foreground">
                Select a garment type and receive your perfect size with detailed fit explanations
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
