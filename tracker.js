const container = document.getElementById('sakuraContainer');

for (let i = 0; i < 20; i++) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    
    petal.style.left = Math.random() * 100 + '%';
    petal.style.width = (Math.random() * 6 + 10) + 'px';
    petal.style.height = (Math.random() * 6 + 12) + 'px';
    petal.style.animationDuration = (Math.random() * 5 + 5) + 's';
    petal.style.animationDelay = (Math.random() * 5) + 's';
    
    container.appendChild(petal);
}