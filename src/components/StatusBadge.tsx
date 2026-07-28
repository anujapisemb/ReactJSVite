import { cn } from '@/lib/utils';
import {
  consultationStatusLabels,
  type ConsultationStatus,
} from '@/data/consultations';

const statusStyles: Record<ConsultationStatus, string> = {
  sending: 'bg-orange-100 text-orange-700',
  sent: 'bg-green-100 text-green-700',
  saved: 'bg-primary-100 text-primary-700',
};

interface StatusBadgeProps {
  status: ConsultationStatus;
}

function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap',
        statusStyles[status],
      )}
    >
      {consultationStatusLabels[status]}
    </span>
  );
}

export default StatusBadge;
