'use client';

import { useState, useSyncExternalStore } from 'react';

import { CODE_DRAFT_KEY_PREFIX } from '../constants/submission.constants';

function readDraft(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeDraft(key: string, code: string): void {
  try {
    sessionStorage.setItem(key, code);
  } catch {
    return;
  }
}

const subscribeToNothing = () => () => undefined;

export function useCodeDraft(id: string, starterCode: string) {
  const key = `${CODE_DRAFT_KEY_PREFIX}${id}`;
  const savedCode = useSyncExternalStore(
    subscribeToNothing,
    () => readDraft(key),
    () => null,
  );
  const [editedCode, setEditedCode] = useState<{ key: string; code: string } | null>(null);
  const code = editedCode?.key === key ? editedCode.code : savedCode || starterCode;

  function changeCode(nextCode: string) {
    setEditedCode({ key, code: nextCode });
    writeDraft(key, nextCode);
  }

  return { code, changeCode, isChanged: code !== starterCode };
}
