import { createContext, useReducer, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const TripContext = createContext();

// Reducer-ul este o funcție pură care primește starea curentă și o acțiune, returnând noua stare (actualizări imutabile)
const tripReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TRIP':
      return [...state, action.payload];
    case 'DELETE_TRIP':
      return state.filter(trip => trip.id !== action.payload);
    default:
      return state;
  }
};

export const TripProvider = ({ children }) => {
  // 1. Preluăm excursiile salvate anterior folosind hook-ul nostru custom
  const [savedTrips, setSavedTrips] = useLocalStorage('trips', []);
  
  // 2. Inițializăm reducer-ul cu acele date
  const [trips, dispatch] = useReducer(tripReducer, savedTrips);

  // 3. Când reducer-ul modifică starea (trips), actualizăm și localStorage-ul
  useEffect(() => {
    setSavedTrips(trips);
  }, [trips, setSavedTrips]);

  return (
    <TripContext.Provider value={{ trips, dispatch }}>
      {children}
    </TripContext.Provider>
  );
};