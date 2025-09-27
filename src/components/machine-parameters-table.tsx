"use client";

import { useState } from 'react';
import type { MachineParameter } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, PlusCircle, CheckCircle2, XCircle, ChevronRight, ChevronDown, Map } from 'lucide-react';
import { ParameterEditDialog } from './parameter-edit-dialog';
import { cn } from '@/lib/utils';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface MachineParametersTableProps {
  parameters: MachineParameter[];
  selectedParameterId: string | null;
  onSelectParameter: (id: string | null) => void;
  onSaveParameter: (paramData: Omit<MachineParameter, "id" | "machineId">, id?: string) => void;
  onDeleteParameter: (id: string) => void;
}

export function MachineParametersTable({
  parameters,
  selectedParameterId,
  onSelectParameter,
  onSaveParameter,
  onDeleteParameter,
}: MachineParametersTableProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingParameter, setEditingParameter] = useState<MachineParameter | null>(null);

  const handleAddNew = () => {
    setEditingParameter(null);
    setIsDialogOpen(true);
  };
  
  const handleEdit = (param: MachineParameter) => {
    setEditingParameter(param);
    setIsDialogOpen(true);
  };

  const handleRowClick = (id: string) => {
    onSelectParameter(selectedParameterId === id ? null : id);
  };

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Parameter
        </Button>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]"></TableHead>
              <TableHead>Machine Param</TableHead>
              <TableHead>Param Alias</TableHead>
              <TableHead>Orderable</TableHead>
              <TableHead>Multiple</TableHead>
              <TableHead>Round</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {parameters.length > 0 ? (
              parameters.map((param) => (
                <TableRow
                  key={param.id}
                  onClick={() => handleRowClick(param.id)}
                  className={cn("cursor-pointer", param.id === selectedParameterId && 'bg-secondary/50')}
                >
                  <TableCell className="px-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Map Tests">
                      {selectedParameterId === param.id ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                    </Button>
                  </TableCell>
                  <TableCell className="font-medium">{param.machineParam}</TableCell>
                  <TableCell>{param.paramAlias}</TableCell>
                  <TableCell>
                    {param.isOrderable ? <CheckCircle2 className="h-5 w-5 text-green-500" /> : <XCircle className="h-5 w-5 text-red-500" />}
                  </TableCell>
                  <TableCell>{param.multiple}</TableCell>
                  <TableCell>
                    {param.isRound ? <Badge variant="outline">Yes ({param.roundUpTo})</Badge> : <Badge variant="secondary">No</Badge>}
                  </TableCell>
                  <TableCell className="text-right">
                    <AlertDialog>
                        <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0" onClick={(e) => e.stopPropagation()}>
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                            <DropdownMenuItem onClick={() => onSelectParameter(param.id)}>
                              <Map className="mr-2 h-4 w-4" />
                              <span>Map Tests</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEdit(param)}>Edit</DropdownMenuItem>
                            <AlertDialogTrigger asChild>
                                <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10">Delete</DropdownMenuItem>
                            </AlertDialogTrigger>
                        </DropdownMenuContent>
                        </DropdownMenu>
                         <AlertDialogContent onClick={(e) => e.stopPropagation()}>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete the parameter and any associated test mappings.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                onClick={() => onDeleteParameter(param.id)}
                            >
                                Delete
                            </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center">
                  No parameters found for this machine.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <ParameterEditDialog
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        parameter={editingParameter}
        onSave={onSaveParameter}
      />
    </div>
  );
}
