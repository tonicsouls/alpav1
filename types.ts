
export enum FileType {
  TaxForm = 'TAX_FORM',
  Invoice = 'INVOICE',
  Contract = 'CONTRACT',
  Image = 'IMAGE',
  Text = 'TEXT',
}

export enum FileStatus {
  Pending = 'PENDING',
  Scanning = 'SCANNING',
  Validating = 'VALIDATING',
  Success = 'SUCCESS',
  Error = 'ERROR',
}

export interface MockFile {
  id: string;
  name: string;
  originalName: string;
  type: FileType;
  content: string; // Simplified content for validation
  status: FileStatus;
  userHash?: string;
  validationLog?: string;
  processedName?: string;
  isSymlink?: boolean;
}

export interface CrmUser {
  id: string;
  hash: string;
  name: string;
  address: string;
  accountNumber: string;
}

export type RenameOption = 'PREFIX' | 'SUFFIX';

export type ProcessingAction = 'RENAME' | 'SYMLINK';

export type Platform = 'UNIX' | 'WINDOWS';

export interface ValidationResult {
  success: boolean;
  user?: CrmUser;
  reason: string;
}

export type ProcessingMode = 'CLOUD' | 'LOCAL';

export interface WorkflowStep {
  id: string;
  name: string;
  status: 'waiting' | 'active' | 'complete' | 'error';
  message?: string;
}

export type View = 'DASHBOARD' | 'WORKFLOWS' | 'LOGS' | 'SETTINGS';

export interface LogEntry {
  text: string;
  type: 'normal' | 'command';
}
