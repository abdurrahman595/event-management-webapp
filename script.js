
const STUDENT_NAME = "Abdur Rahman";

const initialEvents = [
  {
    id: 1,
    name: "Web Development Workshop",
    date: "2027-01-15",
    description: "A practical workshop covering the basics of modern web development."
  },
  {
    id: 2,
    name: "Technology Innovation Meetup",
    date: "2027-02-10",
    description: "Meet students and professionals to discuss new ideas and technology."
  },
  {
    id: 3,
    name: "Community Charity Day",
    date: "2026-11-20",
    description: "A community gathering focused on volunteering and helping others."
  }
];

let events = [...initialEvents];

const eventList = document.getElementById("event-list");
const eventForm = document.getElementById("event-form");
const searchInput = document.getElementById("search-input");
const formMessage = document.getElementById("form-message");
const emptyMessage = document.getElementById("empty-message");
const eventCount = document.getElementById("event-count");

document.getElementById("student-name").textContent = STUDENT_NAME;
document.getElementById("current-year").textContent = new Date().getFullYear();

function formatDate(dateString) {
  // Add a fixed time to avoid timezone shifts when displaying date-only values.
  return new Date(dateString + "T00:00:00").toLocaleDateString(undefined, {
    year: "numeric", month: "long", day: "numeric"
  });
}

function isPastEvent(dateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const eventDate = new Date(dateString + "T00:00:00");
  return eventDate < today;
}

function renderEvents() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  const filteredEvents = [...events]
    .sort((a, b) => a.date.localeCompare(b.date))
    .filter(event =>
      event.name.toLowerCase().includes(searchTerm) ||
      event.date.includes(searchTerm) ||
      formatDate(event.date).toLowerCase().includes(searchTerm)
    );

  eventList.innerHTML = "";
  eventCount.textContent = `${events.length} ${events.length === 1 ? "event" : "events"}`;
  emptyMessage.hidden = filteredEvents.length !== 0;

  filteredEvents.forEach(event => {
    const past = isPastEvent(event.date);
    const card = document.createElement("article");
    card.className = `event-card${past ? " past" : ""}`;

    const status = document.createElement("span");
    status.className = "status";
    status.textContent = past ? "Past event" : "Upcoming";

    const title = document.createElement("h3");
    title.textContent = event.name;

    const date = document.createElement("p");
    date.className = "event-date";
    date.textContent = `▣ ${formatDate(event.date)}`;

    const description = document.createElement("p");
    description.className = "event-description";
    description.textContent = event.description;

    const deleteButton = document.createElement("button");
    deleteButton.className = "button button-delete";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete event";
    deleteButton.setAttribute("aria-label", `Delete ${event.name}`);
    deleteButton.addEventListener("click", () => deleteEvent(event.id));

    card.append(status, title, date, description, deleteButton);
    eventList.appendChild(card);
  });
}

function deleteEvent(id) {
  events = events.filter(event => event.id !== id);
  renderEvents();
}

eventForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("event-name").value.trim();
  const date = document.getElementById("event-date").value;
  const description = document.getElementById("event-description").value.trim();

  if (!name || !date || !description) {
    formMessage.textContent = "Warning: Please complete all fields before adding an event.";
    return;
  }

  if (Number.isNaN(new Date(date + "T00:00:00").getTime())) {
    formMessage.textContent = "Please enter a valid event date.";
    return;
  }

  events.push({
    id: Date.now(),
    name,
    date,
    description
  });

  // Events are automatically sorted by date inside renderEvents().
  eventForm.reset();
  formMessage.textContent = "Event added successfully.";
  formMessage.style.color = "#16845b";
  renderEvents();
});

searchInput.addEventListener("input", renderEvents);

// Display the predefined events when the page first loads.
renderEvents();
