import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loginUser } from '@/store/authSlice';
import { logger } from '@/utils/logger';

interface SignInFormValues {
  email: string;
  password: string;
}

type SignInFormErrors = Partial<Record<keyof SignInFormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: SignInFormValues): SignInFormErrors {
  const errors: SignInFormErrors = {};

  if (!values.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  }

  return errors;
}

function SignInPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { status, error: submitError } = useAppSelector((state) => state.auth);
  const isSubmitting = status === 'loading';

  const { values, errors, handleChange, handleSubmit } =
    useFormik<SignInFormValues>({
      initialValues: { email: '', password: '' },
      validate,
      onSubmit: async (formValues) => {
        try {
          await dispatch(loginUser(formValues)).unwrap();
          navigate('/home', { replace: true });
        } catch (error) {
          logger.error('Sign-in failed', error);
        }
      },
    });

  return (
    <div className="h-screen w-full flex items-center justify-center bg-secondary-700 px-4">
      <div className="w-full max-w-sm bg-white rounded-lg shadow-sm p-8">
        <div className="mb-6 text-center">
          <h1 className="text-xl font-semibold text-grey-900">Sign In</h1>
          <p className="mt-1 text-sm text-grey-600">
            Enter your credentials to access your account.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              className="text-sm font-medium text-grey-800"
            >
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <p id="email-error" className="text-sm text-destructive">
                {errors.email}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-sm font-medium text-grey-800"
            >
              Password
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={values.password}
              onChange={handleChange}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'password-error' : undefined}
            />
            {errors.password && (
              <p id="password-error" className="text-sm text-destructive">
                {errors.password}
              </p>
            )}
          </div>

          {submitError && (
            <p role="alert" className="text-sm text-destructive">
              {submitError}
            </p>
          )}

          <Button type="submit" className={cn('mt-2')} disabled={isSubmitting}>
            {isSubmitting ? 'Signing In...' : 'Sign In'}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default SignInPage;
