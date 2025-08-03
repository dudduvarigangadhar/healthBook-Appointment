// In-memory data store. Replace with a real DB in production.
const doctors = [
  {
    id: "1",
    name: "Dr. Aisha Kapoor",
    specialization: "Cardiologist",
    profileImage: "https://res.cloudinary.com/diqwk5cdp/image/upload/v1754136629/doc5_gc6lkv.png",
    availability: [
      "2025-08-05T10:00",
      "2025-08-05T11:00",
      "2025-08-06T14:00"
    ],
    bio: "10 years experience in cardiology. Focus on preventive care."
  },
  {
    id: "2",
    name: "Dr. Rahul Sharma",
    specialization: "Dermatologist",
    profileImage: "https://res.cloudinary.com/diqwk5cdp/image/upload/v1754136644/doc4_ngyliw.png",
    availability: [
      "2025-08-04T09:00",
      "2025-08-04T10:30",
      "2025-08-07T16:00"
    ],
    bio: "Skin specialist with emphasis on acne and aging."
  },
  {
    id: "3",
    name: "Dr. Meera Iyer",
    specialization: "Pediatrician",
    profileImage: "https://res.cloudinary.com/diqwk5cdp/image/upload/v1754136614/doc13_optjrx.png",
    availability: [
      "2025-08-06T09:00",
      "2025-08-06T11:00",
      "2025-08-08T13:00"
    ],
    bio: "Child health expert, gentle approach with kids."
  },
  {
    id: "4",
    name: "Dr. Vikram Singh",
    specialization: "Orthopedic Surgeon",
    profileImage: "https://res.cloudinary.com/diqwk5cdp/image/upload/v1754136640/doc14_onnwlx.png",
    availability: [
      "2025-08-09T09:00",
      "2025-08-09T11:00",
      "2025-08-10T15:00"
    ],
    bio: "Specializes in joint replacements and sports injuries."
  },
  {
    id: "5",
    name: "Dr. Neha Patel",
    specialization: "Neurologist",
    profileImage: "https://res.cloudinary.com/diqwk5cdp/image/upload/v1754136615/doc15_q1nvgl.png",
    availability: [
      "2025-08-07T10:00",
      "2025-08-07T14:00",
      "2025-08-09T09:30"
    ],
    bio: "Expert in brain and nervous system disorders."
  },
  {
    id: "6",
    name: "Dr. Arjun Verma",
    specialization: "Ophthalmologist",
    profileImage: "https://res.cloudinary.com/diqwk5cdp/image/upload/v1754136626/doc1_evpdkb.png",
    availability: [
      "2025-08-06T10:30",
      "2025-08-08T13:00",
      "2025-08-10T09:00"
    ],
    bio: "Specialist in cataract surgery and vision correction."
  },
  {
    id: "7",
    name: "Dr. Kavita Reddy",
    specialization: "Psychiatrist",
    profileImage: "https://res.cloudinary.com/diqwk5cdp/image/upload/v1754136625/doc2_mog3qd.png",
    availability: [
      "2025-08-05T16:00",
      "2025-08-07T10:00",
      "2025-08-09T11:00"
    ],
    bio: "Experienced in treating anxiety, depression, and PTSD."
  },
  {
    id: "8",
    name: "Dr. Sameer Khan",
    specialization: "Endocrinologist",
    profileImage: "https://res.cloudinary.com/diqwk5cdp/image/upload/v1754136626/doc3_maigzt.png",
    availability: [
      "2025-08-06T09:00",
      "2025-08-08T09:30",
      "2025-08-10T10:00"
    ],
    bio: "Focus on diabetes management and hormone disorders."
  },
  {
    id: "9",
    name: "Dr. Priya Deshmukh",
    specialization: "Gynecologist",
    profileImage: "https://res.cloudinary.com/diqwk5cdp/image/upload/v1754136612/doc9_kdlhu4.png",
    availability: [
      "2025-08-05T12:00",
      "2025-08-06T14:00",
      "2025-08-08T16:00"
    ],
    bio: "Specializes in women's reproductive health and pregnancy care."
  },
  {
    id: "10",
    name: "Dr. Rohan Malhotra",
    specialization: "General Physician",
    profileImage: "https://res.cloudinary.com/diqwk5cdp/image/upload/v1754136621/doc8_ameojh.png",
    availability: [
      "2025-08-04T09:00",
      "2025-08-05T10:30",
      "2025-08-07T15:00"
    ],
    bio: "Primary care doctor for general health concerns."
  }
];

const appointments = []; // { id, doctorId, patientName, email, datetime, createdAt }

module.exports = { doctors, appointments };
