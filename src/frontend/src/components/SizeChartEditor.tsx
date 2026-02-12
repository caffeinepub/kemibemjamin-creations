import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Plus, X, AlertCircle } from 'lucide-react';
import type { Size, SizeRange } from '../backend';

interface SizeChartEditorProps {
  initialGarmentType?: string;
  initialSizes?: Size[];
  onSubmit: (garmentType: string, sizes: Size[]) => Promise<void>;
  isLoading?: boolean;
  submitLabel?: string;
}

export default function SizeChartEditor({
  initialGarmentType = '',
  initialSizes = [],
  onSubmit,
  isLoading,
  submitLabel = 'Save Size Chart',
}: SizeChartEditorProps) {
  const [garmentType, setGarmentType] = useState(initialGarmentType);
  const [sizes, setSizes] = useState<Size[]>(
    initialSizes.length > 0
      ? initialSizes
      : [
          {
            name: 'S',
            bustOrChest: { min: BigInt(80), max: BigInt(88) },
            waist: { min: BigInt(60), max: BigInt(68) },
            hips: { min: BigInt(85), max: BigInt(93) },
            height: { min: BigInt(155), max: BigInt(165) },
            inseam: { min: BigInt(70), max: BigInt(75) },
            garmentSpecific: [],
          },
        ]
  );
  const [error, setError] = useState('');

  const addSize = () => {
    setSizes([
      ...sizes,
      {
        name: '',
        bustOrChest: { min: BigInt(0), max: BigInt(0) },
        waist: { min: BigInt(0), max: BigInt(0) },
        hips: { min: BigInt(0), max: BigInt(0) },
        height: { min: BigInt(0), max: BigInt(0) },
        inseam: { min: BigInt(0), max: BigInt(0) },
        garmentSpecific: [],
      },
    ]);
  };

  const removeSize = (index: number) => {
    setSizes(sizes.filter((_, i) => i !== index));
  };

  const updateSize = (index: number, field: keyof Size, value: any) => {
    const updated = [...sizes];
    updated[index] = { ...updated[index], [field]: value };
    setSizes(updated);
  };

  const updateRange = (index: number, field: keyof Omit<Size, 'name' | 'garmentSpecific'>, min: string, max: string) => {
    const minVal = parseInt(min) || 0;
    const maxVal = parseInt(max) || 0;
    updateSize(index, field, { min: BigInt(minVal), max: BigInt(maxVal) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!garmentType.trim()) {
      setError('Garment type is required');
      return;
    }

    if (sizes.length === 0) {
      setError('At least one size is required');
      return;
    }

    // Validate sizes
    for (const size of sizes) {
      if (!size.name.trim()) {
        setError('All sizes must have a name');
        return;
      }

      const ranges = [
        { name: 'Bust/Chest', range: size.bustOrChest },
        { name: 'Waist', range: size.waist },
        { name: 'Hips', range: size.hips },
        { name: 'Height', range: size.height },
        { name: 'Inseam', range: size.inseam },
      ];

      for (const { name, range } of ranges) {
        if (range.min <= 0 || range.max <= 0) {
          setError(`${name} values must be positive for size ${size.name}`);
          return;
        }
        if (range.min > range.max) {
          setError(`${name} min must be less than or equal to max for size ${size.name}`);
          return;
        }
      }
    }

    try {
      await onSubmit(garmentType.trim(), sizes);
    } catch (err: any) {
      setError(err.message || 'Failed to save size chart');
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

      <div className="space-y-2">
        <Label htmlFor="garmentType">Garment Type</Label>
        <Input
          id="garmentType"
          value={garmentType}
          onChange={(e) => setGarmentType(e.target.value)}
          placeholder="e.g., Dress, Top, Pants"
          required
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-semibold">Sizes</h3>
          <Button type="button" variant="outline" size="sm" onClick={addSize}>
            <Plus className="h-4 w-4 mr-1" />
            Add Size
          </Button>
        </div>

        {sizes.map((size, index) => (
          <Card key={index}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex-1 max-w-xs">
                  <Label htmlFor={`size-name-${index}`}>Size Name</Label>
                  <Input
                    id={`size-name-${index}`}
                    value={size.name}
                    onChange={(e) => updateSize(index, 'name', e.target.value)}
                    placeholder="S, M, L, XL, etc."
                    required
                  />
                </div>
                <Button type="button" variant="ghost" size="icon" onClick={() => removeSize(index)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Bust/Chest (cm)</Label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={size.bustOrChest.min.toString()}
                      onChange={(e) =>
                        updateRange(index, 'bustOrChest', e.target.value, size.bustOrChest.max.toString())
                      }
                      min="1"
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={size.bustOrChest.max.toString()}
                      onChange={(e) =>
                        updateRange(index, 'bustOrChest', size.bustOrChest.min.toString(), e.target.value)
                      }
                      min="1"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Waist (cm)</Label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={size.waist.min.toString()}
                      onChange={(e) => updateRange(index, 'waist', e.target.value, size.waist.max.toString())}
                      min="1"
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={size.waist.max.toString()}
                      onChange={(e) => updateRange(index, 'waist', size.waist.min.toString(), e.target.value)}
                      min="1"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Hips (cm)</Label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={size.hips.min.toString()}
                      onChange={(e) => updateRange(index, 'hips', e.target.value, size.hips.max.toString())}
                      min="1"
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={size.hips.max.toString()}
                      onChange={(e) => updateRange(index, 'hips', size.hips.min.toString(), e.target.value)}
                      min="1"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Height (cm)</Label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={size.height.min.toString()}
                      onChange={(e) => updateRange(index, 'height', e.target.value, size.height.max.toString())}
                      min="1"
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={size.height.max.toString()}
                      onChange={(e) => updateRange(index, 'height', size.height.min.toString(), e.target.value)}
                      min="1"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Inseam (cm)</Label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={size.inseam.min.toString()}
                      onChange={(e) => updateRange(index, 'inseam', e.target.value, size.inseam.max.toString())}
                      min="1"
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={size.inseam.max.toString()}
                      onChange={(e) => updateRange(index, 'inseam', size.inseam.min.toString(), e.target.value)}
                      min="1"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button type="submit" disabled={isLoading} size="lg" className="w-full sm:w-auto">
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Saving...
          </>
        ) : (
          submitLabel
        )}
      </Button>
    </form>
  );
}
