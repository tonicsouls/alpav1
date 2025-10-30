
import { ProcessingAction, Platform } from '../types';

const INCOMING_PATH = '/docs/incoming/';
const PROCESSED_PATH = '/docs/processed/';

export const generateCliCommand = (
  originalName: string,
  newName: string,
  action: ProcessingAction,
  platform: Platform
): string => {
  const source = `${INCOMING_PATH}${originalName}`;
  const destination = `${PROCESSED_PATH}${newName}`;

  if (platform === 'WINDOWS') {
    const winSource = source.replace(/\//g, '\\');
    const winDestination = destination.replace(/\//g, '\\');
    if (action === 'RENAME') {
      return `move "${winSource}" "${winDestination}"`;
    } else { // SYMLINK
      // Windows mklink syntax is: mklink "Link" "Target"
      return `mklink "${winDestination}" "${winSource}"`;
    }
  } else { // UNIX
    if (action === 'RENAME') {
      return `mv "${source}" "${destination}"`;
    } else { // SYMLINK
      return `ln -s "${source}" "${destination}"`;
    }
  }
};
