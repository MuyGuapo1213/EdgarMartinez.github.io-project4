// Data stored in JSON-style objects and arrays.
const moodAdvice = {
  Surprised: [
    "Pause and take three slow breaths to settle your thoughts",
    "Write down what surprised you and what you can do next",
    "Break the unexpected situation into one small next step"
  ],
  Sad: [
    "Reach out to someone you trust and let them know how you feel",
    "Give yourself permission to take a quiet break",
    "Step outside for fresh air and a gentle reset"
  ],
  Happy: [
    "Savor this moment and notice what is making you feel good",
    "Share your good news with someone you care about",
    "Write down what went well so you can remember it later"
  ],
  Annoyed: [
    "Step away for a few minutes before responding",
    "Take a slow breath and name what is bothering you",
    "Choose one small thing you can control and start there"
  ],
  Angry: [
    "Give yourself space to cool down before making a decision",
    "Breathe in slowly and exhale for a little longer",
    "Take a brisk walk to release some built-up tension"
  ]
};

const randomAdvice = [
  "Take a short walk",
  "Drink a glass of water",
  "Stretch for 5 minutes",
  "Practice deep breathing for 2 minutes",
  "Write in a gratitude journal",
  "Step outside for fresh air",
  "Rest your eyes for 2 minutes",
  "Fix your posture"
];

const moodByPriority = {
  "1": "Happy",
  "2": "Sad",
  "3": "Annoyed",
  "4": "Angry",
  "5": "Surprised"
};

const tasks = [];
let selectedMood = null;

// Get references to elements used for interactivity and DOM updates.
const taskInput = document.getElementById("task-input");
const priorityInput = document.getElementById("priority-input");
const taskList = document.getElementById("task-list");

// This function returns a randomly selected string.
function getRandomItem(items) {
  const randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex];
}

// This function returns whether the task text is valid.
function hasValidTaskText() {
  return taskInput.value.trim() !== "";
}

// Create and add a task. It returns nothing by design.
function addTask() {
  if (!hasValidTaskText()) {
    alert("Please enter a task first!");
    taskInput.focus();
    return;
  }

  const priority = priorityInput.value;
  const task = {
    text: taskInput.value.trim(),
    mood: moodByPriority[priority],
    priority: Number(priority)
  };

  tasks.push(task);
  sortTasksByPriority();
  updateTaskDisplay();
  clearInput();
}

// Fill the text field with a suggestion from the selected mood or general advice.
function addRandomTask() {
  const adviceOptions = selectedMood
    ? moodAdvice[selectedMood]
    : randomAdvice;

  taskInput.value = getRandomItem(adviceOptions);
  priorityInput.focus();
}

// Wrapper for the existing Random Advice button.
function RandomAdvice() {
  addRandomTask();
}

// Sort the task array using an advanced Array method.
function sortTasksByPriority() {
  tasks.sort(function(a, b) {
    return a.priority - b.priority;
  });
}

// Handle the Enter key in the text entry field.
function handleKeyPress(event) {
  if (event.key === "Enter") {
    addTask();
  }
}

// Clear the input fields and reset the default selection.
function clearInput() {
  taskInput.value = "";
  priorityInput.value = "3";
  taskInput.focus();
}

// Clear the task array and update the page.
function clearTasks() {
  tasks.length = 0;
  updateTaskDisplay();
}

// Delete one task by its array index and refresh the DOM.
function deleteTask(index) {
  if (index >= 0 && index < tasks.length) {
    tasks.splice(index, 1);
    updateTaskDisplay();
  }
}

// Select a mood from the gallery and update the matching dropdown.
function selectMood(button, moodName) {
  if (!moodAdvice[moodName]) {
    selectedMood = null;
    return;
  }

  selectedMood = moodName;

  const moodItems = document.querySelectorAll(".mood-item");
  moodItems.forEach(function(item) {
    item.classList.remove("selected");

    const moodButton = item.querySelector(".mood-button");
    if (moodButton) {
      moodButton.classList.remove("selected-button");

      if (!moodButton.dataset.label) {
        moodButton.dataset.label = moodButton.textContent;
      }
      moodButton.textContent = moodButton.dataset.label;
    }
  });

  if (!button.dataset.label) {
    button.dataset.label = moodName;
  }

  const moodItem = button.closest(".mood-item");
  moodItem.classList.add("selected");
  button.classList.add("selected-button");
  button.textContent = `Selected: ${moodName}`;

  for (const priority in moodByPriority) {
    if (moodByPriority[priority] === moodName) {
      priorityInput.value = priority;
      break;
    }
  }
}

// Create each task item and add it to the task list.
function updateTaskDisplay() {
  taskList.innerHTML = "";

  tasks.forEach(function(task, index) {
    const listItem = document.createElement("li");
    listItem.className = "task-item";

    const taskDetails = document.createElement("div");
    taskDetails.className = "task-details";

    const taskTextElement = document.createElement("span");
    taskTextElement.className = "task-text";

    const priorityIndicator = document.createElement("span");
    priorityIndicator.className = `priority-indicator priority-${task.priority}`;

    taskTextElement.appendChild(priorityIndicator);
    taskTextElement.appendChild(document.createTextNode(task.text));

    const moodText = document.createElement("span");
    moodText.className = "priority-text";
    moodText.textContent = `Mood: ${task.mood}`;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";
    deleteButton.addEventListener("click", function() {
      deleteTask(index);
    });

    taskDetails.appendChild(taskTextElement);
    taskDetails.appendChild(moodText);
    listItem.appendChild(taskDetails);
    listItem.appendChild(deleteButton);
    taskList.appendChild(listItem);
  });
}

// Connect event handlers for text entry and selection.
taskInput.onkeydown = handleKeyPress;

priorityInput.addEventListener("change", function() {
  selectedMood = moodByPriority[priorityInput.value];

  document.querySelectorAll(".mood-item").forEach(function(item) {
    item.classList.remove("selected");
  });

  document.querySelectorAll(".mood-button").forEach(function(button) {
    button.classList.remove("selected-button");
    if (button.dataset.label) {
      button.textContent = button.dataset.label;
    }
  });
});

// Initial DOM update.
updateTaskDisplay();