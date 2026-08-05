import { useRef } from 'react';
import { useFormik } from 'formik';

import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface NewConsultationFormValues {
  firstName: string;
  lastName: string;
  mrnNumber: string;
  dateOfBirth: string;
  confirmationGiven: boolean;
}

type NewConsultationFormErrors = Partial<
  Record<keyof NewConsultationFormValues, string>
>;

const NAME_REGEX = /^[A-Za-z\s'-]+$/;
const MRN_REGEX = /^[A-Za-z0-9-]+$/;
// Formik calls this on every value change (and on mount, and on submit) with the current values.
// It returns a NewConsultationFormErrors object where each key is only set if that field is invalid
function validate(
  values: NewConsultationFormValues,
): NewConsultationFormErrors {
  const errors: NewConsultationFormErrors = {};

  if (!values.firstName.trim()) {
    errors.firstName = 'First name is required.';
  } else if (!NAME_REGEX.test(values.firstName.trim())) {
    errors.firstName = 'Enter a valid first name.';
  }

  if (!values.lastName.trim()) {
    errors.lastName = 'Last name is required.';
  } else if (!NAME_REGEX.test(values.lastName.trim())) {
    errors.lastName = 'Enter a valid last name.';
  }

  if (values.mrnNumber.trim() && !MRN_REGEX.test(values.mrnNumber.trim())) {
    errors.mrnNumber = 'MRN number can only contain letters, numbers and -.';
  }

  if (!values.dateOfBirth) {
    errors.dateOfBirth = 'Date of birth is required.';
  } else if (new Date(values.dateOfBirth) > new Date()) {
    errors.dateOfBirth = 'Date of birth cannot be in the future.';
  }

  if (!values.confirmationGiven) {
    errors.confirmationGiven = 'Please confirm patient details and consent.';
  }

  return errors;
}

function RequiredMark() {
  return <span className="text-red-500">*</span>;
}

function NewConsultationPage() {
  const dobInputRef = useRef<HTMLInputElement>(null);

  const {
    values,
    errors,
    touched,
    submitCount,
    isValid,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  } = useFormik<NewConsultationFormValues>({
    initialValues: {
      firstName: '',
      lastName: '',
      mrnNumber: '',
      dateOfBirth: '',
      confirmationGiven: false,
    },
    validate,
    validateOnMount: true,
    onSubmit: (values: NewConsultationFormValues) => {
      console.log('Form submitted with values:', values);
      // Consultation start handling to be wired up later.
    },
  });

  const showError = (field: keyof NewConsultationFormValues) =>
    Boolean((touched[field] || submitCount > 0) && errors[field]);

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-grey-800">New Consultation</h1>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-6 rounded-lg bg-white p-6 shadow-sm"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="firstName"
              className="text-sm font-semibold text-grey-800"
            >
              First Name <RequiredMark />
            </label>
            <Input
              id="firstName"
              name="firstName"
              placeholder="Enter first name"
              value={values.firstName}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={showError('firstName')}
              aria-describedby={
                showError('firstName') ? 'firstName-error' : undefined
              }
            />
            {showError('firstName') && (
              <p id="firstName-error" className="text-sm text-destructive">
                {errors.firstName}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="lastName"
              className="text-sm font-semibold text-grey-800"
            >
              Last Name <RequiredMark />
            </label>
            <Input
              id="lastName"
              name="lastName"
              placeholder="Enter last name"
              value={values.lastName}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={showError('lastName')}
              aria-describedby={
                showError('lastName') ? 'lastName-error' : undefined
              }
            />
            {showError('lastName') && (
              <p id="lastName-error" className="text-sm text-destructive">
                {errors.lastName}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="mrnNumber"
              className="text-sm font-semibold text-grey-800"
            >
              Patient MRN Number
            </label>
            <Input
              id="mrnNumber"
              name="mrnNumber"
              placeholder="Enter MRN number"
              value={values.mrnNumber}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={showError('mrnNumber')}
              aria-describedby={
                showError('mrnNumber') ? 'mrnNumber-error' : undefined
              }
            />
            {showError('mrnNumber') && (
              <p id="mrnNumber-error" className="text-sm text-destructive">
                {errors.mrnNumber}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="dateOfBirth"
              className="text-sm font-semibold text-grey-800"
            >
              Date of Birth <RequiredMark />
            </label>
            <div className="relative">
              <Input
                ref={dobInputRef}
                id="dateOfBirth"
                name="dateOfBirth"
                type="date"
                value={values.dateOfBirth}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={showError('dateOfBirth')}
                aria-describedby={
                  showError('dateOfBirth') ? 'dateOfBirth-error' : undefined
                }
                className="sr-only"
              />
              <button
                type="button"
                onClick={() => {
                  const input = dobInputRef.current;
                  if (!input) return;
                  try {
                    if (typeof input.showPicker === 'function') {
                      input.showPicker();
                    } else {
                      input.focus();
                    }
                  } catch {
                    input.focus();
                  }
                }}
                aria-haspopup="dialog"
                className={cn(
                  'flex h-9 w-full items-center justify-between rounded-md border border-input px-3 py-1 text-base shadow-xs outline-none md:text-sm',
                  'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
                  showError('dateOfBirth') &&
                    'border-destructive ring-destructive/20 dark:ring-destructive/40',
                )}
              >
                <span
                  className={
                    values.dateOfBirth
                      ? 'text-grey-900'
                      : 'text-muted-foreground'
                  }
                >
                  {values.dateOfBirth
                    ? new Date(
                        `${values.dateOfBirth}T00:00:00`,
                      ).toLocaleDateString()
                    : 'Select DOB'}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="size-4 shrink-0 text-grey-600"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path strokeLinecap="round" d="M16 2v4M8 2v4M3 10h18" />
                </svg>
              </button>
            </div>
            {showError('dateOfBirth') && (
              <p id="dateOfBirth-error" className="text-sm text-destructive">
                {errors.dateOfBirth}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-grey-800">
            Confirmation Needed
          </span>
          <label
            htmlFor="confirmationGiven"
            className="flex items-center gap-2"
          >
            <Checkbox
              id="confirmationGiven"
              name="confirmationGiven"
              checked={values.confirmationGiven}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={showError('confirmationGiven')}
              aria-describedby={
                showError('confirmationGiven')
                  ? 'confirmationGiven-error'
                  : undefined
              }
            />
            <span className="text-sm text-grey-700">
              Please confirm patient details are correct and Consent given{' '}
              <RequiredMark />
            </span>
          </label>
          {showError('confirmationGiven') && (
            <p
              id="confirmationGiven-error"
              className="text-sm text-destructive"
            >
              {errors.confirmationGiven}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <Button
            type="button"
            onClick={() => resetForm()}
            className="w-auto border border-primary-500 bg-transparent text-primary-500 shadow-none hover:bg-primary-100"
          >
            Clear form
          </Button>

          <div className="flex items-center gap-3">
            <Button
              type="button"
              className="w-auto border border-primary-500 bg-transparent text-primary-500 shadow-none hover:bg-primary-100"
            >
              Upload
            </Button>
            <Button
              type="submit"
              disabled={!isValid}
              className={cn(
                'w-auto bg-linear-to-r from-sky-400 to-emerald-400 hover:opacity-90',
              )}
            >
              Start Consultation
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default NewConsultationPage;
