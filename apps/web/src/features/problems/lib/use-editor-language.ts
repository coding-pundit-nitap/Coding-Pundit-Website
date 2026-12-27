'use client';

import { type ExecutionRequest, SUPPORTED_LANGUAGES } from '@pundit/contracts/judge';

import { useLocalValue, writeLocal } from '@/lib/local-store';

import { DEFAULT_LANGUAGE, LANGUAGE_STORAGE_KEY } from '../constants/submission.constants';

export function useEditorLanguage() {
  const savedLanguage = useLocalValue(LANGUAGE_STORAGE_KEY);
  const language: ExecutionRequest['language'] =
    SUPPORTED_LANGUAGES.find((option) => option === savedLanguage) ?? DEFAULT_LANGUAGE;

  function changeLanguage(nextLanguage: string) {
    writeLocal(LANGUAGE_STORAGE_KEY, nextLanguage);
  }

  return { language, changeLanguage };
}
