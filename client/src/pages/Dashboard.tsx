import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import EmissionsInput from "@/components/EmissionsInput";
import OptimizationSlider from "@/components/OptimizationSlider";
import EmissionsPieChart, { type CategoryEmission } from "@/components/EmissionsPieChart";
import EmissionsBarChart from "@/components/EmissionsBarChart";
import MetricCard from "@/components/MetricCard";
import { Car, Truck, Bus, PackageOpen, Plane, Lightbulb, Flame, Snowflake, Monitor, Users, Leaf, Download, Save, FolderOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface EmissionsData {
  carsKm: number;
  trucksKm: number;
  busesKm: number;
  forkliftHours: number;
  planesHours: number;
  lightingKwh: number;
  heatingKwhTh: number;
  coolingKwh: number;
  computingKwh: number;
  subcontractorsTons: number;
}

interface OptimizationSettings {
  evShare: number;
  kmReduction: number;
  loadFactor: number;
}

interface SavedReport {
  data: EmissionsData;
  optimization: OptimizationSettings;
  timestamp: string;
}

export default function Dashboard() {
  const { toast } = useToast();
  
  const [data, setData] = useState<EmissionsData>({
    carsKm: 0,
    trucksKm: 0,
    busesKm: 0,
    forkliftHours: 0,
    planesHours: 0,
    lightingKwh: 0,
    heatingKwhTh: 0,
    coolingKwh: 0,
    computingKwh: 0,
    subcontractorsTons: 0,
  });

  const [optimization, setOptimization] = useState<OptimizationSettings>({
    evShare: 0,
    kmReduction: 0,
    loadFactor: 0,
  });

  const [calculated, setCalculated] = useState(false);
  const [baselineEmissions, setBaselineEmissions] = useState<CategoryEmission[]>([]);
  const [optimizedEmissions, setOptimizedEmissions] = useState<CategoryEmission[]>([]);
  const [baselineTotal, setBaselineTotal] = useState(0);
  const [optimizedTotal, setOptimizedTotal] = useState(0);

  // Validate input to ensure no negatives
  const validateNumber = (value: number): number => {
    return Math.max(0, value || 0);
  };

  // Round to 3 decimals
  const round3 = (value: number): number => {
    return Math.round(value * 1000) / 1000;
  };

  const calculateEmissions = () => {
    const baseline: CategoryEmission[] = [];
    const optimized: CategoryEmission[] = [];

    // Cars: baseline and optimized with EV share (70% reduction) and KM reduction
    const carsBaseline = (data.carsKm * 0.18) / 1000;
    const carsOptimized = ((data.carsKm * 0.18) * (1 - (optimization.evShare / 100) * 0.7) * (1 - optimization.kmReduction / 100)) / 1000;
    if (carsBaseline > 0) {
      baseline.push({ category: "Cars", emissions: round3(carsBaseline), color: "#0ea5e9" });
      optimized.push({ category: "Cars", emissions: round3(carsOptimized), color: "#0ea5e9" });
    }

    // Trucks: no optimization
    const trucksEmissions = (data.trucksKm * 0.90) / 1000;
    if (trucksEmissions > 0) {
      baseline.push({ category: "Trucks", emissions: round3(trucksEmissions), color: "#22c55e" });
      optimized.push({ category: "Trucks", emissions: round3(trucksEmissions), color: "#22c55e" });
    }

    // Buses: no optimization
    const busesEmissions = (data.busesKm * 1.10) / 1000;
    if (busesEmissions > 0) {
      baseline.push({ category: "Buses", emissions: round3(busesEmissions), color: "#eab308" });
      optimized.push({ category: "Buses", emissions: round3(busesEmissions), color: "#eab308" });
    }

    // Forklifts: no optimization
    const forkliftsEmissions = (data.forkliftHours * 4.0) / 1000;
    if (forkliftsEmissions > 0) {
      baseline.push({ category: "Forklifts", emissions: round3(forkliftsEmissions), color: "#f97316" });
      optimized.push({ category: "Forklifts", emissions: round3(forkliftsEmissions), color: "#f97316" });
    }

    // Cargo Planes: baseline is 100%, optimized scales with load factor percentage
    const planesBaseline = (data.planesHours * 9000) / 1000;
    const planesOptimized = ((data.planesHours * 9000) * (optimization.loadFactor / 100)) / 1000;
    if (planesBaseline > 0) {
      baseline.push({ category: "Cargo Planes", emissions: round3(planesBaseline), color: "#ef4444" });
      optimized.push({ category: "Cargo Planes", emissions: round3(planesOptimized), color: "#ef4444" });
    }

    // Office Lighting: no optimization
    const lightingEmissions = (data.lightingKwh * 0.42) / 1000;
    if (lightingEmissions > 0) {
      baseline.push({ category: "Office Lighting", emissions: round3(lightingEmissions), color: "#a855f7" });
      optimized.push({ category: "Office Lighting", emissions: round3(lightingEmissions), color: "#a855f7" });
    }

    // Heating: no optimization
    const heatingEmissions = (data.heatingKwhTh * 0.20) / 1000;
    if (heatingEmissions > 0) {
      baseline.push({ category: "Heating", emissions: round3(heatingEmissions), color: "#ec4899" });
      optimized.push({ category: "Heating", emissions: round3(heatingEmissions), color: "#ec4899" });
    }

    // Cooling: no optimization
    const coolingEmissions = (data.coolingKwh * 0.42) / 1000;
    if (coolingEmissions > 0) {
      baseline.push({ category: "Cooling (A/C)", emissions: round3(coolingEmissions), color: "#06b6d4" });
      optimized.push({ category: "Cooling (A/C)", emissions: round3(coolingEmissions), color: "#06b6d4" });
    }

    // Computing: no optimization
    const computingEmissions = (data.computingKwh * 0.42) / 1000;
    if (computingEmissions > 0) {
      baseline.push({ category: "Computing (IT)", emissions: round3(computingEmissions), color: "#14b8a6" });
      optimized.push({ category: "Computing (IT)", emissions: round3(computingEmissions), color: "#14b8a6" });
    }

    // Subcontractors: no optimization
    if (data.subcontractorsTons > 0) {
      baseline.push({ category: "Subcontractors", emissions: round3(data.subcontractorsTons), color: "#8b5cf6" });
      optimized.push({ category: "Subcontractors", emissions: round3(data.subcontractorsTons), color: "#8b5cf6" });
    }

    const baseTotal = baseline.reduce((sum, item) => sum + item.emissions, 0);
    const optTotal = optimized.reduce((sum, item) => sum + item.emissions, 0);

    setBaselineEmissions(baseline);
    setOptimizedEmissions(optimized);
    setBaselineTotal(round3(baseTotal));
    setOptimizedTotal(round3(optTotal));
    setCalculated(true);
  };

  // Auto-recalculate when sliders move
  useEffect(() => {
    if (calculated) {
      calculateEmissions();
    }
  }, [optimization.evShare, optimization.kmReduction, optimization.loadFactor]);

  const loadSampleData = () => {
    setData({
      carsKm: 3579333,
      trucksKm: 954489,
      busesKm: 195236,
      forkliftHours: 53690,
      planesHours: 119,
      lightingKwh: 818133,
      heatingKwhTh: 2577120,
      coolingKwh: 511333,
      computingKwh: 204533,
      subcontractorsTons: 129,
    });
    setOptimization({
      evShare: 30,
      kmReduction: 10,
      loadFactor: 80,
    });
    toast({
      title: "Sample Data Loaded",
      description: "Click Calculate to see the emissions breakdown.",
    });
  };

  const reset = () => {
    setData({
      carsKm: 0,
      trucksKm: 0,
      busesKm: 0,
      forkliftHours: 0,
      planesHours: 0,
      lightingKwh: 0,
      heatingKwhTh: 0,
      coolingKwh: 0,
      computingKwh: 0,
      subcontractorsTons: 0,
    });
    setOptimization({
      evShare: 0,
      kmReduction: 0,
      loadFactor: 0,
    });
    setCalculated(false);
    setBaselineEmissions([]);
    setOptimizedEmissions([]);
    setBaselineTotal(0);
    setOptimizedTotal(0);
    toast({
      title: "Data Reset",
      description: "All inputs and calculations have been cleared.",
    });
  };

  const saveReport = () => {
    const report: SavedReport = {
      data,
      optimization,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem('greenMeterReport', JSON.stringify(report));
    toast({
      title: "Report Saved",
      description: "Your emissions report has been saved successfully.",
    });
  };

  const loadReport = () => {
    const savedReport = localStorage.getItem('greenMeterReport');
    if (savedReport) {
      const report: SavedReport = JSON.parse(savedReport);
      setData(report.data);
      setOptimization(report.optimization);
      toast({
        title: "Report Loaded",
        description: `Report from ${new Date(report.timestamp).toLocaleString()} loaded successfully.`,
      });
    } else {
      toast({
        title: "No Saved Report",
        description: "No saved report found in localStorage.",
        variant: "destructive",
      });
    }
  };

  const exportCSV = () => {
    if (!calculated) {
      toast({
        title: "No Data to Export",
        description: "Please calculate emissions first before exporting.",
        variant: "destructive",
      });
      return;
    }

    // Create CSV content
    let csv = "Category,Baseline Emissions (tons CO2e),Optimized Emissions (tons CO2e)\n";
    
    // Add category data
    baselineEmissions.forEach((baseline, index) => {
      const optimized = optimizedEmissions[index];
      csv += `${baseline.category},${baseline.emissions},${optimized?.emissions || 0}\n`;
    });
    
    // Add totals
    csv += `\nTotal,${baselineTotal},${optimizedTotal}\n`;
    
    // Add metadata
    csv += `\nReport Date,${new Date().toLocaleString()}\n`;
    csv += `\nOptimization Settings:\n`;
    csv += `EV Share (%),${optimization.evShare}\n`;
    csv += `KM Reduction (%),${optimization.kmReduction}\n`;
    csv += `Load Factor (%),${optimization.loadFactor}\n`;
    
    // Create download
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `emissions-report-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    toast({
      title: "CSV Exported",
      description: "Emissions report has been exported successfully.",
    });
  };

  const updateData = (field: keyof EmissionsData, value: number) => {
    setData({ ...data, [field]: validateNumber(value) });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <header className="border-b bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h1 className="text-2xl font-bold tracking-tight flex items-center gap-3">
              <div className="bg-gradient-to-br from-primary to-secondary p-2 rounded-lg shadow-md">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="gradient-text">Earthlitycs</span>
            </h1>
            <div className="flex items-center gap-3 flex-wrap">
              <Button
                variant="outline"
                onClick={loadSampleData}
                data-testid="button-load-sample"
                className="font-medium"
              >
                Load Sample Data
              </Button>
              <Button
                variant="outline"
                onClick={reset}
                data-testid="button-reset"
                className="font-medium"
              >
                Reset
              </Button>
              <Button
                onClick={calculateEmissions}
                data-testid="button-calculate"
                className="font-semibold shadow-md"
              >
                Calculate
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {calculated && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <MetricCard
                label="Baseline Total"
                value={baselineTotal}
                testId="metric-baseline"
              />
              <MetricCard
                label="Optimized Total"
                value={optimizedTotal}
                comparison={{
                  value: optimizedTotal,
                  percentChange: baselineTotal > 0 ? ((optimizedTotal - baselineTotal) / baselineTotal) * 100 : 0,
                }}
                testId="metric-optimized"
              />
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <Button
                onClick={saveReport}
                variant="secondary"
                data-testid="button-save-report"
                className="font-medium"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Report
              </Button>
              <Button
                onClick={loadReport}
                variant="secondary"
                data-testid="button-load-report"
                className="font-medium"
              >
                <FolderOpen className="w-4 h-4 mr-2" />
                Load Report
              </Button>
              <Button
                onClick={exportCSV}
                variant="secondary"
                data-testid="button-export-csv"
                className="font-medium"
              >
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
            </div>
          </>
        )}

        <Card className="border-l-4 border-l-primary shadow-lg">
          <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <span className="text-primary">📊</span>
              INPUTS - ACTIVITY DATA
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-8 pt-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-1 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full" />
                <h3 className="text-base font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400">Transportation</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <EmissionsInput
                  label="Cars - distance (km / year)"
                  value={data.carsKm}
                  onChange={(val) => updateData('carsKm', val)}
                  unit="km / year"
                  icon={<Car className="w-4 h-4 text-blue-500" />}
                  testId="input-cars-distance"
                />
                <EmissionsInput
                  label="Trucks - distance (km / year)"
                  value={data.trucksKm}
                  onChange={(val) => updateData('trucksKm', val)}
                  unit="km / year"
                  icon={<Truck className="w-4 h-4 text-emerald-500" />}
                  testId="input-trucks-distance"
                />
                <EmissionsInput
                  label="Buses - distance (km / year)"
                  value={data.busesKm}
                  onChange={(val) => updateData('busesKm', val)}
                  unit="km / year"
                  icon={<Bus className="w-4 h-4 text-cyan-500" />}
                  testId="input-buses-distance"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-1 bg-gradient-to-b from-orange-500 to-amber-500 rounded-full" />
                <h3 className="text-base font-bold uppercase tracking-wide text-orange-600 dark:text-orange-400">Equipment</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <EmissionsInput
                  label="Forklifts - operating time (hours / year)"
                  value={data.forkliftHours}
                  onChange={(val) => updateData('forkliftHours', val)}
                  unit="hours / year"
                  icon={<PackageOpen className="w-4 h-4 text-orange-500" />}
                  testId="input-forklifts-hours"
                />
                <EmissionsInput
                  label="Cargo Planes - flight time (hours / year)"
                  value={data.planesHours}
                  onChange={(val) => updateData('planesHours', val)}
                  unit="hours / year"
                  icon={<Plane className="w-4 h-4 text-amber-500" />}
                  testId="input-planes-hours"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-1 bg-gradient-to-b from-green-500 to-teal-500 rounded-full" />
                <h3 className="text-base font-bold uppercase tracking-wide text-green-600 dark:text-green-400">Energy Consumption</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <EmissionsInput
                  label="Office Lighting - electricity (kWh / year)"
                  value={data.lightingKwh}
                  onChange={(val) => updateData('lightingKwh', val)}
                  unit="kWh / year"
                  icon={<Lightbulb className="w-4 h-4 text-purple-500" />}
                  testId="input-lighting-kwh"
                />
                <EmissionsInput
                  label="Heating - thermal energy (kWh-th / year)"
                  value={data.heatingKwhTh}
                  onChange={(val) => updateData('heatingKwhTh', val)}
                  unit="kWh-th / year"
                  icon={<Flame className="w-4 h-4 text-pink-500" />}
                  testId="input-heating-kwh"
                />
                <EmissionsInput
                  label="Cooling (A/C) - electricity (kWh / year)"
                  value={data.coolingKwh}
                  onChange={(val) => updateData('coolingKwh', val)}
                  unit="kWh / year"
                  icon={<Snowflake className="w-4 h-4 text-cyan-500" />}
                  testId="input-cooling-kwh"
                />
                <EmissionsInput
                  label="Computing (IT) - electricity (kWh / year)"
                  value={data.computingKwh}
                  onChange={(val) => updateData('computingKwh', val)}
                  unit="kWh / year"
                  icon={<Monitor className="w-4 h-4 text-teal-500" />}
                  testId="input-computing-kwh"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-1 bg-gradient-to-b from-purple-500 to-violet-500 rounded-full" />
                <h3 className="text-base font-bold uppercase tracking-wide text-purple-600 dark:text-purple-400">Services</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <EmissionsInput
                  label="Subcontractors - estimated emissions (tons / year)"
                  value={data.subcontractorsTons}
                  onChange={(val) => updateData('subcontractorsTons', val)}
                  unit="tons / year"
                  icon={<Users className="w-4 h-4 text-purple-500" />}
                  testId="input-subcontractors-tons"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-secondary shadow-lg">
          <CardHeader className="bg-gradient-to-r from-secondary/5 to-transparent">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <span className="text-secondary">🎚️</span>
              ADJUSTMENTS - SLIDERS
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <OptimizationSlider
              label="EV Share for Cars (%)"
              value={optimization.evShare}
              onChange={(val) => setOptimization({ ...optimization, evShare: validateNumber(val) })}
              min={0}
              max={100}
              testId="slider-ev-share"
            />
            <OptimizationSlider
              label="KM Reduction for Cars (%)"
              value={optimization.kmReduction}
              onChange={(val) => setOptimization({ ...optimization, kmReduction: validateNumber(val) })}
              min={0}
              max={100}
              testId="slider-km-reduction"
            />
            <OptimizationSlider
              label="Load Factor for Cargo Planes (%)"
              value={optimization.loadFactor}
              onChange={(val) => setOptimization({ ...optimization, loadFactor: validateNumber(val) })}
              min={0}
              max={100}
              testId="slider-load-factor"
            />
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <EmissionsPieChart data={optimizedEmissions} />
          <EmissionsBarChart baselineTotal={baselineTotal} optimizedTotal={optimizedTotal} />
        </div>

        {calculated && (
          <Card className="border-l-4 border-l-accent">
            <CardHeader className="bg-gradient-to-r from-accent/5 to-transparent">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <span className="text-accent">ℹ️</span>
                Assumptions
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Cars: 0.18 kg/km · Trucks: 0.90 kg/km · Buses: 1.10 kg/km · Forklifts: 4.0 kg/h · Planes: 9,000 kg/h · Lighting: 0.42 kg/kWh · Heating: 0.20 kg/kWh-th · 
                EV cars have 70% less emissions · Plane load factor applied as baseline percentage · All values assume average emissions factors. Results rounded to 3 decimal places.
              </p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
