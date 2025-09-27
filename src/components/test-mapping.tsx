"use client";

import { useState, useMemo } from 'react';
import type { Test } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Label } from '@/components/ui/label';
import { ArrowLeft, ArrowRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

interface TestMappingProps {
  allTests: Test[];
  mappedTestIds: string[];
  onUpdateMappings: (newMappedTestIds: string[]) => void;
  parameterName: string;
}

export function TestMapping({
  allTests,
  mappedTestIds,
  onUpdateMappings,
  parameterName
}: TestMappingProps) {
  const [currentMappedIds, setCurrentMappedIds] = useState(new Set(mappedTestIds));
  const [selectedAvailable, setSelectedAvailable] = useState<Set<string>>(new Set());
  const [selectedMapped, setSelectedMapped] = useState<Set<string>>(new Set());

  const availableTests = useMemo(
    () => allTests.filter((test) => !currentMappedIds.has(test.id)),
    [allTests, currentMappedIds]
  );
  
  const mappedTests = useMemo(
    () => allTests.filter((test) => currentMappedIds.has(test.id)),
    [allTests, currentMappedIds]
  );

  const handleSelect = (list: 'available' | 'mapped', testId: string) => {
    const updater = list === 'available' ? setSelectedAvailable : setSelectedMapped;
    updater(prev => {
      const newSet = new Set(prev);
      if (newSet.has(testId)) {
        newSet.delete(testId);
      } else {
        newSet.add(testId);
      }
      return newSet;
    });
  };

  const moveSelected = (direction: 'toMapped' | 'toAvailable') => {
    if (direction === 'toMapped') {
      setCurrentMappedIds(prev => new Set([...prev, ...selectedAvailable]));
      setSelectedAvailable(new Set());
    } else {
      const newMappedIds = new Set(currentMappedIds);
      selectedMapped.forEach(id => newMappedIds.delete(id));
      setCurrentMappedIds(newMappedIds);
      setSelectedMapped(new Set());
    }
  };
  
  const moveAll = (direction: 'toMapped' | 'toAvailable') => {
    if (direction === 'toMapped') {
      setCurrentMappedIds(new Set(allTests.map(t => t.id)));
    } else {
      setCurrentMappedIds(new Set());
    }
  };

  const hasChanges = useMemo(() => {
    if (currentMappedIds.size !== mappedTestIds.length) return true;
    for (const id of mappedTestIds) {
        if (!currentMappedIds.has(id)) return true;
    }
    return false;
  }, [currentMappedIds, mappedTestIds]);

  return (
    <div>
        <h3 className="text-lg font-semibold mb-2">Test Mapping for <span className="text-primary">{parameterName}</span></h3>
        <p className="text-sm text-muted-foreground mb-4">
            Select tests from the available list and move them to the mapped list for this parameter.
        </p>
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
        <Card>
          <CardHeader><CardTitle>Available Tests</CardTitle></CardHeader>
          <CardContent>
            <ScrollArea className="h-64 rounded-md border">
              <div className="p-4 space-y-2">
                {availableTests.length > 0 ? availableTests.map(test => (
                  <div key={test.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`avail-${test.id}`}
                      checked={selectedAvailable.has(test.id)}
                      onCheckedChange={() => handleSelect('available', test.id)}
                    />
                    <Label htmlFor={`avail-${test.id}`} className="font-normal cursor-pointer flex-1">{test.name}</Label>
                  </div>
                )) : <p className="text-sm text-muted-foreground text-center p-4">No more tests available.</p>}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
        
        <div className="flex flex-row md:flex-col gap-2 justify-center">
            <Button variant="outline" size="icon" onClick={() => moveAll('toMapped')} aria-label="Map all"><ChevronsRight className="h-4 w-4" /></Button>
            <Button variant="outline" size="icon" onClick={() => moveSelected('toMapped')} disabled={selectedAvailable.size === 0} aria-label="Map selected"><ArrowRight className="h-4 w-4" /></Button>
            <Button variant="outline" size="icon" onClick={() => moveSelected('toAvailable')} disabled={selectedMapped.size === 0} aria-label="Unmap selected"><ArrowLeft className="h-4 w-4" /></Button>
            <Button variant="outline" size="icon" onClick={() => moveAll('toAvailable')} aria-label="Unmap all"><ChevronsLeft className="h-4 w-4" /></Button>
        </div>

        <Card>
          <CardHeader><CardTitle>Mapped Tests</CardTitle></CardHeader>
          <CardContent>
            <ScrollArea className="h-64 rounded-md border">
              <div className="p-4 space-y-2">
                {mappedTests.length > 0 ? mappedTests.map(test => (
                  <div key={test.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`mapped-${test.id}`}
                      checked={selectedMapped.has(test.id)}
                      onCheckedChange={() => handleSelect('mapped', test.id)}
                    />
                    <Label htmlFor={`mapped-${test.id}`} className="font-normal cursor-pointer flex-1">{test.name}</Label>
                  </div>
                )) : <p className="text-sm text-muted-foreground text-center p-4">No tests mapped.</p>}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
      <div className="mt-6 flex justify-end">
        <Button onClick={() => onUpdateMappings(Array.from(currentMappedIds))} disabled={!hasChanges}>
          Update Mappings
        </Button>
      </div>
    </div>
  );
}
