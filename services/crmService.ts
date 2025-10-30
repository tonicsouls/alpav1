
import { MOCK_CRM_USERS } from '../constants';
import { MockFile, ValidationResult, CrmUser } from '../types';

const parseContent = (content: string): Record<string, string> => {
  const data: Record<string, string> = {};
  content.split(';').forEach(pair => {
    const [key, value] = pair.split(':');
    if (key && value) {
      data[key.trim().toLowerCase()] = value.trim();
    }
  });
  return data;
};

export const validateDocument = async (file: MockFile): Promise<ValidationResult> => {
  const fileData = parseContent(file.content);
  
  const user = MOCK_CRM_USERS.find(u => u.name === fileData.name);

  if (!user) {
    return { success: false, reason: `User '${fileData.name}' not found in CRM.` };
  }

  if (user.address !== fileData.address) {
    return { success: false, user, reason: `Address mismatch. File: '${fileData.address}', CRM: '${user.address}'.` };
  }

  if (user.accountNumber !== fileData.account) {
    return { success: false, user, reason: `Account number mismatch. File: '${fileData.account}', CRM: '${user.accountNumber}'.` };
  }

  return { success: true, user, reason: 'All credentials validated successfully against CRM records.' };
};
