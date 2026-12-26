'use client';

import { type FormEvent, useState } from 'react';

import { contactDetailsSchema } from '@pundit/contracts';
import { Badge, Button, Input } from '@pundit/ui';

import {
  AuthNotice,
  type FieldErrors,
  FormField,
  toFieldErrors,
  updateContactDetails,
} from '@/features/auth';
import { ApiRequestError } from '@/lib/api';

import {
  CONTACT_CARD_ACTION,
  CONTACT_CARD_COMING_SOON,
  CONTACT_CARD_DESCRIPTION,
  CONTACT_CARD_ERROR,
  CONTACT_CARD_PENDING,
  CONTACT_CARD_SUCCESS,
  CONTACT_CARD_TITLE,
  CONTACT_FIELDS,
} from './ProfileSettingsSection.constants';
import type { ProfileFormProps, ProfileNotice } from './ProfileSettingsSection.interface';
import { toContactValues } from './to-contact-values';

export function ContactDetailsForm({ user, onUpdate }: ProfileFormProps) {
  const savedValues = toContactValues(user);
  const [values, setValues] = useState(savedValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSaving, setIsSaving] = useState(false);
  const [notice, setNotice] = useState<ProfileNotice | null>(null);

  const isAvailable = user.linkedinUrl !== undefined;
  const changedFields = CONTACT_FIELDS.filter(
    ({ name }) => values[name].trim() !== savedValues[name],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (changedFields.length === 0) return;

    const changes = contactDetailsSchema
      .partial()
      .safeParse(
        Object.fromEntries(changedFields.map(({ name }) => [name, values[name].trim() || null])),
      );

    setNotice(null);
    setErrors(changes.success ? {} : toFieldErrors(changes.error.issues));

    if (!changes.success) {
      document.getElementById(String(changes.error.issues[0]?.path[0]))?.focus();
      return;
    }

    setIsSaving(true);

    try {
      const updatedUser = await updateContactDetails(changes.data);
      onUpdate(updatedUser);
      setValues(toContactValues(updatedUser));
      setNotice({ message: CONTACT_CARD_SUCCESS, tone: 'info' });
    } catch (error) {
      setNotice({
        message: error instanceof ApiRequestError ? error.message : CONTACT_CARD_ERROR,
        tone: 'error',
      });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section
      aria-labelledby="contact-title"
      className="border-border bg-card rounded-card mt-6 border p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-3">
        <h2 id="contact-title" className="text-xl font-semibold tracking-tight">
          {CONTACT_CARD_TITLE}
        </h2>
        {!isAvailable && <Badge>{CONTACT_CARD_COMING_SOON}</Badge>}
      </div>
      <p className="text-muted-foreground mt-1 text-sm">{CONTACT_CARD_DESCRIPTION}</p>

      <form onSubmit={handleSubmit} noValidate>
        <fieldset disabled={!isAvailable || isSaving} className="mt-6 flex min-w-0 flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {CONTACT_FIELDS.map(({ name, label, ...inputProps }) => (
              <FormField key={name} id={name} label={label} error={errors[name]}>
                <Input
                  {...inputProps}
                  id={name}
                  name={name}
                  value={values[name]}
                  onChange={(event) => setValues({ ...values, [name]: event.target.value })}
                  autoCapitalize="none"
                  spellCheck={false}
                  aria-invalid={Boolean(errors[name])}
                  aria-describedby={errors[name] ? `${name}-error` : undefined}
                />
              </FormField>
            ))}
          </div>

          {notice && <AuthNotice message={notice.message} tone={notice.tone} />}

          <Button type="submit" className="w-fit" disabled={changedFields.length === 0}>
            {isSaving ? CONTACT_CARD_PENDING : CONTACT_CARD_ACTION}
          </Button>
        </fieldset>
      </form>
    </section>
  );
}
