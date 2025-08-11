class Parquimetro {
    constructor() {
        this.valorPor15Min = 1.00; // R$1,00 = 15 minutos
        this.valorInserido = 0;
        this.tempo = 0;
        this.troco = 0;
    }

    calcularTempo(valor) {
        this.valorInserido = parseFloat(valor);
        
        // Calcula quantos períodos de 15 minutos podem ser comprados
        const periodosDe15Min = Math.floor(this.valorInserido / this.valorPor15Min);
        this.tempo = periodosDe15Min * 15;
        
        // Calcula o troco (valor que não deu para um período completo)
        this.troco = this.valorInserido % this.valorPor15Min;
        
        // Arredonda trocos muito pequenos
        if (this.troco < 0.05) this.troco = 0;
        
        return {
            tempo: this.tempo,
            troco: parseFloat(this.troco.toFixed(2))
        };
    }

    formatarTempo(minutos) {
        const horas = Math.floor(minutos / 60);
        const mins = minutos % 60;
        return `${horas.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
    }


    reiniciar() {
        this.valorInserido = 0;
        this.tempo = 0;
        this.troco = 0;
    }
}

// Instância do parquímetro
const parquimetro = new Parquimetro();

// Elementos da interface
const valorInseridoInput = document.getElementById('valor-inserido');
const btnCalcular = document.getElementById('btn-calcular');
const btnReiniciar = document.getElementById('btn-reiniciar');
const tempoDisplay = document.getElementById('tempo-display');
const valorDisplay = document.getElementById('valor-display');
const trocoDisplay = document.getElementById('troco-display');

// Evento de cálculo
btnCalcular.addEventListener('click', () => {
    if (valorInseridoInput.value && parseFloat(valorInseridoInput.value) > 0) {
        const resultado = parquimetro.calcularTempo(valorInseridoInput.value);
        
        tempoDisplay.textContent = `Tempo: ${parquimetro.formatarTempo(resultado.tempo)}`;
        valorDisplay.textContent = `Valor: R$ ${parseFloat(valorInseridoInput.value).toFixed(2)}`;
        trocoDisplay.textContent = `Troco: R$ ${resultado.troco}`;
    } else {
        alert('Por favor, insira um valor válido maior que zero.');
    }
});

// Evento de reinício
btnReiniciar.addEventListener('click', () => {
    parquimetro.reiniciar();
    valorInseridoInput.value = '';
    tempoDisplay.textContent = 'Tempo: 00:00';
    valorDisplay.textContent = 'Valor: R$ 0,00';
    trocoDisplay.textContent = 'Troco: R$ 0,00';
});

// Permitir apenas números e ponto decimal no input
valorInseridoInput.addEventListener('keypress', (e) => {
    // Permitir tecla Enter para calcular
    if (e.key === 'Enter') {
        btnCalcular.click();
        return;
    }
    
    // Permitir: números (0-9), ponto decimal (.) e teclas de controle (backspace, delete, etc.)
    if (isNaN(parseInt(e.key)) && e.key !== '.' && 
        !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.key)) {
        e.preventDefault();
    }
    
    // Permitir apenas um ponto decimal
    if (e.key === '.' && valorInseridoInput.value.includes('.')) {
        e.preventDefault();
    }
});

// Validação adicional para colar valores
valorInseridoInput.addEventListener('paste', (e) => {
    const pasteData = e.clipboardData.getData('text/plain');
    if (!/^\d*\.?\d*$/.test(pasteData)) {
        e.preventDefault();
    }
});