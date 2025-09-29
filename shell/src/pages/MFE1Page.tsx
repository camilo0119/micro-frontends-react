import React, { Suspense, useState } from 'react';
const MFE1App = React.lazy(() => import('mfe1/mfeApp'));

export default function MFE1Page() {
  const [message, setMessage] = useState('Mensaje desde el Shell');

  return (
    <div>
      <Suspense fallback={<div>Cargando MFE1...</div>}>
        <MFE1App onMessage={setMessage} />
      </Suspense>
      <p className="mt-4">Mensaje recibido: <strong>{message}</strong></p>
    </div>
  );
}
