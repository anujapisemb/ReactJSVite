import * as React from 'react';

import { cn } from '@/lib/utils';

function Button({
  className,
  type = 'button',
  ...props
}: React.ComponentProps<'button'>) {
  return (
    <button
      type={type}
      data-slot="button"
      className={cn(
        'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-colors outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 focus-visible:ring-ring/50 focus-visible:ring-[3px]',
        'bg-secondary-500 text-grey-100 shadow-sm hover:bg-secondary-600 h-9 px-4 py-2 w-full',
        className,
      )}
      {...props}
    />
  );
}

export { Button };
