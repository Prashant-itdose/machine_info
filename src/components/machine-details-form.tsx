"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import type { Machine } from "@/lib/types";
import { centres } from "@/lib/data";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const formSchema = z.object({
  machineName: z.string().min(1, "Machine name is required"),
  centre: z.string().min(1, "Centre is required"),
  globalMachineId: z.string().min(1, "Global Machine ID is required"),
  itdKey: z.string().min(1, "ITD Key is required"),
});

type MachineFormValues = z.infer<typeof formSchema>;

interface MachineDetailsFormProps {
  machine: Machine | null | undefined;
  isCreating: boolean;
  onSave: (data: MachineFormValues, id?: string) => void;
  onCancel: () => void;
}

export function MachineDetailsForm({
  machine,
  isCreating,
  onSave,
  onCancel,
}: MachineDetailsFormProps) {
  const form = useForm<MachineFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      machineName: machine?.machineName || "",
      centre: machine?.centre || "",
      globalMachineId: machine?.globalMachineId || "",
      itdKey: machine?.itdKey || "",
    },
  });

  const onSubmit = (data: MachineFormValues) => {
    onSave(data, machine?.id);
  };

  const title = isCreating ? "Create New Machine" : "Machine Information";
  const description = isCreating
    ? "Fill in the details for the new machine."
    : `Editing details for ${machine?.machineName}.`;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="machineName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Machine Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., AU480" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="centre"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Centre</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a centre" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {centres.map((centre) => (
                          <SelectItem key={centre} value={centre}>
                            {centre}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="globalMachineId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Global Machine ID</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., GL-AU480-1" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="itdKey"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ITD Key</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., ITD-AU480" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex justify-end gap-2">
              {isCreating && (
                <Button type="button" variant="outline" onClick={onCancel}>
                  Cancel
                </Button>
              )}
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
