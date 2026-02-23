import { portfolioData } from './data.js';
import { renderHobbies, renderSkills } from './renderer.js';

// --- State ---
let isEditMode = false;

// --- DOM Elements ---
const body = document.body;
let modal = null;

// --- Helper Functions ---
const getHobbies = () => {
    const stored = localStorage.getItem('portfolio_hobbies');
    return stored ? JSON.parse(stored) : portfolioData.hobbies;
};

const saveHobbies = (hobbies) => {
    localStorage.setItem('portfolio_hobbies', JSON.stringify(hobbies));
    renderHobbies(); // Re-render UI
};

const getSkills = () => {
    const stored = localStorage.getItem('portfolio_languages');
    return stored ? JSON.parse(stored) : portfolioData.programmingLanguages;
};

const saveSkills = (skills) => {
    localStorage.setItem('portfolio_languages', JSON.stringify(skills));
    renderSkills(); // Re-render UI
};

// --- Modal Component ---
const createModal = (title, content, onSave, onDelete) => {
    // Remove existing modal if any
    if (modal) modal.remove();

    modal = document.createElement('div');
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-base/80 backdrop-blur-md p-4 animate-[slide-in-up_0.3s_ease-out]';
    
    modal.innerHTML = `
        <div class="bg-surface w-full max-w-md p-6 rounded-lg neon-border relative shadow-2xl">
            <h2 class="text-2xl font-display font-bold text-white mb-6 border-b border-border pb-2">
                <span class="text-purple-soft">EDIT:</span> ${title}
            </h2>
            
            <div class="space-y-4 mb-6">
                ${content}
            </div>
            
            <div class="flex justify-between gap-4 mt-8">
                ${onDelete ? `<button id="modal-delete" class="btn-danger">DELETE</button>` : '<div></div>'}
                <div class="flex gap-2">
                    <button id="modal-cancel" class="btn-ghost text-xs uppercase tracking-widest">CANCEL</button>
                    <button id="modal-save" class="btn-primary text-xs">SAVE CHANGES</button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Event Listeners
    modal.querySelector('#modal-cancel').addEventListener('click', () => modal.remove());
    
    if (onDelete) {
        modal.querySelector('#modal-delete').addEventListener('click', () => {
            if(confirm('Are you sure you want to delete this item?')) {
                onDelete();
                modal.remove();
            }
        });
    }

    modal.querySelector('#modal-save').addEventListener('click', () => {
        onSave();
        modal.remove();
    });

    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
};

// --- Edit Logic: Hobbies ---
const editHobby = (index) => {
    const hobbies = getHobbies();
    const hobby = hobbies[index];

    const content = `
        <div>
            <label class="block text-xs font-bold text-text-muted mb-1">Name</label>
            <input type="text" id="edit-name" value="${hobby.name}" class="w-full bg-base border-b border-border text-white px-2 py-1 focus:outline-none focus:border-purple-soft font-mono">
        </div>
        <div>
            <label class="block text-xs font-bold text-text-muted mb-1">Icon (Emoji)</label>
            <input type="text" id="edit-icon" value="${hobby.icon}" class="w-full bg-base border-b border-border text-white px-2 py-1 focus:outline-none focus:border-purple-soft font-mono">
        </div>
        <div>
            <label class="block text-xs font-bold text-text-muted mb-1">Description</label>
            <textarea id="edit-desc" rows="3" class="w-full bg-base border-b border-border text-white px-2 py-1 focus:outline-none focus:border-purple-soft font-mono">${hobby.description}</textarea>
        </div>
        <div>
            <label class="block text-xs font-bold text-text-muted mb-1">Tags (comma separated)</label>
            <input type="text" id="edit-tags" value="${hobby.tags.join(', ')}" class="w-full bg-base border-b border-border text-white px-2 py-1 focus:outline-none focus:border-purple-soft font-mono">
        </div>
        <div>
            <label class="block text-xs font-bold text-text-muted mb-1">Color (Hex)</label>
            <input type="color" id="edit-color" value="${hobby.color}" class="w-full h-8 bg-base border border-border cursor-pointer">
        </div>
    `;

    createModal(
        'HOBBY',
        content,
        () => {
            // Save logic
            hobbies[index] = {
                name: document.getElementById('edit-name').value,
                icon: document.getElementById('edit-icon').value,
                description: document.getElementById('edit-desc').value,
                tags: document.getElementById('edit-tags').value.split(',').map(t => t.trim()).filter(t => t),
                color: document.getElementById('edit-color').value
            };
            saveHobbies(hobbies);
        },
        () => {
            // Delete logic
            hobbies.splice(index, 1);
            saveHobbies(hobbies);
        }
    );
};

const addHobby = () => {
    const hobbies = getHobbies();
    const content = `
        <div>
            <label class="block text-xs font-bold text-text-muted mb-1">Name</label>
            <input type="text" id="new-name" placeholder="e.g. Coding" class="w-full bg-base border-b border-border text-white px-2 py-1 focus:outline-none focus:border-purple-soft font-mono">
        </div>
        <div>
            <label class="block text-xs font-bold text-text-muted mb-1">Icon (Emoji)</label>
            <input type="text" id="new-icon" placeholder="e.g. 💻" class="w-full bg-base border-b border-border text-white px-2 py-1 focus:outline-none focus:border-purple-soft font-mono">
        </div>
        <div>
            <label class="block text-xs font-bold text-text-muted mb-1">Description</label>
            <textarea id="new-desc" rows="3" placeholder="Short description..." class="w-full bg-base border-b border-border text-white px-2 py-1 focus:outline-none focus:border-purple-soft font-mono"></textarea>
        </div>
        <div>
            <label class="block text-xs font-bold text-text-muted mb-1">Tags</label>
            <input type="text" id="new-tags" placeholder="JS, HTML, CSS" class="w-full bg-base border-b border-border text-white px-2 py-1 focus:outline-none focus:border-purple-soft font-mono">
        </div>
         <div>
            <label class="block text-xs font-bold text-text-muted mb-1">Color</label>
            <input type="color" id="new-color" value="#c084fc" class="w-full h-8 bg-base border border-border cursor-pointer">
        </div>
    `;

    createModal(
        'NEW HOBBY',
        content,
        () => {
            const newHobby = {
                name: document.getElementById('new-name').value || "New Hobby",
                icon: document.getElementById('new-icon').value || "❓",
                description: document.getElementById('new-desc').value || "No description.",
                tags: document.getElementById('new-tags').value.split(',').map(t => t.trim()).filter(t => t),
                color: document.getElementById('new-color').value
            };
            hobbies.push(newHobby);
            saveHobbies(hobbies);
        },
        null // No delete for add mode
    );
};

// --- Initialization ---

export const initEditor = () => {
    // 1. Create floating edit button
    const editBtn = document.createElement('button');
    editBtn.id = 'toggle-edit-mode';
    editBtn.className = 'fixed bottom-6 right-6 z-50 bg-purple-dark text-white p-4 rounded-full shadow-neon-purple hover:scale-110 transition-transform font-bold text-xl flex items-center justify-center w-14 h-14';
    editBtn.innerHTML = '<i class="fas fa-bolt"></i>';
    editBtn.title = "Toggle Edit Mode";
    document.body.appendChild(editBtn);

    // 2. Toggle Logic
    editBtn.addEventListener('click', () => {
        isEditMode = !isEditMode;
        
        if (isEditMode) {
            body.classList.add('edit-mode');
            editBtn.classList.add('animate-pulse');
            editBtn.style.boxShadow = "0 0 30px #f0e6ff";
            
            // Show edit controls on existing items
            document.querySelectorAll('.edit-controls').forEach(el => el.classList.remove('hidden'));
            
            // Add "+ Add Hobby" button if not exists
            if (!document.getElementById('add-hobby-btn')) {
                const hobbiesSection = document.getElementById('hobbies-grid');
                const addBtn = document.createElement('button');
                addBtn.id = 'add-hobby-btn';
                addBtn.className = 'col-span-1 border-2 border-dashed border-purple-soft/50 rounded flex flex-col items-center justify-center p-8 text-purple-soft hover:bg-purple-soft/10 transition-colors h-full min-h-[200px] cursor-pointer';
                addBtn.innerHTML = '<i class="fas fa-plus text-4xl mb-4"></i><span class="font-display font-bold">ADD HOBBY</span>';
                addBtn.onclick = addHobby;
                hobbiesSection.appendChild(addBtn);
            }

        } else {
            body.classList.remove('edit-mode');
            editBtn.classList.remove('animate-pulse');
            editBtn.style.boxShadow = "";
            
            // Hide controls
            document.querySelectorAll('.edit-controls').forEach(el => el.classList.add('hidden'));
            
            // Remove add button
            const addBtn = document.getElementById('add-hobby-btn');
            if (addBtn) addBtn.remove();
        }
    });

    // 3. Delegate Event Listeners for Edit/Delete buttons (since items are dynamic)
    document.addEventListener('click', (e) => {
        if (!isEditMode) return;

        // Edit Hobby
        if (e.target.closest('.edit-hobby-btn')) {
            const index = e.target.closest('.edit-hobby-btn').dataset.index;
            editHobby(index);
        }
        
        // Delete Hobby (Quick delete)
        if (e.target.closest('.delete-hobby-btn')) {
            const index = e.target.closest('.delete-hobby-btn').dataset.index;
            if(confirm('Delete this hobby?')) {
                const hobbies = getHobbies();
                hobbies.splice(index, 1);
                saveHobbies(hobbies);
            }
        }
    });
    
    console.log("Editor Module Loaded. Click the lightning bolt to edit.");
};
