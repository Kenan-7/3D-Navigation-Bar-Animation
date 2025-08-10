const hamburger_menu = document.querySelector(".hamburger-menu");
const container = document.querySelector(".container");
const buttons = document.querySelectorAll(".btn");
const statNumbers = document.querySelectorAll(".stat-number");

// Toggle menu functionality
hamburger_menu.addEventListener("click", () => {
  container.classList.toggle("active");
  
  // Add click animation to hamburger
  hamburger_menu.style.transform = "scale(0.9)";
  setTimeout(() => {
    hamburger_menu.style.transform = "scale(1)";
  }, 150);
});

// Button click effects
buttons.forEach(button => {
  button.addEventListener("click", (e) => {
    // Create ripple effect
    const ripple = document.createElement("span");
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    ripple.classList.add("ripple");
    
    button.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
    
    // Add click animation
    button.style.transform = "scale(0.95)";
    setTimeout(() => {
      button.style.transform = "scale(1)";
    }, 150);
  });
});

// Animate stats when they come into view
const animateStats = () => {
  statNumbers.forEach(stat => {
    const target = parseInt(stat.textContent);
    const increment = target / 50;
    let current = 0;
    
    const updateStat = () => {
      if (current < target) {
        current += increment;
        stat.textContent = Math.ceil(current) + (stat.textContent.includes('+') ? '+' : '') + (stat.textContent.includes('%') ? '%' : '');
        requestAnimationFrame(updateStat);
      } else {
        stat.textContent = stat.textContent.replace(/\d+/, target);
      }
    };
    
    updateStat();
  });
};

// Trigger stats animation when menu is opened
hamburger_menu.addEventListener("click", () => {
  if (container.classList.contains("active")) {
    setTimeout(animateStats, 1000);
  }
});

// Smooth scroll for navigation links
document.querySelectorAll('.links a').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Add click effect
    link.style.transform = "scale(0.95)";
    setTimeout(() => {
      link.style.transform = "scale(1)";
    }, 150);
    
    // Close menu after clicking
    setTimeout(() => {
      container.classList.remove("active");
    }, 300);
  });
});

// Add parallax effect to background
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const parallax = document.querySelector('.container');
  const speed = scrolled * 0.5;
  
  if (parallax) {
    parallax.style.transform = `translateY(${speed}px)`;
  }
});

// Add hover sound effect (optional)
document.querySelectorAll('a, button').forEach(element => {
  element.addEventListener('mouseenter', () => {
    // You can add sound effects here if needed
    element.style.cursor = 'pointer';
  });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
  .btn {
    position: relative;
    overflow: hidden;
  }
  
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transform: scale(0);
    animation: ripple-animation 0.6s linear;
    pointer-events: none;
  }
  
  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Add loading animation
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && container.classList.contains('active')) {
    container.classList.remove('active');
  }
});

// Add touch gestures for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  const swipeThreshold = 50;
  const diff = touchStartX - touchEndX;
  
  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0 && container.classList.contains('active')) {
      // Swipe left - close menu
      container.classList.remove('active');
    } else if (diff < 0 && !container.classList.contains('active')) {
      // Swipe right - open menu
      container.classList.add('active');
    }
  }
}
