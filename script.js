const quotes = [
    { 
        text: "Anh tin em làm được! 💪", 
        image: "images/1.jpg" 
    },
    { 
        text: "Thi xong là được nghỉ rồi đó, cố lên! 🎄", 
        image: "images/2.jpg" 
    },
    { 
        text: "Không cần phải hoàn hảo, chỉ cần cố gắng hết sức.", 
        image: "images/3.jpg" 
    },
    { 
        text: "Mọi nỗ lực của em sẽ được đền đáp xứng đáng.", 
        image: "images/4.jpg" 
    },
    { 
        text: "Bình tĩnh, tự tin, chiến thắng! 🏆", 
        image: "images/5.jpg" 
    },
    { 
        text: "Giáng sinh này sẽ ấm áp hơn nếu em hoàn thành tốt kỳ thi.", 
        image: "images/6.jpg" 
    },
    { 
        text: "Đừng bỏ cuộc, đích đến đang ở rất gần rồi.", 
        image: "images/7.jpg" 
    },
    { 
        text: "Hít thở sâu và làm bài thật tốt nhé!", 
        image: "images/8.jpg" 
    },
    { 
        text: "Kiến thức đã nạp đủ, giờ là lúc tỏa sáng ✨", 
        image: "images/9.jpg" 
    },
    { 
        text: "Chúc em có một kỳ thi thật suôn sẻ và may mắn 🍀", 
        image: "images/10.jpg" 
    }
];

const jar = document.getElementById('jar');
const modal = document.getElementById('message-modal');
const motivationText = document.getElementById('motivation-text');
const motivationImage = document.getElementById('motivation-image');
const closeBtn = document.querySelector('.close-btn');

function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
}

jar.addEventListener('click', () => {
    // Add a shake animation class
    jar.querySelector('.jar').style.animation = 'shake 0.5s ease';
    
    setTimeout(() => {
        const quote = getRandomQuote();
        motivationText.textContent = quote.text;
        
        if (quote.image) {
            motivationImage.src = quote.image;
            motivationImage.style.display = 'block';
        } else {
            motivationImage.style.display = 'none';
        }

        modal.classList.remove('hidden');
        jar.querySelector('.jar').style.animation = ''; // Reset animation
    }, 300);
});

closeBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.add('hidden');
    }
});

// Add shake keyframes dynamically
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes shake {
    0% { transform: rotate(0deg); }
    25% { transform: rotate(5deg); }
    50% { transform: rotate(0deg); }
    75% { transform: rotate(-5deg); }
    100% { transform: rotate(0deg); }
}`;
document.head.appendChild(styleSheet);
