import { useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TripContext } from '../context/TripContext';
import { useFetch } from '../hooks/useFetch';
import { v4 as uuidv4 } from 'uuid';
import {
  Typography, Box, TextField, Button, List, ListItem, ListItemText, 
  Checkbox, LinearProgress, Paper, CircularProgress, Alert 
} from '@mui/material';

export default function TripDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { trips, dispatch } = useContext(TripContext);
  
  // Găsim excursia curentă folosind ID-ul din URL
  const trip = trips.find(t => t.id === id);
  const [newItemName, setNewItemName] = useState('');

  // Apelăm API-ul Open-Meteo doar dacă avem o destinație
  const { data: apiData, loading, error } = useFetch(
    trip ? `https://geocoding-api.open-meteo.com/v1/search?name=${trip.destination}&count=1` : null
  );

  // Tratăm cazul în care cineva tastează un URL greșit sau șterge excursia
  if (!trip) {
    return (
      <Box sx={{ textAlign: 'center', mt: 5 }}>
        <Typography variant="h5">Excursia nu a fost găsită.</Typography>
        <Button variant="outlined" onClick={() => navigate('/')} sx={{ mt: 2 }}>Înapoi acasă</Button>
      </Box>
    );
  }

  // Funcții pentru manipularea bagajelor
  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    
    const newItem = { id: uuidv4(), name: newItemName, packed: false };
    dispatch({ type: 'ADD_ITEM', payload: { tripId: trip.id, item: newItem } });
    setNewItemName(''); // Resetăm input-ul
  };

  const handleToggle = (itemId) => {
    dispatch({ type: 'TOGGLE_ITEM', payload: { tripId: trip.id, itemId } });
  };

  const handleDelete = (itemId) => {
    dispatch({ type: 'DELETE_ITEM', payload: { tripId: trip.id, itemId } });
  };

  // State derivat: Calculăm dinamic progresul bagajelor
  const totalItems = trip.items.length;
  const packedItems = trip.items.filter(i => i.packed).length;
  const progress = totalItems === 0 ? 0 : (packedItems / totalItems) * 100;

  // Extragem rezultatul API-ului dacă există
  const locationInfo = apiData?.results?.[0];

  return (
    <Box sx={{ maxWidth: 'md', mx: 'auto' }}>
      <Button onClick={() => navigate('/')} sx={{ mb: 2 }}>← Înapoi la Excursii</Button>
      
      <Typography variant="h4" gutterBottom>{trip.destination}</Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>{trip.startDate} • {trip.type}</Typography>

      {/* Demonstrarea stărilor: Loading, Error, Success, Empty (cerință proiect) */}
      <Paper sx={{ p: 2, mb: 4, bgcolor: '#e3f2fd' }}>
        <Typography variant="h6" gutterBottom>Detalii Geografice (Open-Meteo API)</Typography>
        {loading && <CircularProgress size={24} />}
        {error && <Alert severity="error">{error}</Alert>}
        
        {!loading && !error && locationInfo && (
          <Typography>
            Destinația se află în <strong>{locationInfo.country}</strong>. 
            Fus orar: {locationInfo.timezone}. 
            Altitudine: {locationInfo.elevation}m.
          </Typography>
        )}
        {!loading && !error && !locationInfo && apiData && (
          <Typography>Nu am găsit date suplimentare pentru această destinație.</Typography>
        )}
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>Lista de Bagaje</Typography>
        
        {/* Bara de progres */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Box sx={{ flexGrow: 1, mr: 2 }}>
            <LinearProgress variant="determinate" value={progress} />
          </Box>
          <Typography variant="body2" color="text.secondary">{Math.round(progress)}%</Typography>
        </Box>

        {/* Lista de item-uri */}
        <List>
          {trip.items.length === 0 && (
            <Typography color="text.secondary" sx={{ py: 2 }}>Lista este goală. Adaugă ceva mai jos.</Typography>
          )}
          {trip.items.map(item => (
            <ListItem 
              key={item.id}
              secondaryAction={
                <Button color="error" size="small" onClick={() => handleDelete(item.id)}>Șterge</Button>
              }
              disablePadding
            >
              <Checkbox 
                checked={item.packed} 
                onChange={() => handleToggle(item.id)} 
              />
              <ListItemText 
                primary={item.name} 
                sx={{ 
                  textDecoration: item.packed ? 'line-through' : 'none', 
                  color: item.packed ? 'text.secondary' : 'text.primary' 
                }} 
              />
            </ListItem>
          ))}
        </List>

        {/* Formular controlat pentru adăugare de item-uri noi */}
        <form onSubmit={handleAddItem} style={{ display: 'flex', marginTop: '16px' }}>
          <TextField 
            size="small"
            fullWidth
            placeholder="Adaugă un obiect nou în bagaj..."
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
          />
          <Button type="submit" variant="contained" sx={{ ml: 2, textTransform: 'none' }}>Adaugă</Button>
        </form>
      </Paper>
    </Box>
  );
}