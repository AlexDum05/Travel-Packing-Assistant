import { createContext, useReducer, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const TripContext = createContext();

const tripReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TRIP':
      return [...state, action.payload];
    
    case 'DELETE_TRIP':
      return state.filter(trip => trip.id !== action.payload);
      
    case 'ADD_ITEM':
      return state.map(trip => 
        trip.id === action.payload.tripId 
          ? { ...trip, items: [...trip.items, action.payload.item] } 
          : trip
      );
      
    case 'TOGGLE_ITEM':
      return state.map(trip => 
        trip.id === action.payload.tripId 
          ? {
              ...trip,
              items: trip.items.map(item => 
                item.id === action.payload.itemId ? { ...item, packed: !item.packed } : item
              )
            }
          : trip
      );
      
    case 'DELETE_ITEM':
      return state.map(trip => 
        trip.id === action.payload.tripId 
          ? {
              ...trip,
              items: trip.items.filter(item => item.id !== action.payload.itemId)
            }
          : trip
      );
      
    default:
      return state;
  }
};

export const TripProvider = ({ children }) => {
  const [savedTrips, setSavedTrips] = useLocalStorage('trips', []);
  const [trips, dispatch] = useReducer(tripReducer, savedTrips);

  useEffect(() => {
    setSavedTrips(trips);
  }, [trips, setSavedTrips]);

  return (
    <TripContext.Provider value={{ trips, dispatch }}>
      {children}
    </TripContext.Provider>
  );
};