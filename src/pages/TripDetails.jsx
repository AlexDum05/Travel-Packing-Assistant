import { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TripContext } from '../context/TripContext';
import { v4 as uuidv4 } from 'uuid';
import {
  Typography, Box, TextField, Button, List, ListItem, ListItemText, 
  Checkbox, LinearProgress, Paper, CircularProgress, Alert, Divider 
} from '@mui/material';

export default function TripDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { trips, dispatch } = useContext(TripContext);
  
  const trip = trips.find(t => t.id === id);
  const [newItemName, setNewItemName] = useState('');

  const [geoData, setGeoData] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!trip) return;

    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      try {
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${trip.destination}&count=1`);
        const geoJson = await geoRes.json();
        
        if (!geoJson.results || geoJson.results.length === 0) {
          throw new Error("Destinația nu a fost găsită.");
        }
        
        const location = geoJson.results[0];
        setGeoData(location);

        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true`);
        const weatherJson = await weatherRes.json();
        
        setWeatherData(weatherJson.current_weather);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [trip]);

  if (!trip) {
    return (
      <Box sx={{ textAlign: 'center', mt: 5 }}>
        <Typography variant="h5">Excursia nu a fost găsită.</Typography>
        <Button variant="outlined" onClick={() => navigate('/')} sx={{ mt: 2 }}>Înapoi acasă</Button>
      </Box>
    );
  }

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    
    const newItem = { id: uuidv4(), name: newItemName, packed: false };
    dispatch({ type: 'ADD_ITEM', payload: { tripId: trip.id, item: newItem } });
    setNewItemName('');
  };

  const handleToggle = (itemId) => {
    dispatch({ type: 'TOGGLE_ITEM', payload: { tripId: trip.id, itemId } });
  };

  const handleDelete = (itemId) => {
    dispatch({ type: 'DELETE_ITEM', payload: { tripId: trip.id, itemId } });
  };

  const totalItems = trip.items.length;
  const packedItems = trip.items.filter(i => i.packed).length;
  const progress = totalItems === 0 ? 0 : (packedItems / totalItems) * 100;

  return (
    <Box sx={{ maxWidth: 'md', mx: 'auto' }}>
      <Button onClick={() => navigate('/')} sx={{ mb: 2 }}>← Înapoi la Excursii</Button>
      
      <Typography variant="h4" gutterBottom>{trip.destination}</Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>{trip.startDate} • {trip.type}</Typography>

      <Paper sx={{ p: 2, mb: 4, bgcolor: '#e3f2fd' }}>
        <Typography variant="h6" gutterBottom>Vremea Actuală (Open-Meteo API)</Typography>
        {loading && <CircularProgress size={24} />}
        {error && <Alert severity="error">{error}</Alert>}
        
        {!loading && !error && geoData && weatherData && (
          <Typography>
            În <strong>{geoData.country}</strong> sunt momentan <strong>{weatherData.temperature}°C</strong> 
            {' '}(Vânt: {weatherData.windspeed} km/h).
          </Typography>
        )}
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>Lista de Bagaje</Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Box sx={{ flexGrow: 1, mr: 2 }}>
            <LinearProgress variant="determinate" value={progress} />
          </Box>
          <Typography variant="body2" color="text.secondary">{Math.round(progress)}%</Typography>
        </Box>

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

        {/* Linia despărțitoare și butonul de salvare/închidere adăugate aici */}
        <Divider sx={{ my: 4 }} />
        
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button 
            variant="contained" 
            color="success" 
            size="large" 
            onClick={() => navigate('/')}
            sx={{ px: 4 }}
          >
            Salvează și Închide
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}