import config  from '../../convict-config';
import fs from 'fs';
import { glob } from 'glob';
import { setLoader, stopLoader } from 'scripts/common';

type AppAuthorization = {
  enable: boolean;
  label: string;
  actions: string[];
};

const actionNameRegEx =
  config.get('env') === 'development'
    ? /(?:[a-zA-Z]+)(?=\.actions\.ts)/gm
    : /(?:[a-zA-Z]+)(?=\.actions\.js)/gm;
const contentRegEx =
  config.get('env') === 'development'
    ? /(?<=')[a-zA-Z0-9_]+(?=')/gm
    : /(?<=")[a-zA-Z0-9_]+(?=")/gm;
const actionFilesRegEx =
  config.get('env') === 'development'
    ? '**/src/**/*.actions.ts'
    : '**/src/**/*.actions.js';

const appAuthorizations: AppAuthorization[] = [];

function fetchActions(file: string): string[] {
  const fileContent = fs.readFileSync(file, { encoding: 'utf8', flag: 'r' });
  const matches = fileContent.match(contentRegEx);
  return matches ? matches : [];
}

function setAuthorization(file: string) {
  const actions = fetchActions(file);
  const fileName = file.split('/').pop();
  const labelMatch = fileName?.match(actionNameRegEx);
  
  if (labelMatch && actions.length > 0) {
    const label = labelMatch.toString();
    appAuthorizations.push({ label, actions, enable: true });
  }
}

async function fetchAuthorizations() {
  setLoader("Récupération des autorisations dans l'application \n");

  const files = await glob(actionFilesRegEx);

  for (const file of files) setAuthorization(file);

  stopLoader(true);

  return appAuthorizations;
}

export { fetchAuthorizations };
