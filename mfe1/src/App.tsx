
import './App.css'

export default function MFE1App({ onMessage }: { onMessage: (msg: string) => void }) {
  return (
    <div style={{ border: '1px solid blue', padding: 10 }}>
      <h2>Micro-Frontend 1</h2>
      <button className='button' onClick={() => onMessage('Hola desde MFE1')}>
        Enviar mensaje al Shell 
      </button>
    </div>
  );
}
