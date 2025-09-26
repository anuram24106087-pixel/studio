export interface Bus {
  id: number;
  route: string;
  location: {
    lat: number;
    lng: number;
  };
  status: 'On Time' | 'Delayed' | 'Early';
}

export const initialBuses: Bus[] = [
  { id: 1, route: 'Route A', location: { lat: 20, lng: 30 }, status: 'On Time' },
  { id: 2, route: 'Route B', location: { lat: 40, lng: 60 }, status: 'Delayed' },
  { id: 3, route: 'Route C', location: { lat: 70, lng: 10 }, status: 'On Time' },
  { id: 4, route: 'Route D', location: { lat: 80, lng: 80 }, status: 'Early' },
  { id: 5, route: 'Route E', location: { lat: 50, lng: 50 }, status: 'On Time' },
];

let busesState: Bus[] = [...initialBuses.map(b => ({ ...b, location: { ...b.location } }))];

export function updateBusLocations(): Bus[] {
  busesState = busesState.map(bus => {
    const newLat = (bus.location.lat + Math.random() * 2 - 1 + 100) % 100;
    const newLng = (bus.location.lng + Math.random() * 2 - 1 + 100) % 100;
    
    // Randomly update status
    const randomStatus = Math.random();
    let newStatus: Bus['status'] = bus.status;
    if (randomStatus < 0.1) {
      newStatus = 'Delayed';
    } else if (randomStatus < 0.2) {
      newStatus = 'Early';
    } else {
      newStatus = 'On Time';
    }

    return {
      ...bus,
      location: { lat: newLat, lng: newLng },
      status: newStatus,
    };
  });
  return busesState;
}
