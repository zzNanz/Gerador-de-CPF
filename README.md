# Gerador e Validador de CPF 💳

Uma aplicação simples e eficiente feita com **JavaScript puro** para gerar números de CPF válidos e verificar a autenticidade de CPFs existentes através do cálculo dos dígitos verificadores.

## 🚀 Funcionalidades
- **Geração Aleatória:** Cria um CPF válido respeitando as regras da Receita Federal.
- **Validação em Tempo Real:** Verifica se o CPF digitado é matematicamente válido.
- **Formatação Automática:** Aplica a máscara (000.000.000-00) enquanto o usuário digita.

## 🛠️ Tecnologias
- **HTML5** (Estrutura)
- **CSS3** (Estilização com Flexbox/Grid)
- **JavaScript (ES6+)** (Lógica de validação e manipulação de Strings)

## 🧠 Como funciona a lógica?
O projeto utiliza o algoritmo de validação de CPF que consiste em:
1. Multiplicar os 9 primeiros dígitos por uma sequência decrescente de 10 a 2.
2. Calcular o resto da divisão por 11 para encontrar o primeiro dígito verificador.
3. Repetir o processo para o segundo dígito usando uma sequência de 11 a 2.
4. Ignorar CPFs com todos os dígitos iguais (ex: 111.111.111-11), que são considerados inválidos pelo sistema.

## 📦 Como rodar o projeto
Não é necessário instalar dependências. Basta clonar o repositório e abrir o `index.html`:
```bash
git clone [https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git](https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git)