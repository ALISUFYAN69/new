// document.addEventListener('DOMContentLoaded', () => {
//     const animationContainer = document.getElementById('animation-container');
//     const cardContainer = document.getElementById('card-container');
//     const initialMessage = document.getElementById('initial-message');
//     const nextButton = document.getElementById('next-button');
//     const firstCard = document.getElementById('first-card');
//     const secondCard = document.getElementById('second-card');
//     const targetDisplay = document.getElementById('target-display');
    
//     // --- IMPORTANT: Target Date Set Karen ---
//     // Example: Nov 16, 2025 ko 12:00:00 AM
//     const targetDate = new Date('November 16, 2025 00:00:00'); 
//     const targetTime = targetDate.getTime(); 

//     // Target date ko initial message mein dikhao
//     targetDisplay.textContent = targetDate.toLocaleString();


//     // Function to check time
//     function checkMidnight() {
//         const now = new Date().getTime();

//         if (now >= targetTime) {
//             // 1. Midnight Ho Gaya! Animation Shuru Karo
//             initialMessage.classList.add('hidden');
//             animationContainer.classList.remove('hidden');
//             cardContainer.classList.remove('hidden');

//             // Animation aur fireworks start karo
//             startCelebrationAnimation(); 

//             // Time check karna band kar do
//             clearInterval(timerInterval);

//         } else {
//             // Abhi time nahi hua, message dikhao
//             initialMessage.classList.remove('hidden');
//             cardContainer.classList.add('hidden');
//         }
//     }

//     // Har second check karo
//     const timerInterval = setInterval(checkMidnight, 1000); 

//     // --- Animation Logic (Basic Balloons) ---
//     function startCelebrationAnimation() {
//         // Simple Balloons ka logic
//         for (let i = 0; i < 15; i++) {
//             const balloon = document.createElement('div');
//             balloon.classList.add('balloon');
//            balloon.style.left = `${Math.random() * 100}vw`;
// balloon.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 50%)`;
// balloon.style.animationDelay = `${Math.random() * 5}s`;

//             animationContainer.appendChild(balloon);
//         }

//         // NOTE: Fireworks ke liye Canvas code ki zaroorat padegi.
//         // Agar aapko complex fireworks chahiye, to hum ek alag library/code use kar sakte hain.
//     }


//     // --- Next Button Logic ---
//     nextButton.addEventListener('click', () => {
//         // First Card ko chhupao (hide)
//         firstCard.classList.add('hidden');
        
//         // Second Card (Wishes Card) ko show karo
//         secondCard.classList.remove('hidden');
        
//         // Card ko ek chhota sa animation effect do
//         secondCard.style.transform = 'scale(1.05)';
//         setTimeout(() => {
//             secondCard.style.transform = 'scale(1)';
//         }, 100);
//     });

//     // Page load hote hi ek baar check karo
//     checkMidnight();
// });


document.addEventListener('DOMContentLoaded', () => {
    const animationContainer = document.getElementById('animation-container');
    const cardContainer = document.getElementById('card-container');
    const initialMessage = document.getElementById('initial-message');
    const nextButton = document.getElementById('next-button');
    const firstCard = document.getElementById('first-card');
    const secondCard = document.getElementById('second-card');
    const targetDisplay = document.getElementById('target-display');
    
    // Set target date
    const targetDate = new Date('November 16, 2025 00:00:00'); 
    const targetTime = targetDate.getTime(); 

    targetDisplay.textContent = targetDate.toLocaleString();

    function checkMidnight() {
        const now = new Date().getTime();

        // 👉 Run BEFORE 12 as well (remove restriction)
        if (now >= targetTime || now < targetTime) {
            initialMessage.classList.add('hidden');
            animationContainer.classList.remove('hidden');
            cardContainer.classList.remove('hidden');

            startCelebrationAnimation(); 
            clearInterval(timerInterval);
        } 
    }

    const timerInterval = setInterval(checkMidnight, 1000); 

    function startCelebrationAnimation() {
        for (let i = 0; i < 15; i++) {
            const balloon = document.createElement('div');
            balloon.classList.add('balloon');

            balloon.style.left = `${Math.random() * 100}vw`;
            balloon.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 50%)`;
            balloon.style.animationDelay = `${Math.random() * 5}s`;

            animationContainer.appendChild(balloon);
        }
    }

    nextButton.addEventListener('click', () => {
        firstCard.classList.add('hidden');
        secondCard.classList.remove('hidden');
        secondCard.style.transform = 'scale(1.05)';
        setTimeout(() => {
            secondCard.style.transform = 'scale(1)';
        }, 100);
    });

    checkMidnight();
});
