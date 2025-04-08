
# 🍽️ Exemplo1 — Clone do TudoGostoso com Angular

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)  
![Angular](https://img.shields.io/badge/Angular-18-red)  
![License](https://img.shields.io/badge/license-MIT-blue)

## 📋 Descrição

**Exemplo1** é uma aplicação Angular inspirada na plataforma [TudoGostoso](https://www.tudogostoso.com.br/), desenvolvida com foco em organização modular, componentes reutilizáveis e design responsivo. O projeto visa oferecer uma experiência agradável tanto visual quanto funcional, ideal para aprendizado e customização.

### ✅ Funcionalidades principais

- Carrossel de receitas em destaque usando Glider.js  
- Seções de receitas por categoria com ícones ilustrativos  
- Layout responsivo baseado em Bootstrap 5  
- Componentes de cabeçalho, rodapé e seções reutilizáveis  
- Organização limpa e escalável de arquivos  

## 🚀 Tecnologias utilizadas

- [Angular 18](https://angular.io/)
- [Bootstrap 5.3](https://getbootstrap.com/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [Glider.js](https://nickpiscitelli.github.io/Glider.js/)
- [TypeScript](https://www.typescriptlang.org/)
- [RxJS](https://rxjs.dev/)
- [Zone.js](https://github.com/angular/zone.js/)

## 🛠️ Como rodar o projeto localmente

```bash
# Clone o repositório
git clone https://gitlab.com/alanryan619/2j-ga-pw2-2025-receitas-alan.git
cd 2j-ga-pw2-2025-exemplo-angular1/exemplo1/

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
ng serve
```

> A aplicação será executada em `http://localhost:4200/` por padrão.

## 📂 Estrutura básica

```
.
├── angular.json
├── LICENSE
├── package.json
├── package-lock.json
├── public/
│   ├── assets/
│   │   ├── fonts/                # Arquivos de fontes
│   │   ├── icons/                # Ícones das categorias e marcas
│   │   └── images/               # Imagens de receitas e logotipos
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── README.md
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── tg-footer/        # Componente do rodapé
│   │   │   └── tg-header/        # Componente do cabeçalho
│   │   │       ├── tg-header-sub/
│   │   │       └── tg-header-top/
│   │   ├── pages/
│   │   │   └── home/
│   │   │       ├── components/
│   │   │       │   └── content/
│   │   │       └── home.component.*
│   │   ├── app.component.*
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── glider-js.d.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── tsconfig.app.json
├── tsconfig.json
└── tsconfig.spec.json
```

## ⚙️ Scripts disponíveis

- `ng serve`: Inicia o servidor de desenvolvimento  
- `ng build`: Compila o projeto para produção  
- `ng test`: Executa os testes unitários  

## 💡 Possíveis melhorias futuras

- Autenticação e login de usuários  
- Sistema de favoritos e avaliações  
- Página de detalhes das receitas  
- Responsividade otimizada para dispositivos móveis  
- Integração com backend (Firebase ou Node.js)

## 📄 Licença

Distribuído sob a licença [MIT](./LICENSE).

## 🤝 Contribuindo

Contribuições são muito bem-vindas! Sinta-se à vontade para abrir *issues*, enviar *pull requests* ou sugerir melhorias.

---