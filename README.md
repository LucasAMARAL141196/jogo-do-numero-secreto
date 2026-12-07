<h1 align="center">🎯 Jogo do Número Secreto</h1>

<p align="center">
  Jogo de adivinhação em que o sistema escolhe um número aleatório e o jogador tenta descobri-lo, com dicas de "maior" ou "menor" e narração por voz.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Projeto-Acad%C3%AAmico-blue?style=for-the-badge" alt="Projeto acadêmico">
</p>

---

<p align="center">
  <a href="https://jogo-do-numero-secreto-iota-inky-36.vercel.app">🔗 <b>Acesse o projeto online</b></a>
</p>

## 📌 Sobre o projeto

O **Jogo do Número Secreto** foi um dos meus primeiros projetos em programação. A cada partida, o sistema sorteia um número entre **1 e 50**, e o jogador precisa descobrir qual é. A cada chute, o jogo diz se o número secreto é **maior** ou **menor**, e no final informa em quantas tentativas o jogador acertou.

Desenvolvi o projeto durante o curso de **Análise e Desenvolvimento de Sistemas (ADS)** para praticar **lógica de programação** e **manipulação do DOM** com JavaScript puro, sem frameworks.

## ✨ Funcionalidades

- 🎲 **Número secreto aleatório** a cada partida
- 🔍 **Dicas** informando se o número secreto é maior ou menor que o chute
- 🔢 **Contador de tentativas**, com mensagem no singular ou plural ("1 tentativa" / "3 tentativas")
- 🗣️ **Narração por voz** em português, usando a biblioteca ResponsiveVoice
- 🖼️ **Imagem que muda** quando o jogador acerta
- 🔄 **Botão "Novo jogo"**, liberado apenas depois do acerto
- ♻️ **Sem repetir números** entre partidas, até que todos os valores possíveis tenham sido usados

## ✅ Como jogar

1. O sistema sorteia um número secreto.
2. Digite seu palpite no campo e clique em **Chutar**.
3. O jogo diz se o número secreto é maior ou menor que o seu chute.
4. Continue tentando até acertar.
5. Ao acertar, veja quantas tentativas você precisou e clique em **Novo jogo** para jogar de novo.

## 🛠️ Tecnologias

- **HTML5**: estrutura da página
- **CSS3**: layout com Flexbox, gradientes e classes no padrão **BEM**
- **JavaScript**: lógica do jogo e manipulação do DOM
- **ResponsiveVoice**: biblioteca de síntese de voz
- **Google Fonts**: tipografia (Chakra Petch e Inter)

## 📂 Estrutura do projeto

```
jogo-do-numero-secreto/
├── img/
├── index.html
├── style.css
└── app.js
```

## 🚀 Como executar

Não é necessário instalar nada. A narração por voz precisa de conexão com a internet.

```bash
# 1. Clone o repositório
git clone https://github.com/LucasAMARAL141196/jogo-do-numero-secreto.git

# 2. Entre na pasta do projeto
cd jogo-do-numero-secreto
```

Depois, abra o arquivo `index.html` no navegador (clique duas vezes nele ou use a extensão *Live Server* do VS Code).

## 📚 Conceitos praticados

- Geração de números aleatórios com `Math.random()`
- Funções reutilizáveis e recursão (para evitar números repetidos)
- Arrays (`push`, `includes`) e variáveis de controle
- Estruturas condicionais e operador ternário
- Manipulação do DOM (`querySelector`, `innerHTML`, `setAttribute`, `removeAttribute`)
- Eventos com `onclick`
- Uso de uma biblioteca externa (ResponsiveVoice)
- Template strings

## 🔮 Próximos passos

- [x] Corrigir a mensagem inicial, que mostra "entre 1 e 10", enquanto o jogo sorteia de 1 a 50
- [x] Ajustar o limite do campo (`max="10"`) para o intervalo real do jogo
- [ ] Validar o chute (campo vazio e números fora do intervalo)
- [ ] Adicionar **níveis de dificuldade**
- [ ] Criar um **ranking** de menor número de tentativas
- [ ] Tornar o layout **responsivo** para celulares
- [ ] Melhorar o visual do projeto
- [ ] Publicar a versão online com GitHub Pages

## 👨‍💻 Autor

**Lucas Gilson Amaral Santos**
Estudante de Análise e Desenvolvimento de Sistemas (Cursando)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/lucas-amaral-08112b35a)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/LucasAMARAL141196)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:lucas.gilsonamaral@gmail.com)

---

<p align="center">Feito com 💙 e muito aprendizado durante a graduação.</p>
