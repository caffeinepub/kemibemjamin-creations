import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Plus, X, AlertCircle } from 'lucide-react';
import type { MeasurementProfile } from '../backend';

interface MeasurementFormProps {
  initialData?: MeasurementProfile;
  onSubmit: (data: MeasurementProfile) => Promise<void>;
  isLoading?: boolean;
}

export default function MeasurementForm({ initialData, onSubmit, isLoading }: MeasurementFormProps) {
  const [bustOrChest, setBustOrChest] = useState(initialData?.bustOrChest?.toString() || '');
  const [waist, setWaist] = useState(initialData?.waist?.toString() || '');
  const [hips, setHips] = useState(initialData?.hips?.toString() || '');
  const [height, setHeight] = useState(initialData?.height?.toString() || '');
  const [inseam, setInseam] = useState(initialData?.inseam?.toString() || '');
  const [garmentSpecific, setGarmentSpecific] = useState<Array<[string, string]>>(
    initialData?.garmentSpecific?.map(([key, val]) => [key, val.toString()]) || []
  );
  const [error, setError] = useState('');

  const addGarmentField = () => {
    setGarmentSpecific([...garmentSpecific, ['', '']]);
  };

  const removeGarmentField = (index: number) => {
    setGarmentSpecific(garmentSpecific.filter((_, i) => i !== index));
  };

  const updateGarmentField = (index: number, key: string, value: string) => {
    const updated = [...garmentSpecific];
    updated[index] = key === 'key' ? [value, updated[index][1]] : [updated[index][0], value];
    setGarmentSpecific(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    const bustVal = parseInt(bustOrChest);
    const waistVal = parseInt(waist);
    const hipsVal = parseInt(hips);
    const heightVal = parseInt(height);
    const inseamVal = parseInt(inseam);

    if (
      isNaN(bustVal) ||
      isNaN(waistVal) ||
      isNaN(hipsVal) ||
      isNaN(heightVal) ||
      isNaN(inseamVal) ||
      bustVal <= 0 ||
      waistVal <= 0 ||
      hipsVal <= 0 ||
      heightVal <= 0 ||
      inseamVal <= 0
    ) {
      setError('All measurements must be positive numbers');
      return;
    }

    // Validate garment-specific fields
    const validGarmentSpecific: Array<[string, bigint]> = [];
    for (const [key, val] of garmentSpecific) {
      if (key.trim() && val.trim()) {
        const numVal = parseInt(val);
        if (isNaN(numVal) || numVal <= 0) {
          setError(`Invalid value for ${key}`);
          return;
        }
        validGarmentSpecific.push([key.trim(), BigInt(numVal)]);
      }
    }

    const profile: MeasurementProfile = {
      bustOrChest: BigInt(bustVal),
      waist: BigInt(waistVal),
      hips: BigInt(hipsVal),
      height: BigInt(heightVal),
      inseam: BigInt(inseamVal),
      garmentSpecific: validGarmentSpecific,
    };

    try {
      await onSubmit(profile);
    } catch (err: any) {
      setError(err.message || 'Failed to save measurements');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="font-serif">Core Measurements</CardTitle>
          <CardDescription>All measurements in centimeters</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="bust">Bust/Chest (cm)</Label>
            <Input
              id="bust"
              type="number"
              value={bustOrChest}
              onChange={(e) => setBustOrChest(e.target.value)}
              placeholder="90"
              required
              min="1"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="waist">Waist (cm)</Label>
            <Input
              id="waist"
              type="number"
              value={waist}
              onChange={(e) => setWaist(e.target.value)}
              placeholder="70"
              required
              min="1"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="hips">Hips (cm)</Label>
            <Input
              id="hips"
              type="number"
              value={hips}
              onChange={(e) => setHips(e.target.value)}
              placeholder="95"
              required
              min="1"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="height">Height (cm)</Label>
            <Input
              id="height"
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="165"
              required
              min="1"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="inseam">Inseam (cm)</Label>
            <Input
              id="inseam"
              type="number"
              value={inseam}
              onChange={(e) => setInseam(e.target.value)}
              placeholder="75"
              required
              min="1"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="font-serif">Additional Measurements</CardTitle>
              <CardDescription>Optional garment-specific measurements</CardDescription>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={addGarmentField}>
              <Plus className="h-4 w-4 mr-1" />
              Add
            </Button>
          </div>
        </CardHeader>
        {garmentSpecific.length > 0 && (
          <CardContent className="space-y-3">
            {garmentSpecific.map(([key, value], index) => (
              <div key={index} className="flex gap-2">
                <Input
                  placeholder="Measurement name"
                  value={key}
                  onChange={(e) => updateGarmentField(index, 'key', e.target.value)}
                  className="flex-1"
                />
                <Input
                  type="number"
                  placeholder="Value (cm)"
                  value={value}
                  onChange={(e) => updateGarmentField(index, 'value', e.target.value)}
                  className="w-32"
                  min="1"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeGarmentField(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        )}
      </Card>

      <Button type="submit" disabled={isLoading} size="lg" className="w-full sm:w-auto">
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Saving...
          </>
        ) : (
          'Save Measurements'
        )}
      </Button>
    </form>
  );
}
