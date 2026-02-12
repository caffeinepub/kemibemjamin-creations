import { useState } from 'react';
import { useGetAllSizeCharts, useGetCallerMeasurementProfile, useRecommendSize } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { Link } from '@tanstack/react-router';

export default function SizeRecommendationPage() {
  const [selectedChartId, setSelectedChartId] = useState<string>('');
  const { data: sizeCharts, isLoading: chartsLoading } = useGetAllSizeCharts();
  const { data: profile, isLoading: profileLoading } = useGetCallerMeasurementProfile();
  const recommendMutation = useRecommendSize();

  const handleGetRecommendation = async () => {
    if (!selectedChartId) return;
    await recommendMutation.mutateAsync(selectedChartId);
  };

  const isLoading = chartsLoading || profileLoading;

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              You need to add your measurements before getting size recommendations.{' '}
              <Link to="/measurements" className="font-medium underline">
                Add measurements now
              </Link>
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold mb-4">Size Recommendation</h1>
        <p className="text-muted-foreground text-lg mb-8">
          Select a garment type to get your personalized size recommendation
        </p>

        {/* Current Measurements Summary */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="font-serif">Your Measurements</CardTitle>
            <CardDescription>
              <Link to="/measurements" className="text-primary hover:underline">
                Update measurements
              </Link>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Bust/Chest:</span>{' '}
                <span className="font-medium">{profile.bustOrChest.toString()} cm</span>
              </div>
              <div>
                <span className="text-muted-foreground">Waist:</span>{' '}
                <span className="font-medium">{profile.waist.toString()} cm</span>
              </div>
              <div>
                <span className="text-muted-foreground">Hips:</span>{' '}
                <span className="font-medium">{profile.hips.toString()} cm</span>
              </div>
              <div>
                <span className="text-muted-foreground">Height:</span>{' '}
                <span className="font-medium">{profile.height.toString()} cm</span>
              </div>
              <div>
                <span className="text-muted-foreground">Inseam:</span>{' '}
                <span className="font-medium">{profile.inseam.toString()} cm</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Garment Selection */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="font-serif">Select Garment Type</CardTitle>
            <CardDescription>Choose the type of garment you want to size</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!sizeCharts || sizeCharts.length === 0 ? (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  No size charts available yet. Please check back later or contact an administrator.
                </AlertDescription>
              </Alert>
            ) : (
              <>
                <Select value={selectedChartId} onValueChange={setSelectedChartId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a garment type" />
                  </SelectTrigger>
                  <SelectContent>
                    {sizeCharts.map((chart) => (
                      <SelectItem key={chart.id} value={chart.id}>
                        {chart.garmentType}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  onClick={handleGetRecommendation}
                  disabled={!selectedChartId || recommendMutation.isPending}
                  size="lg"
                  className="w-full"
                >
                  {recommendMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    'Get Recommendation'
                  )}
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        {/* Recommendation Result */}
        {recommendMutation.isError && (
          <Alert variant="destructive" className="mb-8">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {(recommendMutation.error as any)?.message || 'Failed to get recommendation. Please try again.'}
            </AlertDescription>
          </Alert>
        )}

        {recommendMutation.isSuccess && recommendMutation.data && (
          <Card className="border-primary">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <CardTitle className="font-serif">Your Recommended Size</CardTitle>
              </div>
              <CardDescription>Based on your measurements and our size chart</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center py-6">
                <div className="inline-flex items-center justify-center h-24 w-24 rounded-full bg-primary/10 mb-4">
                  <span className="font-serif text-4xl font-bold text-primary">
                    {recommendMutation.data.recommendedSize}
                  </span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-sm text-muted-foreground">Confidence:</span>
                  <Badge variant={Number(recommendMutation.data.confidence) >= 80 ? 'default' : 'secondary'}>
                    {recommendMutation.data.confidence.toString()}%
                  </Badge>
                </div>
              </div>

              {recommendMutation.data.matchSummary.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-3">Fit Details</h4>
                  <div className="space-y-2">
                    {recommendMutation.data.matchSummary.map(([measurement, fit], index) => (
                      <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                        <span className="text-sm text-muted-foreground">{measurement}</span>
                        <Badge variant="outline">{fit}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {Number(recommendMutation.data.confidence) < 80 && (
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    This size is our best match, but some measurements fall outside the ideal range. Consider trying
                    adjacent sizes or contact us for a custom fit.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
