
gsap.registerPlugin(ScrollTrigger);

// Barra de progreso
gsap.to("#progressBar", {
    width: "100%",
    scrollTrigger: { scrub: 0.5 }
});

// Animación Hero
gsap.from("#hero h1", { opacity: 0, y: 100, duration: 1.5, ease: "power4.out" });

// Contadores KPI
document.querySelectorAll(".kpi-number").forEach(num => {
    let target = parseInt(num.getAttribute("data-target"));
    gsap.to(num, {
        innerText: target,
        duration: 2,
        snap: { innerText: 1 },
        scrollTrigger: num,
        onUpdate: function() {
            num.innerHTML = "+" + Math.ceil(num.innerText) + "%";
        }
    });
});

// Secciones Pinneadas (Preguntas Críticas)
let panels = gsap.utils.toArray(".panel");
gsap.to(panels, {
    opacity: 1,
    stagger: 0.5,
    scrollTrigger: {
        trigger: "#critical-questions",
        start: "top top",
        end: "+=2000",
        pin: true,
        scrub: true
    }
});

// Chart.js
const ctx = document.getElementById('strategyChart');
new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Ventas Tradicionales', 'Venta Omnicanal', 'Servicios Valor Agregado'],
        datasets: [{
            label: 'Potencial de Crecimiento (MM USD)',
            data: [120, 190, 85],
            backgroundColor: '#00d4ff'
        }]
    },
    options: {
        responsive: true,
        plugins: { legend: { labels: { color: 'white' } } },
        scales: { y: { ticks: { color: 'white' } }, x: { ticks: { color: 'white' } } }
    }
});
