# 📸 PhotoGridApp

Uma aplicação de câmara e galeria de fotografias desenvolvida em **React Native** com **Expo (SDK 58)**, projetada para funcionar diretamente através do **Expo Go**.

A aplicação permite capturar, importar, visualizar e gerir fotografias, mantendo os ficheiros guardados localmente no dispositivo.

---

## ✨ Funcionalidades

### 🔐 Gestão de Permissões
- Solicitação de acesso à câmara e à galeria no arranque da aplicação.
- Interface amigável para situações em que o utilizador não concede as permissões.

### 📷 Câmara Integrada
- Ecrã de câmara em ecrã inteiro.
- Controlo de zoom entre **1.0x e 5.0x**.
- Alternância entre a câmara frontal e traseira.
- Captura de fotografias diretamente na aplicação.

### 🖼️ Galeria de Fotografias
- Visualização de fotografias numa grelha de **3 colunas**.
- Importação de múltiplas fotografias a partir da galeria do telemóvel.
- Gestão das fotografias armazenadas.

### 🗑️ Remoção de Fotografias
- Botão de remoção ("X") em cada fotografia.
- Confirmação antes de apagar uma fotografia.

### 💾 Persistência Local
- Armazenamento das fotografias na pasta privada da aplicação, através do `expo-file-system`.
- Manutenção da lista de fotografias entre sessões, através do `AsyncStorage`.

> **Nota:** Devido a uma limitação do Expo Go no Android, as fotografias não são guardadas diretamente no rolo da câmara nativo do telemóvel. São armazenadas na pasta privada da aplicação.

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Descrição |
|---|---|
| React Native | Desenvolvimento da aplicação móvel |
| Expo SDK 58 | Plataforma de desenvolvimento |
| React Navigation | Navegação entre ecrãs (Native Stack) |
| Expo Camera | Acesso e controlo da câmara |
| Expo Image Picker | Seleção e importação de fotografias |
| Expo File System | Armazenamento local de ficheiros |
| AsyncStorage | Persistência de dados |
| React Native Community Slider | Controlo do zoom |

### 🔗 Documentação Oficial
- [React Native](https://reactnative.dev/)
- [Expo SDK](https://expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Expo Camera](https://docs.expo.dev/versions/latest/sdk/camera/)
- [Expo Image Picker](https://docs.expo.dev/versions/latest/sdk/imagepicker/)
- [Expo File System](https://docs.expo.dev/versions/latest/sdk/filesystem/)
- [Async Storage](https://react-native-async-storage.github.io/async-storage/)
- [React Native Community Slider](https://github.com/callstack/react-native-slider)

---

## 📂 Estrutura do Projeto

```text
PhotoGridApp/
│
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │
│   ├── constants/           # Constantes e configurações
│   │   └── theme.js         # Cores, espaçamentos e temas
│   │
│   ├── context/             # Gestão do estado global
│   │   └── PhotosContext.js # Contexto das fotografias
│   │
│   ├── hooks/               # Hooks personalizados
│   │
│   └── screens/             # Ecrãs da aplicação
│       ├── CameraScreen.js
│       ├── HomeScreen.js
│       └── PermissionsScreen.js
│
├── App.js                   # Entrada principal e navegação
├── app.json                 # Configuração do Expo
├── package.json             # Dependências do projeto
└── README.md                # Documentação do projeto
```

---

## 🚀 Como Executar o Projeto

### 💻 Pré-requisitos

Antes de começar, certifica-te de que tens:

1. **Node.js** instalado (recomenda-se a versão LTS compatível com o Expo SDK utilizado).
2. **Expo Go** instalado no telemóvel (Android ou iOS).
3. Computador e telemóvel ligados à mesma rede Wi-Fi.

### 📥 1. Clonar o Repositório

```bash
git clone https://github.com/Dongo-28/PhotoGridApp
```

Entrar na pasta do projeto:

```bash
cd PhotoGridApp
```

### 📦 2. Instalar as Dependências

```bash
npm install
```

### ▶️ 3. Iniciar a Aplicação

```bash
npx expo start
```

### 📱 4. Abrir no Telemóvel

Depois de iniciar o servidor, será apresentado um QR Code no terminal.

- **Android:** Abrir o Expo Go e selecionar a opção "Scan QR Code".
- **iOS:** Abrir a aplicação Câmara do telemóvel e apontar para o QR Code.

A aplicação será carregada diretamente no dispositivo.

---

## ⚠️ Resolução de Problemas Comuns

### 🔄 Erros de Metro ou Cache Antiga

Se a aplicação não atualizar corretamente ou apresentar erros inesperados, interrompe o servidor com `Ctrl + C` e executa:

```bash
npx expo start -c
```

Este comando limpa a cache do Metro Bundler.

### 📷 O QR Code Não Funciona

Verifica se o computador e o telemóvel estão ligados à mesma rede Wi-Fi.

Se a rede tiver isolamento de dispositivos (comum em redes escolares e empresariais), experimenta iniciar a aplicação através de um túnel:

```bash
npx expo start --tunnel
```

---

## 🏗️ Desenvolvimento do Projeto

Este projeto foi desenvolvido no âmbito da disciplina de **Programação para Dispositivos Móveis**, como projeto de avaliação.

Durante o desenvolvimento, foram implementadas e resolvidas várias questões técnicas:

- Gestão de permissões de acesso à câmara e à galeria.
- Reestruturação da navegação, substituindo o Expo Router por uma configuração baseada em `App.js`.
- Contorno de limitações relacionadas com o `expo-media-library` no Expo Go, através da utilização do `expo-file-system`.
- Implementação de estado global com React Context.
- Persistência de dados com AsyncStorage.
- Gestão e armazenamento local das fotografias.

---

## 🏁 Conclusão

O **PhotoGridApp** reúne funcionalidades essenciais de uma aplicação móvel de fotografia, permitindo capturar, importar, visualizar e gerir fotografias de forma simples.

O desenvolvimento permitiu consolidar conhecimentos em React Native, Expo, navegação, gestão de permissões, armazenamento local e persistência de dados.

A estrutura implementada constitui uma base sólida para futuras melhorias, como a introdução de animações, personalização visual, novas funcionalidades de edição e otimização da experiência do utilizador.

---

**Desenvolvido em React Native e Expo.** 🚀