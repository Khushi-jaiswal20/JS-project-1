let habits = JSON.parse(localStorage.getItem("habits")) || [];

const input = document.getElementById("habitInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("habitList");

// Load data on start
displayHabits();

addBtn.addEventListener("click", () => {
  if (input.value.trim() === "") {
    alert("Please enter a habit!");
    return;
  }

  habits.push({
    text: input.value,
    done: false
  });

  input.value = "";
  saveAndDisplay();
});

// Display habits
function displayHabits() {
  list.innerHTML = "";

  habits.forEach((habit, index) => {
    let li = document.createElement("li");
    li.className = habit.done ? "done" : "";

    li.innerHTML = `
      <span>${habit.text}</span>
      <div class="buttons">
        <button class="doneBtn" onclick="toggleDone(${index})">✔</button>
        <button class="deleteBtn" onclick="deleteHabit(${index})">✖</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// Mark as Done
function toggleDone(index) {
  habits[index].done = !habits[index].done;
  saveAndDisplay();
}

// Delete habit
function deleteHabit(index) {
  habits.splice(index, 1);
  saveAndDisplay();
}

function saveAndDisplay() {
  localStorage.setItem("habits", JSON.stringify(habits));
  displayHabits();
}
