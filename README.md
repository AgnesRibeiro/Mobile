# 📚 Senac Biblioteca Digital - Sistema de Usuários
Sistema completo de gerenciamento de usuários para biblioteca com backend e mobile.

# 📱 MOBILE (React Native + Expo)
Comandos de Instalação (Mobile):

 Navegar para o repositório do mobile
 
cd /workspaces/Mobile/mobile-crud

 Instalar todas as dependências

npm install

 Instalar dependências específicas:

npx expo install @react-navigation/native @react-navigation/native-stack 

npx expo install react-native-screens react-native-safe-area-context

npx expo install @react-native-async-storage/async-storage

# 🚀 PASSO A PASSO - EXECUTAR TUDO

2. MOBILE

Terminal executar: 

cd /workspaces/Mobile/mobile-crud

npx expo start --tunnel

 Escanear QR Code com Expo Go no celular

# 📞 SUPORTE RÁPIDO
Comandos de Emergência:

 Reinstalar tudo (mobile)

cd /workspaces/Mobile/mobile-crud

rm -rf node_modules package-lock.json

npm install

 Limpar cache Expo

npx expo start -c

# 🛠️ SOLUÇÃO DE PROBLEMAS COMUNS
Erro: "Module not found"

 No mobile OU backend:

npm install

 ou

npm ci

Erro: "Port already in use"
 No backend, mude a porta no server.js
const PORT = 3002; # ou 3003, 3004...

Erro no Expo: "Unable to resolve module"
cd /workspaces/Mobile/mobile-crud
npx expo start -c  # Limpa cache

Erro: "Network request failed" (iOS)
Use 127.0.0.1 em vez de localhost
