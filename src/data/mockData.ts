export const DEPARTMENTS = [
  { id: 'cardiology', name: 'Cardiology', icon: 'Heart', description: 'Heart health and cardiovascular care.' },
  { id: 'neurology', name: 'Neurology', icon: 'Brain', description: 'Brain and nervous system specialists.' },
  { id: 'pediatrics', name: 'Pediatrics', icon: 'Baby', description: 'Care for infants, children, and adolescents.' },
  { id: 'orthopedics', name: 'Orthopedics', icon: 'Bone', description: 'Bone, joint, and muscle care.' },
  { id: 'dermatology', name: 'Dermatology', icon: 'Sun', description: 'Skin, hair, and nail health.' },
  { id: 'oncology', name: 'Oncology', icon: 'Activity', description: 'Cancer diagnosis and treatment.' },
];

export const MOCK_DOCTORS = [
  {
    id: 'doc1',
    name: 'Dr. Sarah Green',
    specialty: 'Cardiologist',
    department: 'Cardiology',
    bio: 'Expert in non-invasive cardiology with 15 years of experience.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71f1536780?auto=format&fit=crop&q=80&w=400',
    availability: ['Monday', 'Wednesday', 'Friday']
  },
  {
    id: 'doc2',
    name: 'Dr. James Wilson',
    specialty: 'Neurologist',
    department: 'Neurology',
    bio: 'Specializes in neurodegenerative diseases and sleep disorders.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
    availability: ['Tuesday', 'Thursday']
  },
  {
    id: 'doc3',
    name: 'Dr. Emily Chen',
    specialty: 'Pediatrician',
    department: 'Pediatrics',
    bio: 'Dedicated to providing gentle and comprehensive care for children.',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400',
    availability: ['Monday', 'Tuesday', 'Friday']
  },
  {
    id: 'doc4',
    name: 'Dr. Michael Brown',
    specialty: 'Orthopedic Surgeon',
    department: 'Orthopedics',
    bio: 'Expert in sports medicine and joint replacement surgery.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    availability: ['Wednesday', 'Thursday']
  }
];
