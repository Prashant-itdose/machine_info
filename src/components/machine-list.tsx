"use client";

import type { Machine } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PlusCircle, Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface MachineListProps {
  machines: Machine[];
  selectedMachineId: string | null;
  onSelectMachine: (id: string) => void;
  onAddNew: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export function MachineList({
  machines,
  selectedMachineId,
  onSelectMachine,
  onAddNew,
  searchQuery,
  setSearchQuery,
}: MachineListProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search machines..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="space-y-1 p-4 pt-0">
          {machines.map((machine) => (
            <Button
              key={machine.id}
              variant="ghost"
              className={cn(
                "w-full justify-start text-left h-auto py-2",
                machine.id === selectedMachineId && "bg-accent text-accent-foreground"
              )}
              onClick={() => onSelectMachine(machine.id)}
            >
                <div>
                    <div className="font-semibold">{machine.machineName}</div>
                    <div className="text-xs text-muted-foreground">{machine.centre}</div>
                </div>
            </Button>
          ))}
        </div>
      </ScrollArea>
      <div className="mt-auto border-t p-4">
        <Button className="w-full" onClick={onAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Machine
        </Button>
      </div>
    </div>
  );
}
