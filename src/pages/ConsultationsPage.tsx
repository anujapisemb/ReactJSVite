import ConsultationsTable from '@/components/ConsultationsTable';
import { Button } from '@/components/ui/button';
import { useTabs } from '@/context/TabsContext';

function ConsultationsPage() {
  const { openTab } = useTabs();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-grey-800">Consultations</h1>

        <Button
          type="button"
          onClick={() => openTab('consultation/new', 'New Consultation')}
          className="w-auto bg-linear-to-r from-sky-400 to-emerald-400 hover:opacity-90"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="size-4 shrink-0"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4v16m8-8H4"
            />
          </svg>
          Add Consultation
        </Button>
      </div>

      <ConsultationsTable />
    </div>
  );
}

export default ConsultationsPage;
