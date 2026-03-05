// Predefined list of activities
const initialActivities = [
    { id: 1, name: "HTML Basics", desc: "Complete the semantic tags module.", completed: false },
    { id: 2, name: "CSS Flexbox", desc: "Build a responsive navigation bar.", completed: false },
    { id: 3, name: "JS Variables", desc: "Solve 5 logic exercises on arrays.", completed: false },
    { id: 4, name: "UI Design", desc: "Read about color theory and contrast.", completed: false },
    { id: 5, name: "Local Storage", desc: "Learn how to persist data in browser.", completed: false }
];

// Load data from LocalStorage or use defaults
let activities = JSON.parse(localStorage.getItem('studentActivities')) || initialActivities;

const listContainer = document.getElementById('activity-list');
const progressFill = document.getElementById('progress-fill');
const statusText = document.getElementById('status-text');

function updateUI() {
    listContainer.innerHTML = '';
    let completedCount = 0;

    activities.forEach(activity => {
        if (activity.completed) completedCount++;

        const card = document.createElement('div');
        card.className = `activity-card ${activity.completed ? 'completed' : ''}`;
        
        card.innerHTML = `
            <div class="activity-info">
                <h4>${activity.name}</h4>
                <p>${activity.desc}</p>
            </div>
            <button class="status-btn ${activity.completed ? 'btn-completed' : 'btn-pending'}" 
                    onclick="toggleActivity(${activity.id})">
                ${activity.completed ? '✓ Done' : 'Mark Done'}
            </button>
        `;
        listContainer.appendChild(card);
    });

    // Update Progress Summary
    const percent = (completedCount / activities.length) * 100;
    progressFill.style.width = `${percent}%`;
    statusText.innerText = `${completedCount} out of ${activities.length} activities completed`;
    
    // Save to LocalStorage
    localStorage.setItem('studentActivities', JSON.stringify(activities));
}

function toggleActivity(id) {
    activities = activities.map(act => {
        if (act.id === id) {
            return { ...act, completed: !act.completed };
        }
        return act;
    });
    updateUI();
}

// Initial Run
updateUI();
