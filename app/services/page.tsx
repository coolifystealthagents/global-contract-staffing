import ServiceOverview from './ServiceOverview';

export const metadata={title:'Services',description:"Contract staffing functions, with practical responsibilities and clear review points. Build a single role or connect adjacent functions around your team\u2019s systems, schedule, and priorities.",alternates:{canonical:'/services'}};

export default function ServicesPage() {
  return (
    <>

      <main data-typography-page="services">

        <ServiceOverview />
      </main>

    </>
  );
}
