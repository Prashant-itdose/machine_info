import type { Machine, MachineParameter, Test, TestMapping } from './types';

export const initialMachines: Machine[] = [
  {
    id: 'm1',
    machineName: 'AU480',
    centre: 'Metropolis',
    globalMachineId: 'GL-AU480-1',
    itdKey: 'ITD-AU480',
  },
  {
    id: 'm2',
    machineName: 'Cobas 6000',
    centre: 'Central Lab',
    globalMachineId: 'GL-C6000-1',
    itdKey: 'ITD-C6000',
  },
  {
    id: 'm3',
    machineName: 'Vidas 3',
    centre: 'Regional Unit',
    globalMachineId: 'GL-VIDAS3-1',
    itdKey: 'ITD-VIDAS3',
  },
];

export const initialParameters: MachineParameter[] = [
  {
    id: 'p1',
    machineId: 'm1',
    machineParam: 'GLU',
    paramAlias: 'Glucose',
    suffix: 'mg/dL',
    assayNo: 'A001',
    isOrderable: true,
    multiple: false,
    roundUpTo: 0,
    isRound: true,
  },
  {
    id: 'p2',
    machineId: 'm1',
    machineParam: 'UREA',
    paramAlias: 'Urea',
    suffix: 'mg/dL',
    assayNo: 'A002',
    isOrderable: true,
    multiple: false,
    roundUpTo: 1,
    isRound: true,
  },
  {
    id: 'p3',
    machineId: 'm2',
    machineParam: 'CREAT',
    paramAlias: 'Creatinine',
    suffix: 'mg/dL',
    assayNo: 'B001',
    isOrderable: true,
    multiple: false,
    roundUpTo: 2,
    isRound: true,
  },
  {
    id: 'p4',
    machineId: 'm3',
    machineParam: 'TSH',
    paramAlias: 'Thyroid-Stimulating Hormone',
    suffix: 'uIU/mL',
    assayNo: 'C001',
    isOrderable: false,
    multiple: true,
    roundUpTo: 3,
    isRound: false,
  },
];

export const initialTests: Test[] = [
  { id: 't1', name: 'Glucose - Fasting' },
  { id: 't2', name: 'Glucose - Postprandial' },
  { id: 't3', name: 'Blood Urea Nitrogen' },
  { id: 't4', name: 'Serum Creatinine' },
  { id: 't5', name: 'TSH, Ultrasensitive' },
  { id: 't6', name: 'Free T3' },
  { id: 't7', name: 'Free T4' },
  { id: 't8', name: 'Lipid Profile' },
  { id: 't9', name: 'HbA1c' },
  { id: 't10', name: 'CBC' },
];

export const initialTestMappings: TestMapping[] = [
  { machineParameterId: 'p1', testId: 't1' },
  { machineParameterId: 'p1', testId: 't2' },
  { machineParameterId: 'p2', testId: 't3' },
];

export const centres: string[] = ['Metropolis', 'Central Lab', 'Regional Unit', 'North Wing', 'South Wing'];
export const roundUpToOptions = [
    { label: '0 Decimals', value: 0 },
    { label: '1 Decimal', value: 1 },
    { label: '2 Decimals', value: 2 },
    { label: '3 Decimals', value: 3 },
    { label: '4 Decimals', value: 4 },
];
