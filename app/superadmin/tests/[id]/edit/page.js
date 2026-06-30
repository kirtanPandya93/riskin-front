// app/superadmin/tests/[id]/edit/page.js
"use client";

import dynamic from 'next/dynamic';

// Import the create/edit component with no SSR to avoid hydration issues
const CreateTestPage = dynamic(
    () => import('@/components/custom/superAdmin/tests/TestCreateEditPage'),
    { ssr: false }
);

export default function EditTestPageWrapper() {
    return <CreateTestPage />;
}