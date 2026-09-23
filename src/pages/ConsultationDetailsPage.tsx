import { useParams } from 'react-router-dom';

import PatientAvatar from '@/components/PatientAvatar';
import { mockConsultations } from '@/data/consultations';

function ConsultationDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const consultation = mockConsultations.find((item) => item.id === id);

  if (!consultation) {
    return <p className="text-sm text-grey-600">Consultation not found.</p>;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4 rounded-lg bg-white p-6 shadow-sm">
        <PatientAvatar name={consultation.patientName} />

        <div className="flex flex-col gap-1">
          <h1 className="text-lg font-semibold text-grey-800">
            {consultation.patientName}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-sm text-grey-600">
            <span>Patient MRN : {consultation.patientMrn}</span>
            <span className="text-grey-300">|</span>
            <span>Date of Birth : {consultation.dateOfBirth}</span>
            <span className="text-grey-300">|</span>
            <span>
              Recording Started At :{' '}
              <span className="font-medium text-grey-800">
                {consultation.createdOn}
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConsultationDetailsPage;
