import './globals.css';
import AppRouter from '@/routes/router';
import { BrowserRouter } from 'react-router';

function App() {
  return<BrowserRouter>
          <AppRouter />
        </BrowserRouter>;
}

export default App;
