document.addEventListener("DOMContentLoaded", function () {
    // Get references to the goal form and goal list
    const goalForm = document.getElementById("goalForm");
    const goalList = document.querySelector(".goal-form ul");

    // Event listener for submitting the goal form
    goalForm.addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent page refresh

        // Get user input values from the form
        const description = document.getElementById("goalDescription").value;
        const target = document.getElementById("goalTarget").value;
        const measurement = document.getElementById("goalMeasurement").value;
        const period = document.getElementById("goalPeriod").value;

        // Create a goal object to store goal details
        const goal = {
            description,
            target: Number(target), // Convert target to a number
            measurement,
            period,
            progress: 0 // Initial progress is set to 0
        };

        // Add the goal to the goal list
        addGoalToList(goal);
        goalForm.reset(); // Reset the form fields after submission
    });

    // Function to add a new goal to the goal list
    function addGoalToList(goal) {
        const li = document.createElement("li"); // Create a new list item
        li.innerHTML = `
            <strong>Goal:</strong> ${goal.description} ${goal.target} ${goal.measurement} by ${goal.period} <br>
            <strong>Time Left:</strong> ${calculateTimeLeft(goal.period)} <br>
            <strong>Amount Left:</strong> <span class="amount-left">${goal.target} ${goal.measurement}</span><br>
            <label for="addProgress">Add progress:</label>
            <input type="number" class="addProgress" placeholder="e.g., 5" required>
            <button class="submitProgress redButton">Submit Progress</button><br>
            <strong>Progress:</strong>
            <div class="progress-container" style="width: 100%; background: #e0e0e0; height: 20px; border-radius: 5px; margin-top: 5px;">
                <div class="progress-bar" style="width: 0%; background: #76c7c0; height: 100%; border-radius: 5px;"></div>
            </div>
            <span class="progress-text">Let's get moving!</span>
        `;

        // Add event listener to handle progress update
        li.querySelector(".submitProgress").addEventListener("click", function () {
            const progressInput = li.querySelector(".addProgress");
            const progressValue = Number(progressInput.value);
            
            // Validate input and update progress
            if (!isNaN(progressValue) && progressValue > 0) {
                goal.progress += progressValue; // Increase progress
                updateProgress(li, goal); // Update the progress bar and message
                progressInput.value = ""; // Clear input field after submission
            }
        });

        goalList.appendChild(li); // Add goal item to the list
    }

    // Function to update progress bar and motivational messages
    function updateProgress(li, goal) {
        const progressBar = li.querySelector(".progress-bar"); // Get progress bar element
        const progressText = li.querySelector(".progress-text"); // Get progress message element
        const amountLeft = li.querySelector(".amount-left"); // Get remaining amount display
        const progressPercentage = Math.min((goal.progress / goal.target) * 100, 100); // Calculate progress percentage

        progressBar.style.width = `${progressPercentage}%`; // Update progress bar width
        amountLeft.textContent = `${Math.max(goal.target - goal.progress, 0)} ${goal.measurement}`; // Update remaining amount

        // Update motivational message based on progress percentage
        if (progressPercentage >= 100) {
            progressText.textContent = "Goal achieved! Fantastic job!";
            alert("Congratulations! You've completed your goal. Your dedication and perseverance have paid off! Take pride in this achievement and let it inspire you to chase even bigger dreams ahead."); // Display completion alert
            li.remove(); // Remove goal from the list
        } else if (progressPercentage >= 75) {
            progressText.textContent = "You're almost there—stay focused, give it your all, and finish strong because the reward is just steps away!";
        } else if (progressPercentage >= 50) {
            progressText.textContent = "You're halfway to your goal—keep pushing forward, because the hardest part is behind you and the finish line is within reach!";
        } else if (progressPercentage >= 25) {
            progressText.textContent = "Congratulations on taking the first step—keep believing in yourself and keep going!";
        } else {
            progressText.textContent = "The secret of getting ahead is getting started.";
        }
    }

    // Function to calculate the number of days left until the goal deadline
    function calculateTimeLeft(targetDate) {
        const today = new Date(); // Get current date
        const deadline = new Date(targetDate); // Convert target date to Date object
        const timeDiff = deadline - today; // Calculate time difference in milliseconds
        const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24)); // Convert milliseconds to days
        return daysLeft > 0 ? `${daysLeft} days` : "Time is up!"; // Return days left or message
    }
});
