"use client";

import { useState, useMemo } from "react";
import type { Machine, MachineParameter, TestMapping } from "@/lib/types";
import { initialMachines, initialParameters, initialTests, initialTestMappings } from "@/lib/data";
import { Header } from "@/components/header";
import { MachineList } from "@/components/machine-list";
import { MachineDetailsForm } from "@/components/machine-details-form";
import { MachineParametersTable } from "@/components/machine-parameters-table";
import { TestMapping } from "@/components/test-mapping";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";
import { useToast } from "@/hooks/use-toast";

export function MachineDashboard() {
  const { toast } = useToast();
  const [machines, setMachines] = useState<Machine[]>(initialMachines);
  const [parameters, setParameters] = useState<MachineParameter[]>(initialParameters);
  const [testMappings, setTestMappings] = useState<TestMapping[]>(initialTestMappings);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMachineId, setSelectedMachineId] = useState<string | null>(initialMachines[0]?.id || null);
  const [selectedParameterId, setSelectedParameterId] = useState<string | null>(null);
  const [isCreatingMachine, setIsCreatingMachine] = useState(false);
  const [activeTab, setActiveTab] = useState("params");

  const filteredMachines = useMemo(() =>
    machines.filter((m) =>
      m.machineName.toLowerCase().includes(searchQuery.toLowerCase())
    ),
    [machines, searchQuery]
  );

  const selectedMachine = useMemo(() =>
    machines.find((m) => m.id === selectedMachineId),
    [machines, selectedMachineId]
  );

  const machineParameters = useMemo(() =>
    parameters.filter((p) => p.machineId === selectedMachineId),
    [parameters, selectedMachineId]
  );

  const selectedParameter = useMemo(() =>
    parameters.find((p) => p.id === selectedParameterId),
    [parameters, selectedParameterId]
  );
  
  const mappedTestIds = useMemo(() =>
    testMappings
      .filter((m) => m.machineParameterId === selectedParameterId)
      .map((m) => m.testId),
    [testMappings, selectedParameterId]
  );

  const handleSelectMachine = (id: string) => {
    setSelectedMachineId(id);
    setSelectedParameterId(null);
    setIsCreatingMachine(false);
    setActiveTab("params");
  };
  
  const handleAddNewMachine = () => {
    setSelectedMachineId(null);
    setSelectedParameterId(null);
    setIsCreatingMachine(true);
    setActiveTab("params");
  };

  const handleSaveMachine = (machineData: Omit<Machine, "id">, id?: string) => {
    if (id) {
      setMachines(machines.map((m) => m.id === id ? { ...machineData, id } : m));
      toast({ title: "Success", description: "Machine updated successfully." });
    } else {
      const newId = `m${Date.now()}`;
      const newMachine = { ...machineData, id: newId };
      setMachines([...machines, newMachine]);
      setSelectedMachineId(newId);
      toast({ title: "Success", description: "Machine created successfully." });
    }
    setIsCreatingMachine(false);
  };
  
  const handleSaveParameter = (paramData: Omit<MachineParameter, "id" | "machineId">, id?: string) => {
    if (!selectedMachineId) return;
    if (id) {
        setParameters(parameters.map(p => p.id === id ? { ...p, ...paramData } : p));
        toast({ title: "Success", description: "Parameter updated successfully." });
    } else {
        const newId = `p${Date.now()}`;
        const newParameter = { ...paramData, id: newId, machineId: selectedMachineId };
        setParameters([...parameters, newParameter]);
        toast({ title: "Success", description: "Parameter added successfully." });
    }
  };

  const handleDeleteParameter = (id: string) => {
    setParameters(parameters.filter(p => p.id !== id));
    if (selectedParameterId === id) {
        setSelectedParameterId(null);
        setActiveTab("params");
    }
    toast({ title: "Success", description: "Parameter deleted successfully." });
  }

  const handleUpdateMappings = (newMappedTestIds: string[]) => {
    if (!selectedParameterId) return;

    const otherMappings = testMappings.filter(m => m.machineParameterId !== selectedParameterId);
    const newMappings = newMappedTestIds.map(testId => ({ machineParameterId: selectedParameterId, testId }));

    setTestMappings([...otherMappings, ...newMappings]);
    toast({ title: "Success", description: "Test mappings updated successfully." });
  };
  
  const handleSelectParameter = (id: string | null) => {
    setSelectedParameterId(id);
    if (id) {
      setActiveTab("mapping");
    } else {
      setActiveTab("params");
    }
  };

  return (
    <div className="flex h-screen w-full flex-col bg-background text-foreground">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <aside className="hidden w-80 flex-col border-r bg-card md:flex">
          <MachineList
            machines={filteredMachines}
            selectedMachineId={selectedMachineId}
            onSelectMachine={handleSelectMachine}
            onAddNew={handleAddNewMachine}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </aside>
        <main className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-6">
              {!selectedMachine && !isCreatingMachine ? (
                <div className="flex h-[80vh] items-center justify-center rounded-lg border-2 border-dashed">
                  <p className="text-muted-foreground">
                    Select a machine or add a new one to get started.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  <MachineDetailsForm
                    key={selectedMachine?.id || 'new'}
                    machine={selectedMachine}
                    isCreating={isCreatingMachine}
                    onSave={handleSaveMachine}
                    onCancel={() => setIsCreatingMachine(false)}
                  />
                  {selectedMachine && (
                    <Card>
                      <CardContent className="p-0">
                        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                          <div className="border-b p-4">
                            <TabsList>
                              <TabsTrigger value="params">Machine Parameters</TabsTrigger>
                              <TabsTrigger value="mapping" disabled={!selectedParameterId}>
                                Test Mapping
                              </TabsTrigger>
                            </TabsList>
                          </div>
                          <TabsContent value="params" className="p-4">
                            <MachineParametersTable
                              key={selectedMachineId}
                              parameters={machineParameters}
                              onSelectParameter={handleSelectParameter}
                              selectedParameterId={selectedParameterId}
                              onSaveParameter={handleSaveParameter}
                              onDeleteParameter={handleDeleteParameter}
                            />
                          </TabsContent>
                          <TabsContent value="mapping" className="p-4">
                            {selectedParameter && (
                              <TestMapping
                                key={selectedParameterId}
                                allTests={initialTests}
                                mappedTestIds={mappedTestIds}
                                onUpdateMappings={handleUpdateMappings}
                                parameterName={selectedParameter.paramAlias || selectedParameter.machineParam}
                              />
                            )}
                          </TabsContent>
                        </Tabs>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}
            </div>
          </ScrollArea>
        </main>
      </div>
    </div>
  );
}
