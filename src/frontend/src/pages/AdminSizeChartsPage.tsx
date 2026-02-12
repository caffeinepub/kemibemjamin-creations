import { useState } from 'react';
import { useGetAllSizeCharts, useCreateSizeChart, useUpdateSizeChart, useDeleteSizeChart } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Loader2, Plus, Pencil, Trash2, ShieldCheck } from 'lucide-react';
import SizeChartEditor from '../components/SizeChartEditor';
import type { SizeChart, Size } from '../backend';
import { toast } from 'sonner';

export default function AdminSizeChartsPage() {
  const { data: sizeCharts, isLoading } = useGetAllSizeCharts();
  const createMutation = useCreateSizeChart();
  const updateMutation = useUpdateSizeChart();
  const deleteMutation = useDeleteSizeChart();

  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editingChart, setEditingChart] = useState<SizeChart | null>(null);

  const handleCreate = async (garmentType: string, sizes: Size[]) => {
    try {
      const id = `chart-${Date.now()}`;
      await createMutation.mutateAsync({ id, garmentType, sizes });
      toast.success('Size chart created successfully!');
      setCreateDialogOpen(false);
    } catch (error: any) {
      toast.error(error.message || 'Failed to create size chart');
      throw error;
    }
  };

  const handleUpdate = async (garmentType: string, sizes: Size[]) => {
    if (!editingChart) return;
    try {
      await updateMutation.mutateAsync({ id: editingChart.id, garmentType, sizes });
      toast.success('Size chart updated successfully!');
      setEditingChart(null);
    } catch (error: any) {
      toast.error(error.message || 'Failed to update size chart');
      throw error;
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success('Size chart deleted successfully!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete size chart');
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
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <h1 className="font-serif text-3xl sm:text-4xl font-bold">Admin: Size Charts</h1>
            </div>
            <p className="text-muted-foreground text-lg">Manage garment types and size ranges</p>
          </div>
          <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button size="lg">
                <Plus className="mr-2 h-4 w-4" />
                Create Size Chart
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="font-serif">Create Size Chart</DialogTitle>
                <DialogDescription>Add a new garment type with size ranges</DialogDescription>
              </DialogHeader>
              <SizeChartEditor onSubmit={handleCreate} isLoading={createMutation.isPending} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Size Charts List */}
        {!sizeCharts || sizeCharts.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <p className="text-muted-foreground mb-4">No size charts created yet</p>
              <Button onClick={() => setCreateDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Create Your First Size Chart
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {sizeCharts.map((chart) => (
              <Card key={chart.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="font-serif">{chart.garmentType}</CardTitle>
                      <CardDescription>
                        {chart.sizes.length} size{chart.sizes.length !== 1 ? 's' : ''} defined
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Dialog open={editingChart?.id === chart.id} onOpenChange={(open) => !open && setEditingChart(null)}>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => setEditingChart(chart)}>
                            <Pencil className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="font-serif">Edit Size Chart</DialogTitle>
                            <DialogDescription>Update garment type and size ranges</DialogDescription>
                          </DialogHeader>
                          <SizeChartEditor
                            initialGarmentType={chart.garmentType}
                            initialSizes={chart.sizes}
                            onSubmit={handleUpdate}
                            isLoading={updateMutation.isPending}
                            submitLabel="Update Size Chart"
                          />
                        </DialogContent>
                      </Dialog>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-4 w-4 mr-1" />
                            Delete
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Size Chart</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete the "{chart.garmentType}" size chart? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(chart.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Size</TableHead>
                          <TableHead>Bust/Chest</TableHead>
                          <TableHead>Waist</TableHead>
                          <TableHead>Hips</TableHead>
                          <TableHead>Height</TableHead>
                          <TableHead>Inseam</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {chart.sizes.map((size, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">
                              <Badge>{size.name}</Badge>
                            </TableCell>
                            <TableCell className="text-sm">
                              {size.bustOrChest.min.toString()}-{size.bustOrChest.max.toString()} cm
                            </TableCell>
                            <TableCell className="text-sm">
                              {size.waist.min.toString()}-{size.waist.max.toString()} cm
                            </TableCell>
                            <TableCell className="text-sm">
                              {size.hips.min.toString()}-{size.hips.max.toString()} cm
                            </TableCell>
                            <TableCell className="text-sm">
                              {size.height.min.toString()}-{size.height.max.toString()} cm
                            </TableCell>
                            <TableCell className="text-sm">
                              {size.inseam.min.toString()}-{size.inseam.max.toString()} cm
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
