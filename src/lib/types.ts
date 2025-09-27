export interface Machine {
  id: string;
  machineName: string;
  centre: string;
  globalMachineId: string;
  itdKey: string;
}

export interface MachineParameter {
  id: string;
  machineId: string;
  machineParam: string;
  paramAlias: string;
  suffix: string;
  assayNo: string;
  isOrderable: boolean;
  multiple: boolean;
  roundUpTo: number;
  isRound: boolean;
}

export interface Test {
  id: string;
  name: string;
}

export interface TestMapping {
  machineParameterId: string;
  testId: string;
}
