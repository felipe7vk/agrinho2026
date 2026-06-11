// Função para mudar o texto dinamicamente na seção de dicas
function mostrarDica(tipo) {
    const textoDica = document.getElementById('texto-dica');
    const caixaDica = document.getElementById('caixa-dica');

    // Objeto com as informações de cada dica
    const dicas = {
        agua: "💧 Gotejamento Inteligente: Usar sensores que medem a umidade do solo evita o desperdício, jogando água direto na raiz da planta apenas quando necessário.",
        solo: "🌱 Rotação de Culturas: Alternar o que é plantado na terra (como intercalar soja e milho) evita o esgotamento dos nutrientes e reduz pragas naturalmente.",
        tech: "🛸 Drones no Campo: Voando sobre a plantação, os drones identificam exatamente quais áreas precisam de atenção, evitando o uso excessivo de adubo ou defensivos."
    };

    // Altera o texto baseado no botão clicado
    textoDica.innerText = dicas[tipo];

    // Efeito visual simples de "piscar" para mostrar que mudou
    caixaDica.style.opacity = 0;
    setTimeout(() => {
        caixaDica.style.opacity = 1;
    }, 150);
}