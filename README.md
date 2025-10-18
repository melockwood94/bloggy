# Rogue Array Blog

## About

Born from a desire to try making a simple blogging platform with a built-in content management system.

### Features

- Simplicity
- Article Tagging
- Article Searching by Title, Summary, Content, and Tags
- Markdown Article Editor
- OAuth Authentication for Admin Pages

### Built With

- ![Next JS](https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white)
- ![Bootstrap](https://img.shields.io/badge/bootstrap-%238511FA.svg?style=for-the-badge&logo=bootstrap&logoColor=white)
- ![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)

## Getting Started

1. Clone the repo
``` 
git clone https://bithub.com/melockwood94/bloggy
```
2. Install NPM pages
```
npm install
```
3. Build the databases
```
npx prisma migrate dev
npx @better-auth/cli migrate --config=./src/utils/auth/auth.ts
```
4. Copy the .env.example file and change the name to .env
5. Configure the OAuth environment variables to your requirements
6. Start the server
```
npm run dev
```

### Accessing the Admin Pages

The admin pages can be accessed by logging in at [http://localhost:3000/admin/login](http://localhost:3000/admin/login) and then navigating to [http://localhost:3000/admin](http://localhost:3000/admin). From here you can create and edit articles and tags.

## Roadmap

- [ ] Dockerize the application.
- [ ] Add functionality to upload images to the gallery and use uploaded images in articles.

## Screenshots

![Home Page](./documentation/images/home_page.png "Home Page")

![Article View](./documentation/images/article_view.png "Article View")

![Admin Console](./documentation/images/admin_console.png "Admin Console")

![Article Console](./documentation/images/article-console.png "Article Console")

![Article Editor](./documentation/images/article_editor.png "Article Editor")