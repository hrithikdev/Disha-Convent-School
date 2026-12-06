export const school = {
  name: 'Disha Convent School',
  city: 'Varanasi, Uttar Pradesh',
  established: 2013,
  board: 'CBSE',
  phones: ['+91 9919896755', '+91 9919888806'],
  email: 'admindcs@dishaconventschool.com',
  schoolCodes: ['09670911007', '09670111604'],
}

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/academics', label: 'Academics' },
  { href: '/facilities', label: 'Facilities' },
  { href: '/faculty', label: 'Faculty' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/messages', label: 'Messages' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/rules', label: 'Rules' },
  { href: '/contact', label: 'Contact' },
]

export const campuses = [
  {
    name: 'Mahmoorganj Branch',
    address: 'Near Padmini Hotel, Govind Nagar, Mahmoorganj, Varanasi, Uttar Pradesh 221010',
    classes: 'Pre-primary to Class VIII',
    description:
      'Focused on strong foundational learning, fostering curiosity, creativity and skill development in a student-friendly atmosphere.',
    mapQuery: 'Disha Convent School, Opposite Grand Palace, Near Padmini Hotel, Govind Nagar, Mahmoorganj, Varanasi, Uttar Pradesh 221010',
  },
  {
    name: 'Marhauli Branch',
    address: 'Lane No. 1, Varanasi Enclave, Marauli Road, Varanasi, Uttar Pradesh 221108',
    classes: 'Up to Class XII',
    description:
      'Set in the serene surroundings of Varanasi Enclave, offering advanced academic training and comprehensive college preparation.',
    //mapQuery: 'Varanasi Enclave, Marauli Road, Varanasi',
    mapQuery: 'Disha Convent School, Varanasi Enclave Colony, Marauli Road, Manduadih, Varanasi, UP 221108',
  },
]

export type Leader = {
  slug: string
  name: string
  role: string
  initials: string
  excerpt: string
  message: string[]
}

export const leaders: Leader[] = [
  {
    slug: 'chairman',
    name: 'Amarnath Pandey',
    role: 'Chairman',
    initials: 'AP',
    excerpt:
      'Education is the cornerstone of progress, and at Disha, we are deeply committed to shaping the future by providing quality education rooted in values, innovation, and excellence.',
    message: [
      'It is with great pride and gratitude that I address you as the Chairman of Disha Convent School. Education is the cornerstone of progress, and at Disha, we are deeply committed to shaping the future by providing quality education rooted in values, innovation, and excellence.',
      'Our vision is to create a learning ecosystem that not only prepares students for academic success but also equips them with the character and resilience needed to excel in life. We believe that education is a collaborative effort, and our school thrives on the shared commitment of students, parents, teachers, and the management.',
      'As the Chairman, I have always emphasized the importance of instilling a sense of responsibility and curiosity in our students. By fostering an environment of inquiry and creativity, we aim to help them develop critical thinking and leadership skills that will serve them in every aspect of life.',
      'Disha Convent School’s journey is one of dedication, growth, and achievements. Our school stands tall today because of the collective efforts of our outstanding faculty, dynamic leadership, and enthusiastic students. I am confident that with the continued support of our community, we will set new benchmarks of excellence in education.',
      'I invite you to explore our website and learn more about our programs, initiatives, and values. Let us work together to build a brighter, stronger, and more inclusive future for our children. Thank you for your trust and partnership.',
    ],
  },
  {
    slug: 'director',
    name: 'Pooja Pandey',
    role: 'Director',
    initials: 'PP',
    excerpt:
      'At Disha, our mission is to empower young minds with a world-class education that blends academic excellence with character development.',
    message: [
      'It gives me immense pleasure to welcome you to the Disha Convent School website. At Disha, our mission is to empower young minds with a world-class education that blends academic excellence with character development. We believe in fostering a community where students are nurtured to become critical thinkers, compassionate leaders, and responsible global citizens.',
      'Education today is far more than acquiring knowledge; it is about developing the ability to adapt to an ever-changing world. At Disha Convent School, we are committed to creating an environment where students thrive academically, morally, and socially. Our modern infrastructure, dedicated educators, and innovative teaching methodologies ensure that every child receives the best tools to unlock their full potential.',
      'As the Director, my vision is to see our students excel not only in academics but also in life. We aim to nurture individuals who are confident, resilient, and prepared to make meaningful contributions to society. Together with our faculty and staff, we strive to build a strong foundation for each student, one rooted in values, curiosity, and a passion for lifelong learning.',
      'I invite parents and guardians to be active partners in this journey. Your support is invaluable in shaping the future of our children, and together, we can inspire them to reach new heights. Thank you for entrusting Disha Convent School with your child’s education. Let us continue to dream, learn, and grow together.',
    ],
  },
  {
    slug: 'principal',
    name: 'Sandeep Mishra',
    role: 'Principal',
    initials: 'SM',
    excerpt:
      'A warm welcome to Disha Convent School! As the Principal of this esteemed institution, it is both an honour and a privilege to lead a community of curious learners.',
    message: [
      'A warm welcome to Disha Convent School! As the Principal of this esteemed institution, it is both an honour and a privilege to lead a community of curious learners, committed teachers and supportive parents.',
      'Our classrooms are places where questions are encouraged and every child is known by name. Following the CBSE curriculum, we pair rigorous academics with modern teaching methods, smart classrooms and hands-on laboratory work so that learning is both deep and joyful.',
      'Beyond academics, we place equal emphasis on discipline, values and life skills. Through sports, cultural programmes and community initiatives, our students learn teamwork, leadership, time management and problem-solving, the qualities that prepare them for real-world challenges.',
      'I look forward to working hand in hand with every family to help our students grow into confident, responsible and future-ready individuals.',
    ],
  },
]

export type Facility = {
  title: string
  description: string
  image: string
  points: string[]
}

export const facilities: Facility[] = [
  {
    title: 'Smart Classrooms',
    description:
      'Classrooms equipped with digital boards and interactive learning tools for an enhanced education experience.',
    image: '/images/smart-class.png',
    points: ['Interactive digital boards', 'Spacious, well-ventilated rooms', 'Audio-visual lessons'],
  },
  {
    title: 'Science Laboratories',
    description:
      'Modern physics, chemistry and biology labs where students learn through hands-on experiments.',
    image: '/images/school/science-exhibition.webp',
    points: ['Practical-based learning', 'Supervised experiments', 'CBSE practical curriculum'],
  },
  {
    title: 'Computer Lab',
    description:
      'A technology-rich lab that builds digital literacy, coding skills and confidence with modern tools.',
    image: '/images/computer-lab.png',
    points: ['Individual systems', 'Coding & computer science', 'Internet-enabled learning'],
  },
  {
    title: 'Library',
    description:
      'A calm reading space with reference books, periodicals and fiction to nurture a lifelong reading habit.',
    image: '/images/library.png',
    points: ['Reference & fiction', 'Reading periods', 'Quiet study area'],
  },
  {
    title: 'Music & Arts',
    description:
      'Dedicated music and arts rooms for students to explore their creativity and artistic talents.',
    image: '/images/school/cultural-programme.webp',
    points: ['Indian & western music', 'Art & craft', 'Dance & cultural events'],
  },
  {
    title: 'Sports & Playground',
    description:
      'Open grounds and organised sports that build fitness, teamwork and sportsmanship.',
    image: '/images/school/karate-sparring.webp',
    points: ['Annual sports day', 'Indoor & outdoor games', 'Physical education'],
  },
  {
    title: 'Safe & Secure Campus',
    description:
      '24/7 security, CCTV surveillance and strict safety protocols ensure a secure environment for students.',
    image: '/images/school/assembly-ground.webp',
    points: ['CCTV surveillance', 'Controlled entry', 'Trained staff'],
  },
  {
    title: 'Transport',
    description:
      'School buses with attendants connect families across Varanasi to both campuses.',
    image: '/images/transport.png',
    points: ['Attendant on every route', 'Fixed pick-up points', 'Safe boarding'],
  },
]

export const rules = [
  'All students should come in a neat and clean uniform with their identity cards.',
  'Students must reach the school at least ten minutes before the morning assembly.',
  'In case of absence, applications for leave should be submitted. Only those applications that are duly signed by a parent or guardian will be considered genuine.',
  'Students must speak in English on the school campus.',
  'Parents/guardians are not allowed to see or meet their wards or teachers during study hours without the principal’s permission each time.',
  'Students must take part in all extracurricular activities assigned to them by the school. Parents’ cooperation is required in this regard.',
  'No student is allowed to leave the school premises during school hours without proper permission from the principal. They are forbidden from purchasing anything from outside.',
  'Parents are requested to cooperate in academic matters by ensuring regularity, discipline, and taking a general interest in their ward’s progress.',
  'If a child misbehaves with any member of the school, the school has every right to take action against him/her.',
  'Discipline and decent behaviour are given the highest importance. Every student is expected to obey the teachers and follow the rules and regulations.',
  'The school diary must be brought to school every class day.',
  'Children are not allowed to keep money with them. No pupil is allowed to wear costly jewellery, carry electronic gadgets, or bring any expensive articles to school.',
  'Students should be regular in attendance.',
  'The use of profane or insulting language and immoral behaviour will be considered a serious offence.',
  'In case of a long leave due to medical reasons, a medical certificate must be attached to the application.',
  'Parents are usually allowed to meet teachers only on PTM days. They may meet the principal from 9:00 AM to 10:00 AM with a prior appointment.',
  'The school does not hold any responsibility, legal or otherwise, for unforeseen accidents in the school or while travelling on buses and tours. However, the school will take all necessary steps to prevent such incidents.',
]

export type GalleryItem = {
  src: string
  alt: string
  category: 'Campus' | 'Academics' | 'Events' | 'Sports'
}

export const galleryItems: GalleryItem[] = [
  { src: '/images/school/cultural-programme.webp', alt: 'Students in traditional costumes at a cultural programme', category: 'Events' },
  { src: '/images/school/assembly-ground.webp', alt: 'Students gathered on the school ground for an assembly', category: 'Campus' },
  { src: '/images/school/science-exhibition.webp', alt: 'Students presenting a human heart model at the science exhibition', category: 'Academics' },
  { src: '/images/school/karate-medalists.webp', alt: 'Karate medal winners with their coach', category: 'Sports' },
  { src: '/images/school/independence-day.webp', alt: 'Students waving the tricolour on Independence Day', category: 'Events' },
  { src: '/images/school/smart-city-model.webp', alt: 'A student with her smart city model', category: 'Academics' },
  { src: '/images/school/playground-games.webp', alt: 'Students playing games on the school ground', category: 'Sports' },
  { src: '/images/school/diwali.webp', alt: 'Young students celebrating Diwali with diyas', category: 'Events' },
  { src: '/images/school/karate-sparring.webp', alt: 'Students sparring at a karate tournament', category: 'Sports' },
  { src: '/images/school/craft-activity.webp', alt: 'A student showing a handmade craft project', category: 'Academics' },
  { src: '/images/school/janmashtami.webp', alt: 'Little ones dressed as Krishna and Radha for Janmashtami', category: 'Events' },
  { src: '/images/school/race-start.webp', alt: 'Students at the start line of a race', category: 'Sports' },
  { src: '/images/school/classroom-celebration.webp', alt: 'Primary students with balloons in a decorated classroom', category: 'Campus' },
  { src: '/images/school/karate-championship.webp', alt: 'Students with trophies at the district karate championship', category: 'Sports' },
  { src: '/images/school/rangoli.webp', alt: 'Teachers and students making a rangoli', category: 'Events' },
  { src: '/images/school/diya-decoration.webp', alt: 'A student holding a decorated diya plate', category: 'Academics' },
  { src: '/images/school/childrens-day.webp', alt: "Students celebrating Children's Day", category: 'Events' },
  { src: '/images/school/primary-celebration.webp', alt: 'Primary students and teachers at a class celebration', category: 'Campus' },
  { src: '/images/school/felicitation.webp', alt: 'School leadership being felicitated at an event', category: 'Events' },
  { src: '/images/school/championship-award.webp', alt: 'Guests presenting an award at the karate championship', category: 'Sports' },
]
