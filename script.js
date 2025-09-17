// Xixi's Joke Bot - JavaScript

class XixiJokeBot {
    constructor() {
        this.jokeCount = parseInt(localStorage.getItem('xixiJokeCount')) || 0;
        this.jokes = {
            cat: [
                "Why don't cats play poker in the jungle? Too many cheetahs! 🐱",
                "What do you call a cat that works for the Red Cross? A first-aid kit! 😹",
                "Why was the cat sitting on a photocopier? Because it wanted to make some paw prints! 🐾"
            ],
            food: [
                "Why did the tomato turn red? Because it saw the salad dressing! 🍅",
                "What do you call a fake noodle? An impasta! 🍝",
                "Why don't eggs tell jokes? They'd crack each other up! 🥚"
            ],
            tech: [
                "Why do programmers prefer dark mode? Because light attracts bugs! 💻",
                "How many programmers does it take to change a light bulb? None, that's a hardware problem! 🔧",
                "Why do Java developers wear glasses? Because they can't C#! 👓"
            ],
            xixi: [
                "What's xixi's favorite type of music? Purr-cussion! 🥁",
                "Why is xixi so good at hide and seek? Because she's always feline sneaky! 😸",
                "What does xixi say when she's confused? 'I'm paws-itively puzzled!' 🤔"
            ],
            love: [
                "Why did xixi fall in love with the computer? It had a great byte! 💖",
                "What's xixi's favorite love song? 'You've Got to Be Kitten Me!' 💕",
                "How does xixi show affection? With purr-fect cuddles! 🤗"
            ],
            work: [
                "Why doesn't xixi like working overtime? She prefers cat naps! 😴",
                "What's xixi's dream job? Professional treat tester! 🍪",
                "Why is xixi the best employee? She always lands on her feet! 🐾"
            ],
            random: [
                "What do you call a cat that can do magic? A purr-former! ✨",
                "Why don't cats make good comedians? Their jokes are too whisker-y! 😹",
                "What's a cat's favorite TV show? The evening mews! 📺",
                "Why did xixi bring a ladder to work? She heard the job had great perks! 🪜",
                "What's xixi's favorite dance? The cat-cha! 💃"
            ]
        };
        
        this.initializeElements();
        this.attachEventListeners();
        this.updateJokeCounter();
    }

    initializeElements() {
        this.catContainer = document.getElementById('catContainer');
        this.chatOverlay = document.getElementById('chatOverlay');
        this.closeBtn = document.getElementById('closeBtn');
        this.chatMessages = document.getElementById('chatMessages');
        this.chatInput = document.getElementById('chatInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.jokeCountDisplay = document.getElementById('jokeCount');
    }

    attachEventListeners() {
        this.catContainer.addEventListener('click', () => this.openChat());
        this.closeBtn.addEventListener('click', () => this.closeChat());
        this.chatOverlay.addEventListener('click', (e) => {
            if (e.target === this.chatOverlay) this.closeChat();
        });
        
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
    }

    openChat() {
        this.chatOverlay.style.display = 'flex';
        this.chatInput.focus();
    }

    closeChat() {
        this.chatOverlay.style.display = 'none';
    }

    sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message) {
            this.addBotMessage("Give me a topic for a joke! 😺");
            return;
        }

        this.addUserMessage(message);
        this.chatInput.value = '';
        
        setTimeout(() => {
            const jokeData = this.generateJoke(message);
            
            if (jokeData.setup) {
                // First show the setup
                this.addBotMessage(jokeData.setup);
                
                // Then show the punchline after a delay
                setTimeout(() => {
                    this.addBotMessage(jokeData.punchline);
                    this.incrementJokeCounter();
                    this.showHeartAnimation();
                }, 2000);
            } else {
                // Single joke delivery
                this.addBotMessage(jokeData.punchline);
                this.incrementJokeCounter();
                this.showHeartAnimation();
            }
        }, 500);
    }

    addUserMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user-message';
        messageDiv.textContent = message;
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    addBotMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot-message';
        messageDiv.textContent = `xixi's bot: ${message}`;
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    generateJoke(topic) {
        const lowerTopic = topic.toLowerCase();
        let selectedJokes = this.jokes.random;

        for (const [category, jokes] of Object.entries(this.jokes)) {
            if (category !== 'random' && lowerTopic.includes(category)) {
                selectedJokes = jokes;
                break;
            }
        }

        if (lowerTopic.includes('joke') || lowerTopic.includes('funny')) {
            selectedJokes = this.jokes.random;
        }

        const randomJoke = selectedJokes[Math.floor(Math.random() * selectedJokes.length)];
        
        // Split joke into setup and punchline if it has a question mark or setup pattern
        if (randomJoke.includes('?')) {
            const parts = randomJoke.split('?');
            return {
                setup: parts[0] + '?',
                punchline: parts[1].trim()
            };
        } else if (randomJoke.includes('Why')) {
            const parts = randomJoke.split(/[.!]/);
            if (parts.length > 1) {
                return {
                    setup: parts[0] + '.',
                    punchline: parts.slice(1).join('.').trim()
                };
            }
        }
        
        // If no clear split pattern, return as single punchline
        return {
            setup: null,
            punchline: randomJoke
        };
    }

    incrementJokeCounter() {
        this.jokeCount++;
        localStorage.setItem('xixiJokeCount', this.jokeCount.toString());
        this.updateJokeCounter();
    }

    updateJokeCounter() {
        this.jokeCountDisplay.textContent = `Jokes Told: ${this.jokeCount} 💗`;
    }

    showHeartAnimation() {
        const heart = document.createElement('div');
        heart.className = 'heart-animation';
        heart.textContent = '💗 +1';
        
        const rect = this.catContainer.getBoundingClientRect();
        heart.style.left = `${rect.left + rect.width / 2}px`;
        heart.style.top = `${rect.top}px`;
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 2000);
    }
}

// Initialize the joke bot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new XixiJokeBot();
});