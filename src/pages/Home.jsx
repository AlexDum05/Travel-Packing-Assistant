import { useContext } from 'react';
import { Typography, Box, Button, Card, CardContent, CardActions, Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { TripContext } from '../context/TripContext';

export default function Home() {
  const { trips, dispatch } = useContext(TripContext);
  const navigate = useNavigate();

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4">Excursiile Tale</Typography>
        <Button variant="contained" color="primary" onClick={() => navigate('/create')}>
          + Adaugă Excursie
        </Button>
      </Box>

      {/* Cerința: State-uri specifice (Empty state) */}
      {trips.length === 0 ? (
        <Box textAlign="center" mt={10}>
          <Typography variant="body1" color="text.secondary" paragraph>
            Momentan nu ai nicio excursie planificată.
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {trips.map((trip) => (
            <Grid item xs={12} sm={6} md={4} key={trip.id}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{trip.destination}</Typography>
                  <Typography color="text.secondary" gutterBottom>
                    {trip.startDate} • {trip.type}
                  </Typography>
                  {trip.notes && (
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      {trip.notes}
                    </Typography>
                  )}
                </CardContent>
                <CardActions>
                  <Button size="small" onClick={() => navigate(`/trip/${trip.id}`)}>
                    Vezi Bagaj
                  </Button>
                  <Button 
                    size="small" 
                    color="error" 
                    onClick={() => dispatch({ type: 'DELETE_TRIP', payload: trip.id })}
                  >
                    Șterge
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}