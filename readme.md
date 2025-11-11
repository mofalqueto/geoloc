🗺️ GEOLOC — Aplicativo de Geolocalização com React Native e Expo
📱 Descrição

Aplicativo desenvolvido em React Native (com Expo) para demonstração prática de geolocalização, geocodificação, mapas interativos e cadastro de usuários.

O projeto permite que o usuário digite um nome e um endereço, que são automaticamente convertidos em coordenadas (latitude e longitude), exibindo o ponto correspondente no mapa.
Vários cadastros podem ser feitos, gerando múltiplos marcadores (pins) com seus respectivos nomes e endereços.

🧩 Funcionalidades Principais
Funcionalidade	Descrição
📍 Cadastro de usuário	O usuário insere nome e endereço.
🌎 Geocodificação	O endereço é convertido em coordenadas via expo-location.
🗺️ Mapa interativo	Mostra todos os usuários cadastrados com pins personalizados.
👥 Vários marcadores	Cada novo cadastro adiciona um novo marcador ao mapa.
📋 Lista de cadastros	Exibe nome, endereço e coordenadas de cada usuário.
🎨 Interface estilizada	Botão customizado e cartões translúcidos para lista.
⚠️ Validações	Impede envio de campos vazios e endereços inválidos.
⚙️ Tecnologias Utilizadas
Tecnologia	Função
React Native / Expo	Estrutura principal do app mobile
React Navigation	Navegação entre telas
expo-location	Obter localização e geocodificar endereços
react-native-maps	Exibição de mapa e marcadores
🗂️ Estrutura do Projeto
geoloc/
├── App.js
├── package.json
└── src/
    ├── routes.js
    ├── hooks/
    │   └── useLocation.js
    └── pages/
        ├── Main.js
        ├── Localizar.js      ← Tela de cadastro + mapa + lista
        ├── Maps.js

🚀 Como Executar o Projeto
1️⃣ Instalar dependências
npm install

2️⃣ Instalar as bibliotecas Expo necessárias
expo install expo-location react-native-maps
npm install @react-navigation/native @react-navigation/stack react-native-screens react-native-safe-area-context

3️⃣ Iniciar o projeto
npx expo start

4️⃣ Testar no celular

Abra o aplicativo Expo Go e escaneie o QR Code exibido no terminal.

🧠 Estrutura Lógica do App

Localizar.js
→ Tela principal. Possui o formulário de nome e endereço.
→ Usa Location.geocodeAsync() para converter o endereço.
→ Armazena os cadastros em um array com useState.
→ Renderiza um mapa (MapView) com um <Marker> para cada cadastro.
→ Mostra uma lista com todos os usuários cadastrados.

useLocation.js
→ Hook customizado que solicita permissão de localização e retorna as coordenadas atuais do dispositivo.


🎨 Design e Estilo

Cores principais:

Vinho escuro: #743838ff

Vinho médio: #945858ff

Preto: #222

Branco: #fff

Botão personalizado:
TouchableOpacity com sombra, tipografia em caixa alta e cor sólida.

Lista translúcida:
Cards com rgba(255,255,255,0.1) e bordas arredondadas.



Toque em Cadastrar e Localizar.

O app converte o endereço em coordenadas e exibe um pin no mapa.

Faça outro cadastro e veja os dois marcadores no mapa.

Veja abaixo a lista com nome, endereço e coordenadas.


👩‍💻 Autoria

Desenvolvido por: Mônica (Mô 💜)
Disciplina: Programação para Dispositivos Móveis
Curso: Desenvolvimento de Software Multiplataforma — FATEC Franca
Ano: 2025

🏁 Licença

Projeto acadêmico sem fins comerciais.
Código aberto para fins de estudo.