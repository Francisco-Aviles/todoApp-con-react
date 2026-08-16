# 📝 Todo App con React

Aplicación de notas (CRUD completo) construida para aprender y practicar los fundamentos de React: componentes, estado, efectos, props y comunicación entre componentes.

<img width="1870" height="715" alt="Captura de pantalla 2026-08-16 123309" src="https://github.com/user-attachments/assets/785997c2-4e36-457a-88e9-eb7a1307ccab" />

## 🚀 Funcionalidades

- ✅ Crear notas
- ✏️ Editar notas existentes
- 🗑️ Eliminar notas
- ☑️ Marcar notas como completadas / pendientes
- 🔄 Persistencia de datos mediante una API REST simulada (json-server)

## 🎯 Conceptos de React que practiqué

Este es un proyecto de aprendizaje, así que documento explícitamente qué estaba practicando en cada parte:

- **`useState`** para manejar el estado local de cada componente (texto del formulario, lista de notas, nota en edición).
- **`useEffect`** para sincronizar el formulario cuando cambia la nota que se está editando, y para cargar los datos iniciales desde la API.
- **Componentes controlados**: el input del formulario vive completamente controlado por el estado de React.
- **Comunicación padre → hijo → padre**: los datos bajan por props, y los hijos "avisan" al padre mediante funciones callback (`onGuardarNota`, `onCancelarEdicion`), sin modificar el estado del padre directamente.
- **Elevar el estado (lifting state up)**: la nota que se está editando vive en el componente padre, no en el formulario, para que ambos (lista y formulario) puedan reaccionar a ella.
- **Consumo de una API REST** con `fetch`: operaciones GET, POST, PATCH y DELETE para un CRUD completo.
- **Renderizado de listas** con `.map()` y manejo correcto de `key`.

## 🛠️ Stack

- [React 19](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [json-server](https://github.com/typicode/json-server) — API REST simulada para desarrollo
- [lucide-react](https://lucide.dev/) — íconos

## ▶️ Cómo correrlo localmente

Clona el repositorio e instala las dependencias:

```bash
git clone https://github.com/Francisco-Aviles/todoApp-con-react.git
cd todoApp-con-react
npm install
```

Necesitas correr **dos procesos en paralelo**, en dos terminales distintas:

**Terminal 1 — API simulada (json-server):**
```bash
npx json-server db.json --port 3000
```

**Terminal 2 — servidor de desarrollo:**
```bash
npm run dev
```

Abre la URL que te muestre Vite en consola (por defecto `http://localhost:5173`).

## 📌 Estado del proyecto

Proyecto hecho con fines de aprendizaje, como parte de mi camino aprendiendo React desde cero. No está pensado como una app en producción, sino como una base para practicar los conceptos fundamentales antes de avanzar a temas más complejos (routing, manejo de estado global, TypeScript, etc.).

## 👤 Autor

**Francisco Avilés**
Desarrollador backend en formación, aprendiendo frontend con React.
