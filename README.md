# javascript-projects
Small projects built with HTML, CSS and vanilla JavaScript.

Download or clone the repository and open a project's `index.html` in your browser. No installation needed.

## [Calculator](./calculator/)

Enter two numbers and choose **+**, **−**, **×** or **÷**. For example, try 350 ÷ 4 to get 87.5. **Use result** puts the answer in the first field for your next calculation. Only the display rounds to 12 significant digits. **Clear** resets both fields.

The last five successful calculations appear newest first. **Clear history** removes them without changing your inputs or answer. Reloading also clears the list.

## [Weather check](./weather/)

Search a city to load its current temperature, weather condition, “feels like” temperature and wind speed from the key-free Open-Meteo API. Open weather/index.html directly in a browser. An internet connection is needed for searches. Switch between Celsius and Fahrenheit at any time; both the current and feels-like temperatures update without another request. Wind speed stays in km/h. The three-day forecast includes today and the next two days, with each day’s conditions and predicted low and high temperatures. These also follow the selected unit. The three latest successful city searches are saved in this browser using `localStorage`. Select a city to fetch fresh weather, or click **Clear** to remove the history.

## [JavaScript quiz](./quiz/)

Answer five multiple-choice questions about JavaScript. Choose one answer per question and click **Next question** (or **Finish quiz** on the last one). The result shows how many answers were correct. Open `quiz/index.html` to play offline; refresh the page to start again.

## [To-do list](./todo/)

Enter a task and press Enter or click **Add**. Check a task to complete it and uncheck it to reopen it. Use **Delete** to remove a task. **Undo last deletion** restores the most recently deleted task and its checkmark until you reload the page or delete another task.

Choose **All**, **Active** or **Completed** to filter the list. The progress count always covers all tasks. Undoing a deletion or adding a task from Completed switches to All so you can see the task.

Tasks and checkmarks are saved in this browser using `localStorage`. They stay on this device. If storage is unavailable, you can still use the list until you leave the page.

These projects are developed with AI assistance.
