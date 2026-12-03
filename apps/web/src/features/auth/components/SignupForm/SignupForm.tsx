'use client';

import { type FormEvent, useState } from 'react';

import { registerSchema, ROLL_NUMBER_EXAMPLE, studentDetailsSchema } from '@pundit/contracts/auth';
import { Button, Input, Select } from '@pundit/ui';

import {
  BRANCH_OPTIONS,
  PASSWORD_MISMATCH_MESSAGE,
  YEAR_OPTIONS,
} from '../../constants/auth-form.constants';
import { toFieldErrors } from '../../lib/to-field-errors';
import type { FieldErrors } from '../../types/field-errors.types';
import { AuthNotice } from '../AuthNotice';
import { FormField } from '../FormField';

export function SignupForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const values = Object.fromEntries(new FormData(form));
    const account = registerSchema.safeParse(values);
    const details = studentDetailsSchema.safeParse(values);
    const nextErrors: FieldErrors = toFieldErrors([
      ...(account.error?.issues ?? []),
      ...(details.error?.issues ?? []),
    ]);

    if (values.password !== values.confirmPassword) {
      nextErrors.confirmPassword = PASSWORD_MISMATCH_MESSAGE;
    }

    setErrors(nextErrors);
    setIsSubmitted(Object.keys(nextErrors).length === 0);
  }

  const fieldProps = (name: string) => ({
    id: name,
    name,
    required: true,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <FormField id="fullName" label="Full name" error={errors.fullName}>
        <Input {...fieldProps('fullName')} autoComplete="name" placeholder="Your full name" />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="rollNumber" label="Roll number" error={errors.rollNumber}>
          <Input
            {...fieldProps('rollNumber')}
            autoCapitalize="characters"
            autoComplete="off"
            maxLength={ROLL_NUMBER_EXAMPLE.length}
            placeholder={`e.g. ${ROLL_NUMBER_EXAMPLE}`}
            className="uppercase placeholder:normal-case"
          />
        </FormField>
        <FormField id="year" label="Year" error={errors.year}>
          <Select {...fieldProps('year')} defaultValue="">
            <option value="" disabled>
              Select year
            </option>
            {YEAR_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </FormField>
      </div>

      <FormField id="branch" label="Branch" error={errors.branch}>
        <Select {...fieldProps('branch')} defaultValue="">
          <option value="" disabled>
            Select branch
          </option>
          {BRANCH_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </FormField>

      <FormField id="email" label="Institute email" error={errors.email}>
        <Input
          {...fieldProps('email')}
          type="email"
          autoComplete="email"
          placeholder="you@nitap.ac.in"
        />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="password" label="Password" error={errors.password}>
          <Input
            {...fieldProps('password')}
            type="password"
            autoComplete="new-password"
            placeholder="12+ characters"
          />
        </FormField>
        <FormField id="confirmPassword" label="Confirm password" error={errors.confirmPassword}>
          <Input
            {...fieldProps('confirmPassword')}
            type="password"
            autoComplete="new-password"
            placeholder="Repeat password"
          />
        </FormField>
      </div>

      <Button type="submit" size="lg" className="mt-2 w-full">
        Create account
      </Button>

      {isSubmitted && <AuthNotice />}
    </form>
  );
}
