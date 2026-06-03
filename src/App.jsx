import {
  Bird,
  BriefcaseBusiness,
  Clock,
  Home,
  Info,
  MapPin,
  PawPrint,
  Phone,
  Search,
  Ticket,
  X,
} from 'lucide-react';
import { useState } from 'react';

const birds = [
  {
    name: 'Eagle',
    detail: 'Can fly',
    image: '/pictures/bird1.jpg',
    habitat: 'Mountain cliffs',
    food: 'Fish and small animals',
    lifespan: '20 years',
    label: 'Popular',
  },
  {
    name: 'Parrot',
    detail: 'Can fly',
    image: '/pictures/bird2.jpg',
    habitat: 'Rainforests',
    food: 'Fruit, seeds, and nuts',
    lifespan: '40 years',
    label: 'Talkative',
  },
  {
    name: 'Owl',
    detail: 'Can fly',
    image: '/pictures/bird3.jpg',
    habitat: 'Woodlands',
    food: 'Small mammals',
    lifespan: '15 years',
    label: 'Night animal',
  },
  {
    name: 'Chicken',
    detail: 'Cannot fly',
    image: '/pictures/chicken.jpg',
    habitat: 'Farms',
    food: 'Grains and insects',
    lifespan: '8 years',
    label: 'Friendly',
  },
];

const mammals = [
  {
    name: 'Elephant',
    detail: 'Number of legs: 4',
    image: '/pictures/elephant.jpg',
    habitat: 'Savannas and forests',
    food: 'Grass, fruit, and bark',
    lifespan: '60 years',
    label: 'Gentle giant',
  },
  {
    name: 'Dolphin',
    detail: 'Number of legs: 0',
    image: '/pictures/dolphin.jpg',
    habitat: 'Oceans',
    food: 'Fish and squid',
    lifespan: '40 years',
    label: 'Smart swimmer',
  },
  {
    name: 'Kangourou',
    detail: 'Number of legs: 2',
    image: '/pictures/kangourou.jpg',
    habitat: 'Grasslands',
    food: 'Grass and leaves',
    lifespan: '12 years',
    label: 'Powerful jumper',
  },
  {
    name: 'Tiger',
    detail: 'Number of legs: 4',
    image: '/pictures/tiger.jpg',
    habitat: 'Forests and grasslands',
    food: 'Meat',
    lifespan: '20 years',
    label: 'Endangered',
  },
  {
    name: 'Lion',
    detail: 'Number of legs: 4',
    image: '/pictures/lion.jpg',
    habitat: 'Savannas',
    food: 'Meat',
    lifespan: '15 years',
    label: 'Pride leader',
  },
];

const employees = [
  {
    name: 'Ali',
    email: 'ali@gmail.com',
    phone: '123456',
    position: 'Keeper',
    department: 'Animal Care',
    shift: 'Morning',
    experience: '5 years',
    specialty: 'Big cats',
  },
  {
    name: 'Sara',
    email: 'sara@gmail.com',
    phone: '654321',
    position: 'Guide',
    department: 'Guest Services',
    shift: 'Afternoon',
    experience: '3 years',
    specialty: 'School tours',
  },
  {
    name: 'John',
    email: 'john@gmail.com',
    phone: '111222',
    position: 'Veterinarian',
    department: 'Medical Team',
    shift: 'Full day',
    experience: '8 years',
    specialty: 'Animal health',
  },
];

const visitTips = ['Arrive before noon for quieter paths', 'Bring water and comfortable shoes', 'Do not feed the animals'];

const zooRules = ['Stay on marked paths', 'Keep voices calm near animal areas', 'Throw trash in the correct bins'];

const facilities = ['Free parking', 'Zoo cafe', 'Gift shop', 'Restrooms'];

const ticketPrices = [
  { type: 'Children', price: '$5' },
  { type: 'Adults', price: '$10' },
  { type: 'Family Pass', price: '$25' },
];

const events = [
  { title: 'Feeding Show', time: '11:00 AM', detail: 'Watch keepers feed the elephants and explain their diet.' },
  { title: 'Kids Zoo Tour', time: '2:00 PM', detail: 'A short guided walk made for children and families.' },
  { title: 'Big Cat Talk', time: '4:00 PM', detail: 'Learn how lions and tigers behave in the wild.' },
];

const galleryImages = [
  { src: '/pictures/lion.jpg', alt: 'Lion resting' },
  { src: '/pictures/elephant.jpg', alt: 'Elephant walking' },
  { src: '/pictures/bird2.jpg', alt: 'Parrot' },
];

const animalSchedule = [
  { activity: 'Bird Feeding', time: '10:30 AM' },
  { activity: 'Mammal Care Talk', time: '1:30 PM' },
  { activity: 'Big Cat Talk', time: '4:00 PM' },
];

const faqs = [
  { question: 'Can I bring food?', answer: 'Yes, but food is allowed only in picnic areas.' },
  { question: 'Are pets allowed?', answer: 'Pets are not allowed for animal safety.' },
  { question: 'Can school groups visit?', answer: 'Yes, school groups can book a guided tour.' },
];

function NavButton({ icon: Icon, isActive, label, onClick }) {
  return (
    <button className={isActive ? 'navButton active' : 'navButton'} onClick={onClick} type="button">
      <Icon size={19} />
      <span>{label}</span>
    </button>
  );
}

function HomePage({ onNavigate }) {
  return (
    <main className="page homePage">
      <h1>Welcome to Happy Zoo</h1>

      <section className="homeLayout">
        <img src="/pictures/zoo.jpg" className="homeImage" alt="Happy Zoo entrance" />

        <div className="homeActions">
          <button type="button" onClick={() => onNavigate('animals')}>
            <PawPrint size={19} />
            <span>View Animals</span>
          </button>
          <button className="infoButton" type="button" onClick={() => alert('Name: ... ID: ...')}>
            <Info size={19} />
            <span>Display Your Name and ID</span>
          </button>
          <button type="button" onClick={() => onNavigate('employees')}>
            <BriefcaseBusiness size={19} />
            <span>View Employees</span>
          </button>
        </div>
      </section>

      <section className="infoGrid">
        <div className="infoPanel">
          <h2>About Happy Zoo</h2>
          <p>
            Happy Zoo is a friendly place for families to discover animals, learn simple facts, and enjoy a calm day
            outdoors.
          </p>
        </div>
        <div className="infoPanel">
          <h2>Opening Hours</h2>
          <p>Monday to Sunday: 9:00 AM - 6:00 PM</p>
        </div>
        <div className="infoPanel highlightPanel">
          <h2>Today&apos;s Highlight</h2>
          <p>Meet the lion and learn how animals live together in groups.</p>
        </div>
      </section>

      <section className="infoGrid">
        <div className="infoPanel">
          <h2>Why Visit Us?</h2>
          <p>Friendly staff, clear paths, and animal talks make every visit easy to enjoy.</p>
        </div>
        <div className="infoPanel">
          <h2>Fun Stat</h2>
          <p>Discover 12 animals, 3 daily activities, and 5 visitor areas in one trip.</p>
        </div>
        <div className="infoPanel">
          <h2>Family Friendly</h2>
          <p>Happy Zoo includes shaded seating, simple tours, and calm spaces for kids.</p>
        </div>
      </section>

      <section className="contentSection">
        <h2>Upcoming Events</h2>
        <div className="eventGrid">
          {events.map((event) => (
            <article className="eventCard" key={event.title}>
              <strong>{event.time}</strong>
              <h3>{event.title}</h3>
              <p>{event.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contentSection">
        <h2>Photo Gallery</h2>
        <div className="galleryGrid">
          {galleryImages.map((image) => (
            <img src={image.src} alt={image.alt} key={image.alt} />
          ))}
        </div>
      </section>
    </main>
  );
}

function AnimalCard({ animal, isFavorite, onFavorite, onSeeMore }) {
  return (
    <article className="animalCard">
      <span className="animalLabel">{animal.label}</span>
      <img src={animal.image} alt={animal.name} />
      <h3>{animal.name}</h3>
      <p>{animal.detail}</p>
      <div className="cardActions">
        <button type="button" onClick={() => onSeeMore(animal)}>
          See More
        </button>
        <button className={isFavorite ? 'favoriteButton selected' : 'favoriteButton'} type="button" onClick={onFavorite}>
          {isFavorite ? 'Favorited' : 'Favorite'}
        </button>
      </div>
    </article>
  );
}

function AnimalsPage() {
  const [category, setCategory] = useState('birds');
  const [search, setSearch] = useState('');
  const [selectedAnimal, setSelectedAnimal] = useState(null);
  const [favoriteAnimal, setFavoriteAnimal] = useState('');
  const animals = category === 'birds' ? birds : mammals;
  const filteredAnimals = animals.filter((animal) => animal.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <main className="page">
      <h1>Animals Section</h1>

      <label className="searchBox">
        <Search size={18} />
        <input
          type="search"
          placeholder="Search animals"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </label>

      <div className="segmentedControl" aria-label="Animal category">
        <button className={category === 'birds' ? 'selected' : ''} type="button" onClick={() => setCategory('birds')}>
          <Bird size={18} />
          <span>Birds</span>
        </button>
        <button className={category === 'mammals' ? 'selected' : ''} type="button" onClick={() => setCategory('mammals')}>
          <PawPrint size={18} />
          <span>Mammals</span>
        </button>
      </div>

      <section className="animalGrid">
        {filteredAnimals.map((animal) => (
          <AnimalCard
            animal={animal}
            isFavorite={favoriteAnimal === animal.name}
            key={animal.name}
            onFavorite={() => setFavoriteAnimal(animal.name)}
            onSeeMore={setSelectedAnimal}
          />
        ))}
      </section>

      {favoriteAnimal && <p className="favoriteNote">Favorite animal: {favoriteAnimal}</p>}

      <section className="contentSection">
        <h2>Animal Schedule</h2>
        <div className="scheduleGrid">
          {animalSchedule.map((item) => (
            <div className="scheduleItem" key={item.activity}>
              <span>{item.activity}</span>
              <strong>{item.time}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="contentSection">
        <h2>Birds vs Mammals</h2>
        <div className="comparisonGrid">
          <div>
            <h3>Birds</h3>
            <p>Most birds have feathers, wings, and lay eggs.</p>
          </div>
          <div>
            <h3>Mammals</h3>
            <p>Mammals usually have fur or hair and feed their babies milk.</p>
          </div>
        </div>
      </section>

      {selectedAnimal && (
        <div className="modalBackdrop" role="presentation" onClick={() => setSelectedAnimal(null)}>
          <section className="animalModal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
            <button className="closeButton" type="button" aria-label="Close details" onClick={() => setSelectedAnimal(null)}>
              <X size={20} />
            </button>
            <img src={selectedAnimal.image} alt={selectedAnimal.name} />
            <div>
              <span className="animalLabel">{selectedAnimal.label}</span>
              <h2>{selectedAnimal.name}</h2>
              <p>{selectedAnimal.detail}</p>
              <p>Habitat: {selectedAnimal.habitat}</p>
              <p>Food: {selectedAnimal.food}</p>
              <p>Lifespan: {selectedAnimal.lifespan}</p>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

function EmployeesPage() {
  return (
    <main className="page">
      <h1>Employees</h1>

      <div className="tableWrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Position</th>
              <th>Department</th>
              <th>Shift</th>
              <th>Experience</th>
              <th>Specialty</th>
              <th>Contact</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.email}>
                <td>{employee.name}</td>
                <td>{employee.email}</td>
                <td>{employee.phone}</td>
                <td>{employee.position}</td>
                <td>{employee.department}</td>
                <td>{employee.shift}</td>
                <td>{employee.experience}</td>
                <td>{employee.specialty}</td>
                <td>
                  <a className="tableLink" href={`mailto:${employee.email}`}>
                    Email
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="contentSection teamMission">
        <h2>Team Mission</h2>
        <p>Our team keeps animals healthy, welcomes visitors, and teaches families how to care about wildlife.</p>
      </section>
    </main>
  );
}

function VisitPage() {
  return (
    <main className="page">
      <h1>Plan Your Visit</h1>

      <section className="infoGrid">
        <div className="infoPanel">
          <Clock size={28} />
          <h2>Hours</h2>
          <p>Open daily from 9:00 AM to 6:00 PM.</p>
        </div>
        <div className="infoPanel">
          <Ticket size={28} />
          <h2>Tickets</h2>
          {ticketPrices.map((ticket) => (
            <p key={ticket.type}>
              {ticket.type}: {ticket.price}
            </p>
          ))}
        </div>
        <div className="infoPanel">
          <MapPin size={28} />
          <h2>Location</h2>
          <p>Green Street, Happy City, Lebanon.</p>
        </div>
      </section>

      <section className="listSection">
        <h2>Visitor Tips</h2>
        <ul>
          {visitTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      <section className="infoGrid">
        <div className="infoPanel">
          <h2>Zoo Rules</h2>
          <ul className="plainList">
            {zooRules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
        <div className="infoPanel">
          <h2>Facilities</h2>
          <ul className="plainList">
            {facilities.map((facility) => (
              <li key={facility}>{facility}</li>
            ))}
          </ul>
        </div>
        <div className="infoPanel">
          <h2>Book Tickets</h2>
          <p>Reserve your family visit before arriving at the zoo.</p>
          <button type="button">Book Now</button>
        </div>
      </section>
    </main>
  );
}

function ContactPage() {
  return (
    <main className="page">
      <h1>Contact Us</h1>

      <section className="contactLayout">
        <div className="contactDetails">
          <h2>Happy Zoo Office</h2>
          <p>
            <Phone size={18} />
            <span>+961 70 123 456</span>
          </p>
          <p>
            <MapPin size={18} />
            <span>Green Street, Happy City</span>
          </p>
          <p>Email: info@happyzoo.com</p>
          <div className="socialLinks" aria-label="Social links">
            <a href="https://facebook.com">Facebook</a>
            <a href="https://instagram.com">Instagram</a>
            <a href="https://x.com">X</a>
          </div>
        </div>

        <form className="contactForm" onSubmit={(event) => event.preventDefault()}>
          <label>
            Name
            <input type="text" placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" placeholder="you@example.com" />
          </label>
          <label>
            Message
            <textarea placeholder="Write your message" rows="5" />
          </label>
          <label>
            Rating
            <select defaultValue="5">
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Good</option>
              <option value="3">3 - Okay</option>
            </select>
          </label>
          <button type="submit">Send Message</button>
        </form>
      </section>

      <section className="contentSection">
        <h2>Frequently Asked Questions</h2>
        <div className="faqList">
          {faqs.map((faq) => (
            <article key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default function App() {
  const [page, setPage] = useState('home');

  return (
    <>
      <nav>
        <NavButton icon={Home} isActive={page === 'home'} label="Home" onClick={() => setPage('home')} />
        <NavButton icon={PawPrint} isActive={page === 'animals'} label="Animals" onClick={() => setPage('animals')} />
        <NavButton icon={Ticket} isActive={page === 'visit'} label="Visit" onClick={() => setPage('visit')} />
        <NavButton
          icon={BriefcaseBusiness}
          isActive={page === 'employees'}
          label="Employees"
          onClick={() => setPage('employees')}
        />
        <NavButton icon={Phone} isActive={page === 'contact'} label="Contact" onClick={() => setPage('contact')} />
      </nav>

      {page === 'home' && <HomePage onNavigate={setPage} />}
      {page === 'animals' && <AnimalsPage />}
      {page === 'visit' && <VisitPage />}
      {page === 'employees' && <EmployeesPage />}
      {page === 'contact' && <ContactPage />}

      <footer>
        <span>Copyright 2026 Happy Zoo. All rights reserved.</span>
        <span>Phone: +961 70 123 456 | Email: info@happyzoo.com</span>
      </footer>
    </>
  );
}
