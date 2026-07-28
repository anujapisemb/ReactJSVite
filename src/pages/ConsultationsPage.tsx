import ConsultationsTable from '@/components/ConsultationsTable';

function ConsultationsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-grey-800">Consultations</h1>
      <ConsultationsTable />
    </div>
  );
}

export default ConsultationsPage;
