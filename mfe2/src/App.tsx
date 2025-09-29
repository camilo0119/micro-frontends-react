import './App.css'

export default function MFE2App({ fromShell }: { fromShell: string }) {
  return (
    <div style={{ border: '1px solid green', padding: 10 }}>
      <h2>Micro-Frontend 2</h2>
      <p>Mensaje recibido: <strong>{fromShell}</strong></p>
    </div>
  );
}

