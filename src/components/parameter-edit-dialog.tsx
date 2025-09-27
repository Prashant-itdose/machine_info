"use client";

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { MachineParameter } from '@/lib/types';
import { roundUpToOptions } from '@/lib/data';
import { suggestParameterAliases } from '@/ai/flows/suggest-parameter-aliases';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Loader2, Sparkles } from 'lucide-react';

const formSchema = z.object({
  machineParam: z.string().min(1, 'Machine Param is required'),
  paramAlias: z.string().min(1, 'Param Alias is required'),
  suffix: z.string().optional().default(''),
  assayNo: z.string().optional().default(''),
  isOrderable: z.boolean().default(false),
  multiple: z.boolean().default(false),
  roundUpTo: z.number().min(0).max(4),
  isRound: z.boolean().default(false),
});

type ParameterFormValues = z.infer<typeof formSchema>;

interface ParameterEditDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  parameter: MachineParameter | null;
  onSave: (paramData: Omit<MachineParameter, "id" | "machineId">, id?: string) => void;
}

export function ParameterEditDialog({
  isOpen,
  setIsOpen,
  parameter,
  onSave,
}: ParameterEditDialogProps) {
    const { toast } = useToast();
    const [isSuggesting, setIsSuggesting] = useState(false);
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);

    const form = useForm<ParameterFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            machineParam: '',
            paramAlias: '',
            suffix: '',
            assayNo: '',
            isOrderable: false,
            multiple: false,
            roundUpTo: 0,
            isRound: false,
        },
    });

  useEffect(() => {
    if (isOpen) {
      form.reset({
        machineParam: parameter?.machineParam || '',
        paramAlias: parameter?.paramAlias || '',
        suffix: parameter?.suffix || '',
        assayNo: parameter?.assayNo || '',
        isOrderable: parameter?.isOrderable || false,
        multiple: parameter?.multiple || false,
        roundUpTo: parameter?.roundUpTo || 0,
        isRound: parameter?.isRound || false,
      });
      setSuggestions([]);
      setIsSuggesting(false);
      setIsPopoverOpen(false);
    }
  }, [isOpen, parameter, form]);

  const onSubmit = (data: ParameterFormValues) => {
    onSave(data, parameter?.id);
    setIsOpen(false);
  };
  
  const handleSuggest = async () => {
    const machineParam = form.getValues('machineParam');
    if (!machineParam) {
      toast({
        variant: 'destructive',
        title: 'Input required',
        description: 'Please enter a Machine Param value first.',
      });
      return;
    }

    setIsSuggesting(true);
    setIsPopoverOpen(true);
    try {
      const result = await suggestParameterAliases({ machineParameter: machineParam });
      setSuggestions(result.aliases);
    } catch (error) {
      console.error('Failed to get suggestions:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not fetch AI suggestions.',
      });
      setIsPopoverOpen(false);
    } finally {
      setIsSuggesting(false);
    }
  };

  const title = parameter ? 'Edit Machine Parameter' : 'Add New Machine Parameter';

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            Configure the machine parameter details. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 pl-1 py-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField control={form.control} name="machineParam" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Machine Param</FormLabel>
                        <FormControl><Input placeholder="e.g., GLU" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>
                <FormField control={form.control} name="paramAlias" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Param Alias</FormLabel>
                        <div className="flex items-center gap-2">
                            <FormControl><Input placeholder="e.g., Glucose" {...field} /></FormControl>
                            <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
                                <PopoverTrigger asChild>
                                    <Button type="button" variant="outline" size="icon" onClick={handleSuggest} disabled={isSuggesting}>
                                        {isSuggesting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-2" align="end">
                                    {isSuggesting ? (
                                        <div className="p-2">Loading...</div>
                                    ) : (
                                        <div className="flex flex-col gap-1">
                                            {suggestions.length > 0 ? (
                                                suggestions.map(s => (
                                                    <Button key={s} variant="ghost" size="sm" className="justify-start" onClick={() => { form.setValue('paramAlias', s); setIsPopoverOpen(false); }}>
                                                        {s}
                                                    </Button>
                                                ))
                                            ) : <div className="p-2 text-sm text-muted-foreground">No suggestions found.</div>}
                                        </div>
                                    )}
                                </PopoverContent>
                            </Popover>
                        </div>
                        <FormMessage />
                    </FormItem>
                )}/>
                <FormField control={form.control} name="suffix" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Suffix</FormLabel>
                        <FormControl><Input placeholder="e.g., mg/dL" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>
                <FormField control={form.control} name="assayNo" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Assay No.</FormLabel>
                        <FormControl><Input placeholder="e.g., A001" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center pt-2">
                <FormField control={form.control} name="isOrderable" render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm col-span-2 md:col-span-1">
                        <div className="space-y-0.5"><FormLabel>Orderable</FormLabel></div>
                        <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                    </FormItem>
                )}/>
                 <FormField control={form.control} name="multiple" render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm col-span-2 md:col-span-1">
                        <div className="space-y-0.5"><FormLabel>Multiple</FormLabel></div>
                        <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                    </FormItem>
                )}/>
                 <FormField control={form.control} name="isRound" render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm col-span-2 md:col-span-1">
                        <div className="space-y-0.5"><FormLabel>Is Round</FormLabel></div>
                        <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                    </FormItem>
                )}/>
                 <FormField control={form.control} name="roundUpTo" render={({ field }) => (
                    <FormItem className="col-span-2 md:col-span-1">
                        <FormLabel>Round Up To</FormLabel>
                        <Select onValueChange={(val) => field.onChange(Number(val))} defaultValue={String(field.value)} disabled={!form.watch('isRound')}>
                            <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                            <SelectContent>
                                {roundUpToOptions.map(opt => <SelectItem key={opt.value} value={String(opt.value)}>{opt.label}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </FormItem>
                )}/>
            </div>
          </form>
        </Form>
        <DialogFooter className="pt-4">
          <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button type="submit" onClick={form.handleSubmit(onSubmit)}>Save Parameter</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
