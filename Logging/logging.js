document.addEventListener("DOMContentLoaded", function () {
    // Get form and UI elements
    const workoutForm = document.getElementById("workoutForm"); // Workout input form
    const workoutList = document.getElementById("workout-list"); // List of logged workouts
    const totalWorkouts = document.getElementById("total-workouts"); // Total workouts count
    const totalCalories = document.getElementById("total-calories"); // Total calories burned count
    const averageDuration = document.getElementById("average-duration"); // Average workout duration
    const badges = document.getElementById("badges"); // Achievements display
    const ctx = document.getElementById("workoutChart").getContext("2d"); // Chart canvas
    let workouts = []; // Array to store workouts
    let chart;
    let timer;
    let seconds = 0;
    let isRunning = false;

    // Motivational Tips Array
    const tips = [
        "Let's get this workout in! Stay consistent and the results will come!",
        "Let's get this workout in! Your body achieves what your mind believes!",
        "Let's get this workout in! Every workout brings you closer to your goal!",
        "Let's get this workout in! Small progress is still progress!",
        "Let's get this workout in! Keep pushing, you're doing great!",
        "Let's get this workout in! The only bad workout is the one you didn't do.",
        "Let's get this workout in! Strength comes from overcoming challenges!",
        "Let's get this workout in! Don't stop until you're proud.",
        "Let's get this workout in! The pain you feel today will be the strength you feel tomorrow.",
        "Let's get this workout in! Sweat is fat crying.",
        "Let's get this workout in! Push yourself because no one else will do it for you."
    ];

    // Event listener for workout reminder button
    document.getElementById("reminder-btn").addEventListener("click", function () {
        const randomTip = tips[Math.floor(Math.random() * tips.length)]; // Pick a random tip
        alert(randomTip); // Show the motivational message
    });

    // Handle form submission
    workoutForm.addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent page refresh

        // Get input values
        const workoutType = document.getElementById("workoutType").value;
        const duration = parseInt(document.getElementById("duration").value);
        const caloriesBurned = parseInt(document.getElementById("caloriesBurned").value);
        const workoutDate = document.getElementById("workoutDate").value;

        if (!duration || !caloriesBurned || !workoutDate) {
            alert("Please fill in all fields."); // Ensure all fields are filled
            return;
        }

        // Store workout data
        const workout = { type: workoutType, duration, calories: caloriesBurned, date: workoutDate };
        workouts.push(workout);
        updateUI(); // Update the workout list and statistics
        checkAchievements(); // Check for new achievements
        workoutForm.reset(); // Clear the form
    });

    // Update UI with workout list and stats
    function updateUI() {
        workoutList.innerHTML = "";
        let totalDuration = 0;
        let totalCaloriesBurned = 0;

        workouts.forEach((workout) => {
            const li = document.createElement("li");
            li.textContent = `${workout.date} - ${workout.type}: ${workout.duration} min, ${workout.calories} cal`;
            
            // Create favorite button
            const favoriteBtn = document.createElement("button");
            favoriteBtn.textContent = "🖤"; // Default heart icon (black)
            favoriteBtn.classList.add("favorite-btn");

            // Toggle favorite status and reposition the workout
            favoriteBtn.addEventListener("click", function () {
                if (favoriteBtn.textContent === "🖤") {
                    favoriteBtn.textContent = "❤️"; // Change to red heart
                    workoutList.prepend(li); // Move to top
                } else {
                    favoriteBtn.textContent = "🖤"; // Change back to black heart
                    workoutList.appendChild(li); // Move to bottom
                }
            });

            li.appendChild(favoriteBtn);
            workoutList.appendChild(li);
            totalDuration += workout.duration;
            totalCaloriesBurned += workout.calories;
        });

        // Update statistics
        totalWorkouts.textContent = workouts.length;
        totalCalories.textContent = totalCaloriesBurned;
        averageDuration.textContent = workouts.length ? (totalDuration / workouts.length).toFixed(2) : 0;
        updateChart(); // Refresh the chart
    }

    // Update Chart.js visualization
    function updateChart() {
        const colors = { "Running": "#FF5733", "Cycling": "#33FF57", "Strength Training": "#3357FF" };
        const uniqueDates = [...new Set(workouts.map(workout => workout.date))];
        const datasets = Object.keys(colors).map(type => {
        return {
            label: type,
            data: uniqueDates.map(date => {
            const totalCalories = workouts
                .filter(workout => workout.type === type && workout.date === date)
                .reduce((sum, workout) => sum + workout.calories, 0);
            return totalCalories;
            }),
            backgroundColor: colors[type],
        }   ;
        });

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
    type: "bar",
    data: { labels: uniqueDates, datasets },
    options: { 
        responsive: true, 
        scales: { 
            x: { 
            title: { display: true, text: "Date" },
            grid: { display: false },
            categoryPercentage: 0.8,
            }, 
            y: { 
            title: { display: true, text: "Calories Burned" } 
            } 
        }
    }
});
}

    // Check and display achievements
    function checkAchievements() {
        badges.innerHTML = "";
        if (workouts.length === 1) badges.innerHTML += "🏅 First Workout Logged!";
        if (workouts.reduce((sum, w) => sum + w.calories, 0) >= 50) badges.innerHTML += " 🏆 50 Calories Burned!";
    }

    // Print workout summary
    document.getElementById("print-btn").addEventListener("click", function () {
        window.print();
    });

    // Start workout challenge timer
    function startTimer() {
        if (!isRunning) {
            isRunning = true;
            document.getElementById("start-timer").disabled = true;
            document.getElementById("stop-timer").disabled = false;

            timer = setInterval(() => {
                seconds++;
                document.getElementById("timer").innerText = formatTime(seconds);
            }, 1000);
        }
    }

    // Stop workout challenge timer
    function stopTimer() {
        clearInterval(timer);
        isRunning = false;
        document.getElementById("start-timer").disabled = false;
        document.getElementById("stop-timer").disabled = true;
    }

    // Format timer display (HH:MM:SS)
    function formatTime(sec) {
        let hrs = Math.floor(sec / 3600).toString().padStart(2, '0');
        let mins = Math.floor((sec % 3600) / 60).toString().padStart(2, '0');
        let secs = (sec % 60).toString().padStart(2, '0');
        return `${hrs}:${mins}:${secs}`;
    }

    // Attach event listeners for timer buttons
    document.getElementById("start-timer").addEventListener("click", startTimer);
    document.getElementById("stop-timer").addEventListener("click", stopTimer);
});


