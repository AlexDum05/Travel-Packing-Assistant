import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Typography, Box, TextField, Button, MenuItem, Paper } from '@mui/material';
import { v4 as uuidv4 } from 'uuid';
import { TripContext } from '../context/TripContext';
import starterItems from '../data/starterItems.json';

export default function CreateTrip() {
  const { dispatch } = useContext(TripContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    destination: '',
    startDate: '',
    type: 'Leisure',
    notes: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const initialList = [
      ...starterItems.General,
      ...(starterItems[formData.type] || [])
    ];

    const newTrip = {
      id: uuidv4(),
      ...formData,
      items: initialList
    };

    dispatch({ type: 'ADD_TRIP', payload: newTrip });
    navigate('/');
  };

  return (
    <Box sx={{ maxWidth: 'sm', mx: 'auto' }}>
      <Typography variant="h4" gutterBottom>Planifică o nouă excursie</Typography>
      <Paper sx={{ p: 3 }}>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            required
            label="Destinație"
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            margin="normal"
          />
          <TextField
            fullWidth
            required
            label="Data de început"
            name="startDate"
            type="date"
            slotProps={{ inputLabel: { shrink: true } }}
            value={formData.startDate}
            onChange={handleChange}
            margin="normal"
          />
          <TextField
            fullWidth
            select
            label="Tip Excursie"
            name="type"
            value={formData.type}
            onChange={handleChange}
            margin="normal"
          >
            <MenuItem value="Leisure">Leisure (Timp liber)</MenuItem>
            <MenuItem value="Business">Business (Afaceri)</MenuItem>
          </TextField>
          <TextField
            fullWidth
            label="Note adiționale (Opțional)"
            name="notes"
            multiline
            rows={3}
            value={formData.notes}
            onChange={handleChange}
            margin="normal"
          />
          <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
            Salvează Excursia
          </Button>
        </form>
      </Paper>
    </Box>
  );
}