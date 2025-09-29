// src/types/modules.d.ts

declare module 'mfe1/mfeApp' {
    const MFE1App: React.ComponentType<{ onMessage: (msg: string) => void }>;
    export default MFE1App;
  }
  
  declare module 'mfe2/mfeApp' {
    const MFE2App: React.ComponentType<{ fromShell: string }>;
    export default MFE2App;
  }
  