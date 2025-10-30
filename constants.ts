
import { CrmUser, MockFile, FileType, FileStatus } from './types';

export const MOCK_CRM_USERS: CrmUser[] = [
  {
    id: 'user-1',
    hash: 'A1B2C3D4',
    name: 'John Doe',
    address: '123 Main St, Anytown, USA',
    accountNumber: 'ACC-112233',
  },
  {
    id: 'user-2',
    hash: 'E5F6G7H8',
    name: 'Jane Smith',
    address: '456 Oak Ave, Somecity, USA',
    accountNumber: 'ACC-445566',
  },
  {
    id: 'user-3',
    hash: 'I9J0K1L2',
    name: 'ContractCorp',
    address: '789 Pine Blvd, Businessville, USA',
    accountNumber: 'ACC-778899',
  },
];

// We return a new array from a function to ensure the initial state is always fresh on reset.
export const getInitialFiles = (): MockFile[] => [
  {
    id: 'file-1',
    name: 'w2-form-2023.pdf',
    originalName: 'w2-form-2023.pdf',
    type: FileType.TaxForm,
    content: 'Name: John Doe; Address: 123 Main St, Anytown, USA; Account: ACC-112233;',
    status: FileStatus.Pending,
  },
  {
    id: 'file-2',
    name: 'invoice-q4.pdf',
    originalName: 'invoice-q4.pdf',
    type: FileType.Invoice,
    content: 'Name: Jane Smith; Address: 456 Oak Ave, Somecity, USA; Account: ACC-445566;',
    status: FileStatus.Pending,
  },
  {
    id: 'file-3',
    name: 'service-agreement.docx',
    originalName: 'service-agreement.docx',
    type: FileType.Contract,
    content: 'Name: ContractCorp; Address: 789 Pine Blvd, Businessville, USA; Account: ACC-778899;',
    status: FileStatus.Pending,
  },
  {
    id: 'file-4',
    name: 'invoice-nov.pdf',
    originalName: 'invoice-nov.pdf',
    type: FileType.Invoice,
    content: 'Name: Jane Smith; Address: 999 Wrong Way, Somecity, USA; Account: ACC-445566;',
    status: FileStatus.Pending,
  },
    {
    id: 'file-5',
    name: 'tax-return-draft.pdf',
    originalName: 'tax-return-draft.pdf',
    type: FileType.TaxForm,
    content: 'Name: Peter Pan; Address: 1 Neverland; Account: ACC-000000;',
    status: FileStatus.Pending,
  },
   {
    id: 'file-6',
    name: 'contract-renewal.docx',
    originalName: 'contract-renewal.docx',
    type: FileType.Contract,
    content: 'Name: ContractCorp; Address: 789 Pine Blvd, Businessville, USA; Account: ACC-INVALID;',
    status: FileStatus.Pending,
  },
  {
    id: 'file-7',
    name: 'receipt-photo.jpg',
    originalName: 'receipt-photo.jpg',
    type: FileType.Image,
    content: 'OCR Scanned Text: Name: John Doe; Total: $42.00; Store: FakeMart;',
    status: FileStatus.Pending,
  },
  {
    id: 'file-8',
    name: 'notes.txt',
    originalName: 'notes.txt',
    type: FileType.Text,
    content: 'This is a test file with no matching user data.',
    status: FileStatus.Pending,
  },
];
