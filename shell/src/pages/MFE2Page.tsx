import React, { Suspense } from 'react';
const MFE2App = React.lazy(() => import('mfe2/mfeApp'));

export default function MFE2Page() {
  const message = 'Hola desde el shell a MFE2';

  return (
    <Suspense fallback={<div>Cargando MFE2...</div>}>
      <MFE2App fromShell={message} />
    </Suspense>
  );
}
