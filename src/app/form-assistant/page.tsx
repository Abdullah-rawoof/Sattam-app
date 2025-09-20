import { Header } from '@/components/layout/header';
import { FormAssistantClient } from './form-assistant-client';

export default function FormAssistantPage() {
  return (
    <>
      <Header title="Form Filling Assistant" />
      <main className="p-4 md:p-8">
        <FormAssistantClient />
      </main>
    </>
  );
}
