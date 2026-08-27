document.addEventListener('DOMContentLoaded', () => {
    loadEvents();

    const modal = document.getElementById('regModal');
    const closeBtn = document.getElementById('closeRegModal');
    const form = document.getElementById('regForm');

    closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => { if (e.target == modal) modal.style.display = 'none'; }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const eventId = document.getElementById('regEventId').value;
        const data = {
            studentName: document.getElementById('studentName').value,
            email: document.getElementById('email').value,
            college: document.getElementById('college').value,
            phone: document.getElementById('phone').value
        };

        // Clear previous errors
        document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

        try {
            const response = await fetch(`/api/events/${eventId}/registrations`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                alert('Registration successful!');
                modal.style.display = 'none';
                form.reset();
            } else {
                const errData = await response.json();
                if (errData.message) {
                    document.getElementById('reg-general-error').textContent = errData.message;
                } else {
                    for (const key in errData) {
                        const errEl = document.getElementById(`err-${key}`);
                        if (errEl) errEl.textContent = errData[key];
                    }
                }
            }
        } catch (error) {
            console.error('Error registering:', error);
            document.getElementById('reg-general-error').textContent = 'An error occurred during registration.';
        }
    });
});

async function loadEvents() {
    try {
        const response = await fetch('/api/events');
        const events = await response.json();
        const container = document.getElementById('event-list');
        container.innerHTML = '';

        if (events.length === 0) {
            container.innerHTML = '<p>No upcoming events found.</p>';
            return;
        }

        events.forEach(event => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3>${event.title}</h3>
                <p><strong>Date:</strong> ${event.date} at ${event.time}</p>
                <p><strong>Venue:</strong> ${event.venue}</p>
                <p><strong>Speaker:</strong> ${event.speaker || 'TBA'}</p>
                <p><em>${event.description || ''}</em></p>
                <button class="btn" onclick="openRegModal(${event.id}, '${event.title.replace(/'/g, "\\'")}')">Register Now</button>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading events:', error);
        document.getElementById('event-list').innerHTML = '<p>Error loading events.</p>';
    }
}

function openRegModal(eventId, eventTitle) {
    document.getElementById('regEventId').value = eventId;
    document.getElementById('regModalTitle').textContent = `Register for ${eventTitle}`;
    document.getElementById('regForm').reset();
    document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
    document.getElementById('regModal').style.display = 'block';
}
