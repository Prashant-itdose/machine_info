
"use client";

import { useState, useMemo } from 'react';
import type { Test } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Label } from '@/components/ui/label';
import { ArrowLeft, ArrowRight, ChevronsLeft, ChevronsRight, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

interface TestMappingProps {
  allTests: Test[];
  mappedTestIds: string[];
  onUpdateMappings: (newMappedTestIds: string[]) => void;
  parameterName: string;
}

const MAPPED_TEST_LIMIT = 10;

export function TestMapping({
  allTests,
  mappedTestIds,
  onUpdateMappings,
  parameterName
}: TestMappingProps) {
  const { toast } = useToast();
  const [currentMappedIds, setCurrentMappedIds] = useState(new Set(mappedTestIds));
  const [selectedAvailable, setSelectedAvailable] = useState<Set<string>>(new Set());
  const [selectedMapped, setSelectedMapped] = useState<Set<string>>(new Set());
  const [availableSearch, setAvailableSearch] = useState('');
  const [mappedSearch, setMappedSearch] = useState('');

  const filteredAvailableTests = useMemo(
    () => allTests
      .filter((test) => !currentMappedIds.has(test.id))
      .filter(test => test.name.toLowerCase().includes(availableSearch.toLowerCase())),
    [allTests, currentMappedIds, availableSearch]
  );
  
  const filteredMappedTests = useMemo(
    () => allTests
      .filter((test) => currentMappedIds.has(test.id))
      .filter(test => test.name.toLowerCase().includes(mappedSearch.toLowerCase())),
    [allTests, currentMappedIds, mappedSearch]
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
      if (currentMappedIds.size + selectedAvailable.size > MAPPED_TEST_LIMIT) {
        toast({
          variant: 'destructive',
          title: 'Mapping Limit Reached',
          description: `You can only map a maximum of ${MAPPED_TEST_LIMIT} tests.`,
        });
        return;
      }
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
      const allAvailableIds = filteredAvailableTests.map(t => t.id);
      if (currentMappedIds.size + allAvailableIds.length > MAPPED_TEST_LIMIT) {
        toast({
            variant: 'destructive',
            title: 'Mapping Limit Reached',
            description: `Cannot move all. You can only map a maximum of ${MAPPED_TEST_LIMIT} tests.`,
        });
        return;
      }
      setCurrentMappedIds(prev => new Set([...prev, ...allAvailableIds]));
    } else {
      setCurrentMappedIds(new Set());
      setSelectedMapped(new Set());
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
            Select tests from the available list and move them to the mapped list for this parameter. A maximum of {MAPPED_TEST_LIMIT} tests can be mapped.
        </p>
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-start gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Available Tests
              <Badge variant="secondary">{filteredAvailableTests.length}</Badge>
            </CardTitle>
            <CardDescription>Tests not yet mapped.</CardDescription>
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search available tests..."
                    className="pl-9"
                    value={availableSearch}
                    onChange={(e) => setAvailableSearch(e.target.value)}
                />
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-64 rounded-md border">
              <div className="p-4 space-y-2">
                {filteredAvailableTests.length > 0 ? filteredAvailableTests.map(test => (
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
        
        <div className="flex flex-row md:flex-col gap-2 justify-center self-center">
            <Button variant="outline" size="icon" onClick={() => moveAll('toMapped')} aria-label="Map all" disabled={filteredAvailableTests.length === 0}><ChevronsRight className="h-4 w-4" /></Button>
            <Button variant="outline" size="icon" onClick={() => moveSelected('toMapped')} disabled={selectedAvailable.size === 0} aria-label="Map selected"><ArrowRight className="h-4 w-4" /></Button>
            <Button variant="outline" size="icon" onClick={() => moveSelected('toAvailable')} disabled={selectedMapped.size === 0} aria-label="Unmap selected"><ArrowLeft className="h-4 w-4" /></Button>
            <Button variant="outline" size="icon" onClick={() => moveAll('toAvailable')} aria-label="Unmap all" disabled={currentMappedIds.size === 0}><ChevronsLeft className="h-4 w-4" /></Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
                Mapped Tests
                <Badge variant={currentMappedIds.size > MAPPED_TEST_LIMIT ? "destructive" : "secondary"}>
                    {currentMappedIds.size} / {MAPPED_TEST_LIMIT}
                </Badge>
            </CardTitle>
            <CardDescription>Tests mapped to this parameter.</CardDescription>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search mapped tests..."
                    className="pl-9"
                    value={mappedSearch}
                    onChange={(e) => setMappedSearch(e.target.value)}
                />
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-64 rounded-md border">
              <div className="p-4 space-y-2">
                {filteredMappedTests.length > 0 ? filteredMappedTests.map(test => (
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
        <Button onClick={() => onUpdateMappings(Array.from(currentMappedIds))} disabled={!hasChanges || currentMappedIds.size > MAPPED_TEST_LIMIT}>
          Update Mappings
        </Button>
      </div>
    </div>
  );
}
