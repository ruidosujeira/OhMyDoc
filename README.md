# OhMyDoc 💜

**Comunidade brasileira de programação — conteúdo, discussões e troca entre devs.**

Fórum/comunidade dev moderno, construído com **Next.js (App Router)**,
**React 19**, **TypeScript** e **Tailwind CSS**.

> Projeto de demonstração/UI. Os dados (tópicos, categorias, membros) são
> _mockados_ em [`lib/data.ts`](lib/data.ts).

## ✨ Destaques

- **Design moderno**: hero com grid decorativo, gradientes, _glassmorphism_ no
  header e micro-interações.
- **Dark mode** com `next-themes` (sem _flash_ na carga), tema escuro por padrão.
- **Totalmente responsivo** — mobile, tablet e desktop.
- **Seções**: categorias em cards, abas de _Recentes / Mais acessados_, sidebar
  com comunidade ao vivo, top contribuidores e tags em alta.
- **Acessível e semântico** (HTML correto, `aria-label`, foco visível).
- **Ícones** com `lucide-react`.

## 🚀 Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

Outros comandos:

```bash
npm run build   # build de produção
npm run start   # servir o build
```

## 🗂️ Estrutura

```
app/
  layout.tsx          # layout raiz + ThemeProvider + metadata
  page.tsx            # composição da home
  globals.css         # Tailwind + utilitários (.card, .btn-primary, .bg-grid…)
components/
  header.tsx          # navbar fixa com busca e menu mobile
  hero.tsx            # seção principal + estatísticas
  categories-section.tsx / category-card.tsx
  topics-section.tsx  # abas Recentes / Mais acessados (client)
  topic-row.tsx       # item de tópico
  sidebar.tsx         # online, top devs, tags, CTA
  footer.tsx          # links + ecossistema parceiro
  theme-provider.tsx / theme-toggle.tsx
  avatar.tsx / logo.tsx
lib/
  data.ts             # dados mockados + tipos
  format.ts           # helpers (números compactos, iniciais)
```

## 🎨 Tecnologias

| Camada    | Stack                          |
| --------- | ------------------------------ |
| Framework | Next.js 16 (App Router)        |
| UI        | React 19 + TypeScript          |
| Estilo    | Tailwind CSS 3                 |
| Ícones    | lucide-react                   |
| Tema      | next-themes                    |

## 📌 Próximos passos (ideias)

- Conectar a uma API/Discourse real no lugar dos mocks.
- Páginas de tópico, categoria e perfil.
- Busca funcional e autenticação.
