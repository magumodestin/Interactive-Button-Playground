function showSimpleAlert() {
            alert('Hello! This is a simple alert message!');
        }

        function showCustomAlert() {
            let name = prompt('What is your name?');
            if (name) {
                alert(`Nice to meet you, ${name}!`);
            }
        }

        function showConfirmDialog() {
            let result = confirm('Do you like this button tutorial?');
            if (result) {
                alert('Great! Happy to help! 🎉');
            } else {
                alert('Oh no! Let me know how I can improve!');
            }
        }

        // ============= SECTION 2: Text Manipulation =============
        function changeText() {
            let newText = prompt('Enter new text to display:');
            if (newText) {
                document.getElementById('textDisplay').innerHTML = newText;
            }
        }

        function resetText() {
            document.getElementById('textDisplay').innerHTML = 'This text will change when you click the buttons above!';
        }

        // ============= SECTION 3: Counter =============
        let counter = 0;
        
        function incrementCounter() {
            counter++;
            updateCounter();
        }
        
        function decrementCounter() {
            counter--;
            updateCounter();
        }
        
        function resetCounter() {
            counter = 0;
            updateCounter();
        }
        
        function updateCounter() {
            document.getElementById('counter').innerHTML = counter;
            
            // Change color based on value
            if (counter > 0) {
                document.getElementById('counter').style.color = 'green';
            } else if (counter < 0) {
                document.getElementById('counter').style.color = 'red';
            } else {
                document.getElementById('counter').style.color = 'black';
            }
        }

        // ============= SECTION 4: Toggle Features =============
        function toggleDarkMode() {
            let body = document.getElementById('mainBody');
            body.classList.toggle('dark-mode');
            
            // Update button text based on mode
            let button = event.target;
            if (body.classList.contains('dark-mode')) {
                button.innerHTML = '☀️ Light Mode';
            } else {
                button.innerHTML = '🌓 Dark Mode';
            }
        }

        function toggleVisibility() {
            let hiddenDiv = document.getElementById('hiddenContent');
            if (hiddenDiv.style.display === 'none') {
                hiddenDiv.style.display = 'block';
            } else {
                hiddenDiv.style.display = 'none';
            }
        }

        function toggleColors() {
            let randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
            document.querySelector('.container').style.backgroundColor = randomColor;
        }

        // ============= SECTION 5: To-Do List =============
        let todoItems = [];

        function addTodo() {
            let input = document.getElementById('todoInput');
            let task = input.value.trim();
            
            if (task) {
                todoItems.push(task);
                updateTodoList();
                input.value = '';
            } else {
                alert('Please enter a task!');
            }
        }

        function removeTodo(index) {
            todoItems.splice(index, 1);
            updateTodoList();
        }

        function clearAllTodos() {
            if (confirm('Are you sure you want to clear all tasks?')) {
                todoItems = [];
                updateTodoList();
            }
        }

        function updateTodoList() {
            let list = document.getElementById('todoList');
            list.innerHTML = '';
            
            if (todoItems.length === 0) {
                list.innerHTML = 'No tasks yet. Add some tasks above!';
            } else {
                todoItems.forEach((item, index) => {
                    let div = document.createElement('div');
                    div.className = 'todo-item';
                    div.innerHTML = `
                        <span>${item}</span>
                        <button onclick="removeTodo(${index})" style="background-color: #f44336;">Remove</button>
                    `;
                    list.appendChild(div);
                });
            }
        }

        // ============= SECTION 6: Navigation & External =============
        function goToGoogle() {
            if (confirm('Open Google in a new tab?')) {
                window.open('https://www.google.com', '_blank');
            }
        }

        function showCurrentTime() {
            let now = new Date();
            let timeString = now.toLocaleTimeString();
            let dateString = now.toLocaleDateString();
            alert(`Current time: ${timeString}\nCurrent date: ${dateString}`);
        }

        function showRandomQuote() {
            let quotes = [
                "The best way to predict the future is to create it. - Peter Drucker",
                "Life is what happens when you're busy making other plans. - John Lennon",
                "The only way to do great work is to love what you do. - Steve Jobs",
                "Success is not final, failure is not fatal. - Winston Churchill",
                "Believe you can and you're halfway there. - Theodore Roosevelt"
            ];
            
            let randomIndex = Math.floor(Math.random() * quotes.length);
            document.getElementById('quoteDisplay').innerHTML = `"${quotes[randomIndex]}"`;
        }

        // ============= SECTION 7: Event Listener Example =============
        let clickCount = 0;
        
        document.getElementById('eventListenerBtn').addEventListener('click', function() {
            clickCount++;
            document.getElementById('eventListenerOutput').innerHTML = `Click count: ${clickCount}`;
            
            // Change button text after 3 clicks
            if (clickCount === 3) {
                this.innerHTML = 'You clicked me 3 times! 🎉';
            } else if (clickCount === 5) {
                this.innerHTML = 'Wow! 5 times! 🌟';
            }
        });

        // Add double-click event listener
        document.getElementById('eventListenerBtn').addEventListener('dblclick', function() {
            alert('Double-click detected!');
        });

        // ============= Initialize some default values =============
        // Add some default todo items
        todoItems.push('Learn HTML', 'Master CSS', 'Build something awesome');
        updateTodoList();

        // Log to console when page loads
        console.log('Page loaded! All buttons are ready to use.');