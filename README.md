# NexxaTech — Product Catalog

Mini Project Full Stack Web Development Batch 13 Day 30, dikembangkan dari Product Catalog pada Mini Project Day 26 menggunakan React, Vite, dan Tailwind CSS v4. Project ini berfokus pada pengembangan katalog produk, integrasi API, dan pengembangan antarmuka yang responsif secara bertahap.

## Features

- Product catalog dengan 12 produk dan 5 kategori.
- Reusable React components.
- Penggunaan Props dan list rendering dengan `map()`.
- Product detail dialog menggunakan `useState`, callback props, dan elemen HTML `dialog`.
- Responsive layout untuk desktop, tablet, dan mobile.
- Search, category filters, Cart, dan Login sebagai visual preview.

## Technologies

- React
- JavaScript (JSX)
- Vite
- Tailwind CSS v4
- HTML
- CSS

## Getting Started

### Prerequisites

- Node.js 20.19+ pada jalur 20.x atau Node.js 22.12+
- npm
- Visual Studio Code

### Installation

Install dependencies:

```powershell
npm.cmd ci
```

Run development server:

```powershell
npm.cmd run dev
```

Buka alamat localhost yang ditampilkan pada terminal.

### Production Build

```powershell
npm.cmd run build
```

## Project Structure

```text
public/
  images/
src/
  components/
  data/
    products.js
  App.jsx
  main.jsx
  index.css
.gitignore
index.html
package.json
package-lock.json
vite.config.js
README.md
```

| Directory / File       | Description                       |
| ---------------------- | --------------------------------- |
| `public/images/`       | Product images and brand assets   |
| `src/components/`      | Reusable React components         |
| `src/data/products.js` | Product data                      |
| `src/App.jsx`          | Main application component        |
| `src/main.jsx`         | React entry point                 |
| `src/index.css`        | Tailwind theme and custom styling |

## References

- [React — Passing Props to a Component](https://react.dev/learn/passing-props-to-a-component)
- [React — Rendering Lists](https://react.dev/learn/rendering-lists)
- [React — useState](https://react.dev/reference/react/useState)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs/installation/using-vite)
- [Vite Documentation](https://vite.dev/guide/)
