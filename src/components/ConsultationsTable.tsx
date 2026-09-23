import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import PatientAvatar from '@/components/PatientAvatar';
import StatusBadge from '@/components/StatusBadge';
import { mockConsultations, type Consultation } from '@/data/consultations';
import { useTabs } from '@/context/TabsContext';

interface ConsultationsTableProps {
  consultations?: Consultation[];
}

function ConsultationsTable({
  consultations = mockConsultations,
}: ConsultationsTableProps) {
  const { openTab } = useTabs();

  const handleRowClick = (consultation: Consultation) => {
    openTab(`consultation/${consultation.id}`, consultation.patientName);
  };

  return (
    <div className="overflow-hidden rounded-lg border border-grey-200 bg-white">
      <Table>
        <TableHeader className="bg-grey-200 ">
          <TableRow className="border-grey-200 hover:bg-transparent">
            <TableHead>Patient Name</TableHead>
            <TableHead>Patient MRN</TableHead>
            <TableHead>Date of Birth</TableHead>
            <TableHead>Created On</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {consultations.map((consultation) => (
            <TableRow
              key={consultation.id}
              onClick={() => handleRowClick(consultation)}
              className="cursor-pointer border-grey-200"
            >
              <TableCell>
                <div className="flex items-center gap-3">
                  <PatientAvatar name={consultation.patientName} />
                  <span className="font-medium text-grey-800">
                    {consultation.patientName}
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-grey-600">
                {consultation.patientMrn}
              </TableCell>
              <TableCell className="text-grey-600">
                {consultation.dateOfBirth}
              </TableCell>
              <TableCell className="text-grey-600">
                {consultation.createdOn}
              </TableCell>
              <TableCell>
                <StatusBadge status={consultation.status} />
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    title="Add comment"
                    onClick={(event) => event.stopPropagation()}
                    className="flex size-8 items-center justify-center rounded-md border border-primary-200 text-primary-500 transition-colors hover:bg-primary-100"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      className="size-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    title="Delete"
                    onClick={(event) => event.stopPropagation()}
                    className="flex size-8 items-center justify-center rounded-md border border-primary-200 text-primary-500 transition-colors hover:bg-primary-100"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      className="size-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9.5 4h5a1 1 0 011 1v2h-7V5a1 1 0 011-1z"
                      />
                    </svg>
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default ConsultationsTable;
