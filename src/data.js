export const client = { fullName:'Mohammed Alaoui', email:'mohammed.alaoui@email.com', phone:'+212 6 12 34 56 78', accessCode:'482917', totalRentals:7 };

export const activeRental = { vehicleName:'Mercedes-Benz S 580', vehicleImage:'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80', startDate:'2026-11-15', returnDate:'2026-11-25', dailyRate:2800, currency:'MAD', status:'active', plate:'12345-A-1', color:'Obsidian Black', transmission:'Automatic', fuel:'Petrol', seats:5, year:2024 };

export const vehicles = [
  { id:'v001', brand:'Mercedes-Benz', model:'S 580',         year:2024, dailyRate:2800, transmission:'Automatic', fuel:'Petrol',  seats:5, color:'Obsidian Black',   status:'rented',    image:'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80', desc:'The pinnacle of automotive luxury — effortless power with unmatched refinement.', engine:'4.0L V8 Biturbo', power:'500 hp' },
  { id:'v002', brand:'BMW',           model:'7 Series 760i', year:2024, dailyRate:2500, transmission:'Automatic', fuel:'Petrol',  seats:5, color:'Alpine White',     status:'available', image:'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80', desc:'Commanding presence, executive comfort and driver-focused dynamics.',                engine:'4.4L V8',         power:'544 hp' },
  { id:'v003', brand:'Porsche',       model:'Cayenne Turbo', year:2023, dailyRate:3200, transmission:'Automatic', fuel:'Petrol',  seats:5, color:'Carmine Red',      status:'available', image:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80', desc:'The sports car of SUVs — pure Porsche performance in a luxurious package.',           engine:'4.0L V8 TT',      power:'550 hp' },
  { id:'v004', brand:'Range Rover',   model:'Autobiography', year:2024, dailyRate:3500, transmission:'Automatic', fuel:'Hybrid', seats:5, color:'Santorini Black',  status:'available', image:'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80', desc:'Effortless luxury meets exceptional all-terrain capability.',                        engine:'3.0L P510e PHEV', power:'510 hp' },
  { id:'v005', brand:'Audi',          model:'A8 L 60 TFSI',  year:2023, dailyRate:2200, transmission:'Automatic', fuel:'Petrol',  seats:5, color:'Manhattan Grey',   status:'rented',    image:'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80', desc:'Understated elegance with cutting-edge technology and supreme comfort.',               engine:'4.0L V8 TFSI',    power:'460 hp' },
  { id:'v006', brand:'Bentley',       model:'Continental GT',year:2024, dailyRate:5500, transmission:'Automatic', fuel:'Petrol',  seats:4, color:'Midnight Emerald', status:'available', image:'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80', desc:'The grand tourer — handcrafted British luxury, effortless power.',                   engine:'6.0L W12 TT',     power:'650 hp' },
];

export const notifications = [
  { id:'n1', icon:'🕐', read:false, date:'2026-11-20', title:'Return Reminder',      message:'Your Mercedes-Benz S 580 rental ends in 5 days (25 Nov). Please plan accordingly.' },
  { id:'n2', icon:'📍', read:false, date:'2026-11-18', title:'Destination Approved', message:'The agency has approved your submitted destination request.' },
  { id:'n3', icon:'✅', read:true,  date:'2026-11-15', title:'Welcome to LuxRent',   message:'Your account is now active. Enjoy your luxury experience with us.' },
];

export const rentalHistory = [
  { id:'h1', vehicle:'Porsche Cayenne Turbo',     start:'2026-09-01', end:'2026-09-07', days:6, total:19200, currency:'MAD' },
  { id:'h2', vehicle:'Range Rover Autobiography', start:'2026-07-10', end:'2026-07-17', days:7, total:24500, currency:'MAD' },
  { id:'h3', vehicle:'BMW 7 Series 760i',         start:'2026-05-20', end:'2026-05-25', days:5, total:12500, currency:'MAD' },
];

export const contracts = [
  { id:'c1', vehicle:'Mercedes-Benz S 580',       date:'2026-11-15', status:'active'    },
  { id:'c2', vehicle:'Porsche Cayenne Turbo',      date:'2026-09-01', status:'completed' },
  { id:'c3', vehicle:'Range Rover Autobiography',  date:'2026-07-10', status:'completed' },
  { id:'c4', vehicle:'BMW 7 Series 760i',          date:'2026-05-20', status:'completed' },
];

export const emergencyContacts = [
  { id:'e1', label:'Police',              number:'19',                 color:'#3B82F6', icon:'🛡️' },
  { id:'e2', label:'Gendarmerie Royale',  number:'177',                color:'#6366F1', icon:'⚔️' },
  { id:'e3', label:'Ambulance / SAMU',    number:'15',                 color:'#EF4444', icon:'🚑' },
  { id:'e4', label:'Civil Protection',    number:'150',                color:'#F97316', icon:'🔥' },
  { id:'e5', label:'Roadside Assistance', number:'+212 5 22 00 00 00', color:'#EAB308', icon:'🔧' },
  { id:'e6', label:'Towing Service',      number:'+212 5 22 11 11 11', color:'#8B5CF6', icon:'🚗' },
  { id:'e7', label:'Agency Emergency',    number:'+212 6 00 11 22 33', color:'#C9A84C', icon:'📞' },
];

export const agencyPhone    = '+212 5 22 00 00 00';
export const agencyWhatsApp = '212600112233';
