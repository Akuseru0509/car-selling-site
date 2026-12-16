export interface ModelDetails {
  startingPrice: number
  powertrain: string
  power: string
  acceleration: string
  transmission: string
  seats: number
  drivingRange: string
}

// Illustrative specifications and VND prices for fictional concept vehicles.
export const modelDetails: Record<string, ModelDetails> = {
  'aster-gt': {
    startingPrice: 2450000000,
    powertrain: 'Petrol',
    power: '340 hp',
    acceleration: '5.2 s',
    transmission: '8-speed automatic',
    seats: 4,
    drivingRange: '620 km',
  },
  'vela-gt': {
    startingPrice: 2750000000,
    powertrain: 'Electric',
    power: '400 hp',
    acceleration: '4.8 s',
    transmission: 'Single-speed',
    seats: 4,
    drivingRange: '510 km',
  },
  'solace-gt': {
    startingPrice: 3150000000,
    powertrain: 'Petrol',
    power: '380 hp',
    acceleration: '5.0 s',
    transmission: '8-speed automatic',
    seats: 4,
    drivingRange: '650 km',
  },
  ridge: {
    startingPrice: 1650000000,
    powertrain: 'Hybrid',
    power: '240 hp',
    acceleration: '7.6 s',
    transmission: '6-speed automatic',
    seats: 5,
    drivingRange: '780 km',
  },
  atlas: {
    startingPrice: 2150000000,
    powertrain: 'Petrol',
    power: '310 hp',
    acceleration: '7.1 s',
    transmission: '8-speed automatic',
    seats: 7,
    drivingRange: '640 km',
  },
  summit: {
    startingPrice: 2350000000,
    powertrain: 'Electric',
    power: '350 hp',
    acceleration: '6.2 s',
    transmission: 'Single-speed',
    seats: 5,
    drivingRange: '480 km',
  },
  linea: {
    startingPrice: 1150000000,
    powertrain: 'Petrol',
    power: '190 hp',
    acceleration: '8.1 s',
    transmission: '7-speed automatic',
    seats: 5,
    drivingRange: '690 km',
  },
  aura: {
    startingPrice: 1550000000,
    powertrain: 'Electric',
    power: '280 hp',
    acceleration: '6.8 s',
    transmission: 'Single-speed',
    seats: 5,
    drivingRange: '530 km',
  },
  meridian: {
    startingPrice: 3350000000,
    powertrain: 'Hybrid',
    power: '360 hp',
    acceleration: '5.7 s',
    transmission: '8-speed automatic',
    seats: 5,
    drivingRange: '820 km',
  },
}

export function formatDemoPrice(price: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(price)
}
