export default class ValidaCPF {
    constructor(cpfEnviado) {
        Object.defineProperty(this, 'cpfLimpo', {
            writable: false,
            enumerable: true,
            configurable: false,
            value: cpfEnviado.replace(/\D+/g, '')
        });
    }

    // Mudei para 'valida' para bater com o seu teste lá embaixo
    valida() {
        if (!this.cpfLimpo) return false;
        if (typeof this.cpfLimpo !== 'string') return false;
        if (this.cpfLimpo.length !== 11) return false;
        if (this.sequencia()) return false;

        // Precisamos gerar os dois dígitos
        const cpfParcial = this.cpfLimpo.slice(0, -2);
        const d1 = this.geraDigito(cpfParcial);
        const d2 = this.geraDigito(cpfParcial + d1);

        const novoCPF = cpfParcial + d1 + d2;
        return novoCPF === this.cpfLimpo;
    }

    sequencia() {
        return this.cpfLimpo.charAt(0).repeat(11) === this.cpfLimpo;
    }

    // Adicionei 'cpfASerCalculado' como parâmetro para a função ser reutilizável
    static geraDigito(cpfASerCalculado) {
        const cpfArray = Array.from(cpfASerCalculado);
        let regressivo = cpfArray.length + 1;

        const total = cpfArray.reduce((ac, val) => {
            ac += (regressivo * Number(val));
            regressivo--;
            return ac;
        }, 0);

        const digito = 11 - (total % 11);
        return digito > 9 ? '0' : String(digito);
    }

    geraNovoCpf() {
        const cpfSemDigitos = this.cpfLimpo.slice(0, -2);
        const digito1 = ValidaCPF.geraDigito(cpfSemDigitos);
        const digito2 = ValidaCPF.geraDigito(cpfSemDigitos + digito1);
        this.novoCPF = cpfSemDigitos + digito1 + digito2;
    }

}