'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Bus, Clock, MapPin } from 'lucide-react';
import { initialBuses, Bus as BusType, updateBusLocations } from '@/lib/bus-data';

export function BusMap() {
  const [buses, setBuses] = useState<BusType[]>(initialBuses);
  const [selectedBus, setSelectedBus] = useState<BusType | null>(buses[0] || null);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setBuses(updateBusLocations());
      setTime(new Date());
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, []);

  const handleBusSelect = (bus: BusType) => {
    setSelectedBus(bus);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Card className="w-full shadow-lg">
          <CardHeader>
            <CardTitle>Live Map</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative w-full h-[400px] md:h-[500px] bg-muted rounded-lg overflow-hidden border">
              <div className="absolute inset-0 bg-[url('https://www.openstreetmap.org/export/embed.html?bbox=-74.05,40.7,-73.95,40.75&layer=mapnik')] bg-cover bg-center opacity-20"></div>
               <div className="absolute inset-0">
                {buses.map((bus) => (
                  <div
                    key={bus.id}
                    className={`absolute transition-all duration-1000 ease-linear transform -translate-x-1/2 -translate-y-1/2 ${
                      selectedBus?.id === bus.id ? 'z-10' : ''
                    }`}
                    style={{ left: `${bus.location.lng}%`, top: `${bus.location.lat}%` }}
                    onClick={() => handleBusSelect(bus)}
                  >
                    <div className={`relative flex items-center justify-center`}>
                       <Bus className={`h-6 w-6 text-primary transition-transform duration-300 ${selectedBus?.id === bus.id ? 'scale-125' : 'scale-100'}`} />
                       {selectedBus?.id === bus.id && (
                         <div className="absolute -top-12 w-max px-2 py-1 text-xs text-white bg-primary rounded-md text-center">
                           <div>{bus.route}</div>
                           <div className='font-light'>{bus.locationName}</div>
                         </div>
                       )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <div>
        <Card className="w-full shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Active Buses
              <span className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {time.toLocaleTimeString()}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[450px] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Route</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {buses.map((bus) => (
                    <TableRow
                      key={bus.id}
                      onClick={() => handleBusSelect(bus)}
                      className={`cursor-pointer ${selectedBus?.id === bus.id ? 'bg-accent' : ''}`}
                    >
                      <TableCell className="font-medium">{bus.route}</TableCell>
                      <TableCell>{bus.locationName}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            bus.status === 'On Time'
                              ? 'default'
                              : bus.status === 'Delayed'
                              ? 'destructive'
                              : 'secondary'
                          }
                          className={`${
                            bus.status === 'On Time' ? 'bg-green-500 hover:bg-green-600'
                            : bus.status === 'Delayed' ? 'bg-red-500 hover:bg-red-600'
                            : 'bg-yellow-500 hover:bg-yellow-600'
                          } text-white`}
                        >
                          {bus.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
