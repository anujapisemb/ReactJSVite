export type ConsultationStatus = 'sending' | 'sent' | 'saved';

export interface Consultation {
  id: string;
  patientName: string;
  patientMrn: string;
  dateOfBirth: string;
  createdOn: string;
  status: ConsultationStatus;
}

export const consultationStatusLabels: Record<ConsultationStatus, string> = {
  sending: 'Sending to EHR',
  sent: 'Sent to EHR',
  saved: 'Saved in EHR',
};

// TODO: replace with data fetched from the consultations API
export const mockConsultations: Consultation[] = [
  {
    id: '1',
    patientName: 'Marvin McKinney',
    patientMrn: '0214354899',
    dateOfBirth: '15/03/1985',
    createdOn: '02 Aug 2025, 09:30 PM',
    status: 'sending',
  },
  {
    id: '2',
    patientName: 'Ronald Richards',
    patientMrn: '1214354899',
    dateOfBirth: '08/07/1992',
    createdOn: '01 Aug 2025, 09:30 PM',
    status: 'sent',
  },
  {
    id: '3',
    patientName: 'Floyd Miles',
    patientMrn: '2214354899',
    dateOfBirth: '31/12/2000',
    createdOn: '31 Jul 2025, 09:30 PM',
    status: 'sending',
  },
  {
    id: '4',
    patientName: 'Oliver Stone',
    patientMrn: '3214354899',
    dateOfBirth: '10/05/1978',
    createdOn: '30 Jul 2025, 09:30 PM',
    status: 'saved',
  },
  {
    id: '5',
    patientName: 'Jasmine Rivers',
    patientMrn: '4214354899',
    dateOfBirth: '01/01/1990',
    createdOn: '29 Jul 2025, 09:30 PM',
    status: 'sending',
  },
  {
    id: '6',
    patientName: 'Marvin McKinney',
    patientMrn: '0214354899',
    dateOfBirth: '15/03/1985',
    createdOn: '02 Aug 2025, 09:30 PM',
    status: 'sending',
  },
  {
    id: '7',
    patientName: 'Ronald Richards',
    patientMrn: '1214354899',
    dateOfBirth: '08/07/1992',
    createdOn: '01 Aug 2025, 09:30 PM',
    status: 'sent',
  },
  {
    id: '8',
    patientName: 'Floyd Miles',
    patientMrn: '2214354899',
    dateOfBirth: '31/12/2000',
    createdOn: '31 Jul 2025, 09:30 PM',
    status: 'sending',
  },
  {
    id: '9',
    patientName: 'Oliver Stone',
    patientMrn: '3214354899',
    dateOfBirth: '10/05/1978',
    createdOn: '30 Jul 2025, 09:30 PM',
    status: 'saved',
  },
  {
    id: '10',
    patientName: 'Jasmine Rivers',
    patientMrn: '4214354899',
    dateOfBirth: '01/01/1990',
    createdOn: '29 Jul 2025, 09:30 PM',
    status: 'sending',
  },
];
