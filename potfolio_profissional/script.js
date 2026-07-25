const images = ['img1.png', 'pri1.png', 'poli.png', 'col.png', 'img11.png', 'img2.png', 'img3.png', 'lev.png', 'img8.png', 'img4.png', 'music.png', 'img7.png', 'img10.png'];
const imageBgColors = ['#ffa600', '#ffd000', '#ffcc00', '#6f5a2c', '#eefbff', '#ffa200', '#000000', '#ffc8c8', '#9ee5ff', '#0e0034', '#efb1ff', '#e7c9ff', '#323232'];

const projects = [
    ['Dietrich — Temperos e Produtos Naturais', 'Plataforma para comprar produtos naturais de alta qualidade de forma prática e confiável.', ['Figma', 'HTML/CSS', 'JavaScript', 'PHP', 'SQL/MySQL', 'Bootstrap', 'Visual Studio Code'], 'https://serene-axolotl-70cfd8.netlify.app/', 'Web'], 
    ['POLIBEE — Web', 'Plataforma em versão web para conectar apicultores e agricultores, facilitando o aluguel de colmeias.', ['Figma', 'HTML/CSS', 'JavaScript', 'GitHub', 'Bootstrap', 'Visual Studio Code'], 'https://www.figma.com/design/fQyx4gp9487n6qo4xvF6yj/POLIBEE?node-id=0-1&p=f&t=YkyuXIzmUFkl6Iin-0', 'Web'], 
    ['POLIBEE — Mobile', 'Plataforma em versão mobile para conectar apicultores e agricultores, facilitando o aluguel de colmeias.', ['Figma', 'Kotlin', 'Android Studio', 'MongoDB', 'GitHub'], 'https://www.figma.com/design/iqqhlXaE9Umvtz0JOLdCcj/PLATAFORMA?node-id=0-1&p=f&t=mFKSFYvspq1k5yXi-0', 'Mobile'], 
    ['Colmeia Inteligente com Arduino', 'Sistema para monitorar em tempo real a saúde das abelhas, exibindo temperatura e umidade.', ['C++', 'Arduino UNO', 'Display LCD', 'Sensor DHT11', 'MDF', 'Protoboard', 'Cabos', 'Resistor 10K', 'GitHub'], 'https://github.com/vitoriadietrich/Relatorio_Tecnico_Colmeia_Inteligente_Arduino', 'IoT'], 
    ['Watify', 'Aplicativo interativo que mostra em tempo real o quanto você está gastando de água, ajuda a economizar com alertas inteligentes e dicas práticas.', ['Figma', 'Canva'], 'https://www.figma.com/design/VfMFimFD5fzvsgje7BnElX/Projeto---IoT?node-id=0-1&p=f&t=MGFy93qyw0aJK59N-0', 'App'], 
    ['Jovem Germânico', 'Plataforma interativa de curiosidades e conteúdos sobre a cultura alemã.', ['HTML/CSS', 'JavaScript', 'Figma', 'Bootstrap', 'Visual Studio Code'], 'https://ephemeral-dieffenbachia-43b326.netlify.app/', 'Web'], 
    ['GameOn', 'Plataforma ativa para ficar por dentro de lançamentos e notícias de jogos.', ['Figma', 'JavaScript', 'HTML/CSS', 'SQL', 'Bootstrap', 'Visual Studio Code', 'GitHub'], 'https://github.com/vitoriadietrich/GameOn', 'Web'], 
    ['LevSong', 'Aplicativo para escutar louvores tranquilos, criando momentos de reflexão e paz com músicas selecionadas.', ['Figma', 'Android Studio', 'Kotlin', 'GitHub', 'Canva'], 'https://github.com/vitoriadietrich/LevSong', 'Mobile'], 
    ['Kito', 'Aplicativo de ensino de matemática com níveis progressivo, tornando o aprendizado divertido como um Duolingo da matemática.', ['Figma', 'Canva'], 'https://www.figma.com/design/6ewE0Cb01BHLhKoX0EnB0U/App-de-Matem%C3%A1tica?node-id=0-1&p=f&t=eVulQzz0K96drJI2-0', 'App'], 
    ['VersoVivo', 'Plataforma para descobrir e acompanhar batalhas de rap, com todas as informações de data, hora e local.', ['Figma', 'JavaScript', 'HTML/CSS', 'SQL/MySQL', 'GitHub', 'PHP', 'Bootstrap', 'Visual Studio Code'], 'https://ubiquitous-malasada-f8bffd.netlify.app/', 'Web'], 
    ['AstroSPACE — Mobile', 'Plataforma em versão mobile para escutar música e acompanhar artistas, com playlists e lançamentos.', ['Figma', 'Canva'], 'https://www.figma.com/design/IcJBlzqyxB42Hiwg1fP0C4/Playlist-Music?node-id=0-1&p=f&t=XVl0jiHnuaXsxJUZ-0', 'Mobile'], 
    ['AstroSPACE — Web', 'Plataforma em versão web para escutar música e acompanhar artistas, com playlists e novidades do cenário.', ['Figma', 'Canva'], 'https://www.figma.com/design/IcJBlzqyxB42Hiwg1fP0C4/Playlist-Music?node-id=114-1145&p=f&t=XVl0jiHnuaXsxJUZ-0', 'Web'], 
    ['JavaCoffee', 'Aplicativo que mostra opções de cafés para escolher, descobre sabores e participa de sorteios exclusivos.', ['Figma', 'Canva', 'Android Studio', 'Kotlin', 'GitHub'], 'https://github.com/vitoriadietrich/JavaCoffee', 'Mobile']
];

const track = document.querySelector('#project-track'); 
track.innerHTML = projects.map(([title, text, tech, url, type], i) => {
    const isWeb = type.toLowerCase() === 'web';
    const mockupClass = isWeb ? 'mockup-pc' : 'mockup-mobile';

    return `
    <article class="project-card">
        <span class="project-number">${String(i + 1).padStart(2, '0')}</span>
        <div class="project-preview ${mockupClass}">
            <div class="mockup-screen" style="background-color: ${imageBgColors[i]};">
                <img src="imagens/${images[i]}" alt="Imagem do projeto ${title}" class="img-miniatura">
            </div>
        </div>
        <div class="project-copy">
            <span class="project-type">${type.toUpperCase()}</span>
            <h3>${title}</h3>
            <p>${text}</p>
            <div class="tech">${tech.map(x => `<span>${x}</span>`).join('')}</div>
            <a class="project-link" href="${url}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();">Acesse o projeto ↗</a>
        </div>
    </article>`;
}).join('');

let active = 0; 
function update() { 
    const card = track.querySelector('.project-card'), gap = 22, step = card.getBoundingClientRect().width + gap, max = track.scrollWidth - track.parentElement.clientWidth; 
    track.style.transform = `translateX(-${Math.min(active * step, max)}px)`; 
    document.querySelector('#project-counter').textContent = `${String(active + 1).padStart(2, '0')} / ${projects.length}`; 
    document.querySelector('#progress-bar').style.width = `${(active + 1) / projects.length * 100}%`;
} 

document.querySelector('#next').onclick = () => { active = (active + 1) % projects.length; update(); }; 
document.querySelector('#previous').onclick = () => { active = (active - 1 + projects.length) % projects.length; update(); }; 
addEventListener('resize', update); 
update();

let startX = 0, startY = 0, dragging = false; 
track.addEventListener('pointerdown', event => { 
    dragging = true; 
    startX = event.clientX; 
    startY = event.clientY;
    track.style.transition = 'none'; 
}); 

track.addEventListener('pointerup', event => { 
    if (!dragging) return; 
    dragging = false; 
    track.style.transition = ''; 
    const distanceX = event.clientX - startX;
    const distanceY = event.clientY - startY;
    
    if (Math.abs(distanceX) > Math.abs(distanceY) && Math.abs(distanceX) > 5) {
        if (distanceX < -45) { 
            active = (active + 1) % projects.length; 
        } else if (distanceX > 45) { 
            active = (active - 1 + projects.length) % projects.length; 
        }
        update();
    }
}); 

track.addEventListener('pointercancel', () => { 
    dragging = false; 
    track.style.transition = ''; 
    update(); 
});

const reveal = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('visible')), { threshold: .16 }); 
document.querySelectorAll('.enter').forEach(x => reveal.observe(x)); 

const navs = document.querySelectorAll('.section-nav a'); 
const navObserver = new IntersectionObserver(es => es.forEach(e => { 
    if (e.isIntersecting) navs.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id)); 
}), { threshold: .55 }); 
document.querySelectorAll('.panel').forEach(x => navObserver.observe(x)); 

document.querySelector('.mobile-menu').onclick = () => document.querySelector('.header').classList.toggle('open');