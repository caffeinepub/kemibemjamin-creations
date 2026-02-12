import { useGetCallerMeasurementProfile, useSaveCallerMeasurementProfile } from '../hooks/useQueries';
import MeasurementForm from '../components/MeasurementForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { MeasurementProfile } from '../backend';

export default function MyMeasurementsPage() {
  const { data: profile, isLoading } = useGetCallerMeasurementProfile();
  const saveMutation = useSaveCallerMeasurementProfile();

  const handleSubmit = async (data: MeasurementProfile) => {
    try {
      await saveMutation.mutateAsync(data);
      toast.success('Measurements saved successfully!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to save measurements');
      throw error;
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header with illustration */}
        <div className="mb-8 flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold mb-4">My Measurements</h1>
            <p className="text-muted-foreground text-lg">
              {profile
                ? 'Update your measurements to ensure accurate size recommendations'
                : 'Enter your measurements to get started with personalized sizing'}
            </p>
          </div>
          <div className="flex-shrink-0">
            <img
              src="/assets/generated/sizing-illustration.dim_1024x1024.png"
              alt="Measurement guide"
              className="h-48 w-48 object-contain"
            />
          </div>
        </div>

        {/* Measurement Tips */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="font-serif">Measurement Tips</CardTitle>
            <CardDescription>For the most accurate results, follow these guidelines</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Use a flexible measuring tape and measure in centimeters</li>
              <li>• Wear fitted clothing or measure directly on skin</li>
              <li>• Stand naturally and don't pull the tape too tight</li>
              <li>• Bust/Chest: Measure around the fullest part</li>
              <li>• Waist: Measure around the narrowest part</li>
              <li>• Hips: Measure around the fullest part</li>
              <li>• Height: Measure from top of head to floor without shoes</li>
              <li>• Inseam: Measure from crotch to ankle</li>
            </ul>
          </CardContent>
        </Card>

        {/* Form */}
        <MeasurementForm
          initialData={profile || undefined}
          onSubmit={handleSubmit}
          isLoading={saveMutation.isPending}
        />
      </div>
    </div>
  );
}
