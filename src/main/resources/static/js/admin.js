document.addEventListener('DOMContentLoaded', () => {
    loadEvents();

    const modal = document.getElementById('eventModal');
    const closeBtn = document.getElementById('closeEventModal');
    const form = document.getElementById('eventForm');
    const openAddEventBtn = document.getElementById('openAddEventModalBtn');
    const closeRegBtn = document.getElementById('closeRegistrationsBtn');

    openAddEventBtn.onclick = () => {
        form.reset();
        document.getElementById('eventId').value = '';
        document.getElementById('eventModalTitle').textContent = 'Add New Event';
        modal.style.display = 'block';
    };

    closeBtn.onclick = () => modal.style.display = 'none';
    closeRegBtn.onclick = () => document.getElementById('registrations-section').style.display = 'none';
    window.onclick = (e) => { if (e.target == modal) modal.style.display = 'none'; }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const eventId = document.getElementById('eventId').value;
        const data = {
            title: document.getElementById('title').value,
            description: document.getElementById('description').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            venue: document.getElementById('venue').value,
            speaker: document.getElementById('speaker').value,
            maxSeats: document.getElementById('maxSeats').value
        };

        const method = eventId ? 'PUT' : 'POST';
        const url = eventId ? `/api/events/${eventId}` : '/api/events';

        try {
            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                modal.style.display = 'none';
                loadEvents();
            } else {
                const errData = await response.json();
                document.getElementById('event-general-error').textContent = errData.message || 'Failed to save event.';
            }
        } catch (error) {
            console.error('Error saving event:', error);
            document.getElementById('event-general-error').textContent = 'An error occurred while saving.';
        }
    });
});

async function loadEvents() {
    try {
        const response = await fetch('/api/events');
        const events = await response.json();
        const tbody = document.querySelector('#admin-event-table tbody');
        tbody.innerHTML = '';

        if (events.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6">No events found.</td></tr>';
            return;
        }

        events.forEach(event => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${event.id}</td>
                <td>${event.title}</td>
                <td>${event.date} ${event.time}</td>
                <td>${event.venue}</td>
                <td>${event.maxSeats}</td>
                <td>
                    <button class="btn" style="padding:5px 10px; font-size:12px;" onclick="viewRegistrations(${event.id}, '${event.title.replace(/'/g, "\\'")}')">View Reg</button>
                    <button class="btn" style="padding:5px 10px; font-size:12px;" onclick='editEvent(${JSON.stringify(event).replace(/'/g, "&#39;")})'>Edit</button>
                    <button class="btn btn-danger" style="padding:5px 10px; font-size:12px;" onclick="deleteEvent(${event.id})">Delete</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error('Error loading events:', error);
        document.querySelector('#admin-event-table tbody').innerHTML = '<tr><td colspan="6">Error loading events.</td></tr>';
    }
}

function editEvent(event) {
    document.getElementById('eventId').value = event.id;
    document.getElementById('title').value = event.title;
    document.getElementById('description').value = event.description || '';
    document.getElementById('date').value = event.date;
    document.getElementById('time').value = event.time;
    document.getElementById('venue').value = event.venue;
    document.getElementById('speaker').value = event.speaker || '';
    document.getElementById('maxSeats').value = event.maxSeats;
    
    document.getElementById('eventModalTitle').textContent = 'Edit Event';
    document.getElementById('eventModal').style.display = 'block';
}

async function deleteEvent(id) {
    if (confirm('Are you sure you want to delete this event? All registrations will be lost.')) {
        try {
            const response = await fetch(`/api/events/${id}`, { method: 'DELETE' });
            if (response.ok) {
                loadEvents();
            } else {
                alert('Failed to delete event.');
            }
        } catch (error) {
            console.error('Error deleting event:', error);
        }
    }
}

async function viewRegistrations(eventId, eventTitle) {
    const section = document.getElementById('registrations-section');
    const title = document.getElementById('registrations-title');
    const tbody = document.querySelector('#registrations-table tbody');
    
    title.textContent = `Registrations for ${eventTitle}`;
    tbody.innerHTML = '<tr><td colspan="5">Loading...</td></tr>';
    section.style.display = 'block';

    try {
        const response = await fetch(`/api/events/${eventId}/registrations`);
        const registrations = await response.json();
        tbody.innerHTML = '';

        if (registrations.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5">No registrations found.</td></tr>';
            return;
        }

        registrations.forEach(reg => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${reg.id}</td>
                <td>${reg.studentName}</td>
                <td>${reg.email}</td>
                <td>${reg.college}</td>
                <td>${reg.phone}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error('Error loading registrations:', error);
        tbody.innerHTML = '<tr><td colspan="5">Error loading registrations.</td></tr>';
    }
}
