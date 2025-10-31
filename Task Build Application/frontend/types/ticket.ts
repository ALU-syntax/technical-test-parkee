type TicketResponse = {
  id: number;
  platNomor: string;
  vehicleType: VehicleTypeResponse;
  checkIn: string | null;
  checkout: string | null;
  entryPhoto: string;
};


