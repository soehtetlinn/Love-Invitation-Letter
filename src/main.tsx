import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {GoodbyePage} from './GoodbyePage.tsx';

// The old app is no longer imported, so none of its content ships in the build.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GoodbyePage />
  </StrictMode>,
);
