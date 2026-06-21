export const CAMPUS_REGION = {
  latitude:  -6.88648,
  longitude:  39.15625,
  latitudeDelta: 0.002,
  longitudeDelta: 0.002,
};

export const CAMPUS_BUILDINGS = [
  {
    id: 1,
    name: "Main Library",
    description: "Campus Library",
    latitude: -6.88610,
    longitude: 39.15610,
  },

  {
    id: 2,
    name: "Administration Block",
    description: "Admin Offices",
    latitude: -6.886451117760613,  
    longitude: 39.15495562851689 ,
  },

  {
    id: 3,
    name: "Lecture Hall",
    description: "Main Lecture Rooms",
    latitude: -6.88690,
    longitude: 39.15600,
  },

  {
    id: 4,
    name: "Student Cafeteria",
    description: "Food Court",
    latitude: -6.88630,
    longitude: 39.15570,
  },
];

export const CAMPUS_BOUNDARY = [
  {
    latitude: -6.88474310,
    longitude: 39.1558910,
  },

  {
    latitude: -6.8841370,
    longitude: 39.1574983,
  },

  {
    latitude: -6.886625, 
    longitude:39.158524,
  },

  {
    latitude: -6.888585, 
    longitude: 39.160568,
  },

  {
    latitude: -6.889703,
    longitude: 39.160434


  },

  {
    latitude: -6.891482, 
    longitude: 39.159565

  },

  {
    latitude: -6.891604,
    longitude: 39.159007
  },

  {
    latitude: -6.889709, 
    longitude: 39.155458
  },

  {
    latitude: -6.887518, 
    longitude: 39.153656
  },

  {
    latitude: -6.886588, 
    longitude: 39.154771
  },

  {
     latitude: -6.886071,
    longitude: 39.154989,
  },
];

// Pedestrian paths connecting buildings
export const PEDESTRIAN_PATHS: { [key: string]: Array<{ latitude: number; longitude: number }> } = {
  "1-2": [ // Main Library to Administration Block
    { latitude: -6.88610, longitude: 39.15610 },
    { latitude: -6.88625, longitude: 39.15590 },
    { latitude: -6.88640, longitude: 39.15560 },
    { latitude: -6.886451117760613, longitude: 39.15495562851689 },
  ],
  "1-3": [ // Main Library to Lecture Hall
    { latitude: -6.88610, longitude: 39.15610 },
    { latitude: -6.88640, longitude: 39.15605 },
    { latitude: -6.88690, longitude: 39.15600 },
  ],
  "1-4": [ // Main Library to Student Cafeteria
    { latitude: -6.88610, longitude: 39.15610 },
    { latitude: -6.88620, longitude: 39.15590 },
    { latitude: -6.88630, longitude: 39.15570 },
  ],
  "2-3": [ // Administration Block to Lecture Hall
    { latitude: -6.886451117760613, longitude: 39.15495562851689 },
    { latitude: -6.88670, longitude: 39.15550 },
    { latitude: -6.88690, longitude: 39.15600 },
  ],
  "2-4": [ // Administration Block to Student Cafeteria
    { latitude: -6.886451117760613, longitude: 39.15495562851689 },
    { latitude: -6.88630, longitude: 39.15530 },
    { latitude: -6.88630, longitude: 39.15570 },
  ],
  "3-4": [ // Lecture Hall to Student Cafeteria
    { latitude: -6.88690, longitude: 39.15600 },
    { latitude: -6.88660, longitude: 39.15585 },
    { latitude: -6.88630, longitude: 39.15570 },
  ],
};