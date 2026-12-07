import { Routes, Route } from 'react-router-dom';
import { TripProvider } from './context/TripContext'; // Importăm provider-ul
import Layout from './components/Layout';
import Home from './pages/Home';
import CreateTrip from './pages/CreateTrip';
import TripDetails from './pages/TripDetails';
import NotFound from './pages/NotFound';

function App() {
  return (
    <TripProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="create" element={<CreateTrip />} />
          <Route path="trip/:id" element={<TripDetails />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </TripProvider>
  );
}

export default App;