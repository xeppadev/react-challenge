# Tenpo Challenge - React + TypeScript + Vite

Proyecto desarrollado con **Vite + React + TypeScript** siguiendo principios de arquitectura escalable y mejores prácticas de desarrollo frontend.

## 🚀 Características Principales

### ✅ Arquitectura Escalable

- **Estructura modular por features**: Organización clara entre módulos (`features/`) y recursos compartidos (`shared/`)
- **Separación de rutas**: Rutas públicas y privadas con protección de autenticación
- **Context Pattern**: Manejo global de autenticación con React Context + Zustand
- **Servicios API**: Configuración centralizada de Axios con interceptores automáticos

### ✅ Funcionalidad Implementada

- **Login simulado**: Autenticación fake con validación y manejo de errores
- **Dashboard optimizado**: Lista paginada de usuarios con búsqueda en tiempo real
- **Navegación protegida**: Rutas privadas que requieren autenticación
- **Logout funcional**: Limpieza completa de sesión y redirección
- **Responsive design**: Interfaz adaptada a diferentes tamaños de pantalla

### ✅ Tecnologías y Librerías

- **⚡ Vite**: Build tool ultra-rápido (v7)
- **⚛️ React 19**: Última versión con hooks modernos
- **📘 TypeScript**: Tipado estático para mayor robustez
- **🎨 TailwindCSS v4**: Estilos utilitarios modernos
- **🧩 shadcn/ui**: Componentes UI profesionales
- **🌐 React Router v7**: Navegación declarativa
- **📡 Axios**: Cliente HTTP con interceptores
- **🔄 Zustand v5**: Estado global ligero y eficiente
- **🔍 React Query v5**: Gestión de estado del servidor

## 📁 Estructura del Proyecto

```
src/
├── app/                    # Configuración principal de la app
│   ├── AppRouter.tsx      # Configuración de rutas
│   ├── PrivateRoutes.tsx  # Rutas protegidas
│   └── PublicRoutes.tsx   # Rutas públicas
├── features/              # Módulos por funcionalidad
│   ├── auth/             # Módulo de autenticación
│   │   ├── LoginPage.tsx
│   │   ├── auth.service.ts
│   │   └── index.ts
│   └── home/             # Módulo del dashboard
│       ├── components/   # Componentes específicos del módulo
│       │   ├── LoadingSkeleton.tsx
│       │   ├── Pagination.tsx
│       │   ├── SearchBar.tsx
│       │   ├── UserCard.tsx
│       │   └── UserList.tsx
│       ├── hooks/        # Hooks específicos del módulo
│       │   ├── useUsers.ts
│       │   └── index.ts
│       ├── screens/      # Pantallas del módulo
│       │   └── HomePage.tsx
│       ├── services/     # Servicios específicos del módulo
│       │   └── user.service.ts
│       └── index.ts
├── shared/               # Recursos compartidos
│   ├── components/       # Componentes reutilizables
│   │   ├── Layout.tsx
│   │   ├── Loading.tsx
│   │   ├── ui/          # Componentes UI (shadcn/ui)
│   │   │   ├── avatar.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── form.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   └── separator.tsx
│   │   └── index.ts
│   ├── contexts/         # Contexts de React
│   │   └── auth.context.tsx
│   ├── hooks/           # Hooks personalizados
│   │   ├── useAuth.ts
│   │   ├── useSearchParams.ts
│   │   └── index.ts
│   ├── services/        # Servicios API
│   │   └── api-client.ts
│   ├── stores/          # Stores de Zustand
│   │   └── auth.store.ts
│   ├── types/           # Tipos TypeScript
│   │   ├── auth.ts
│   │   ├── common.ts
│   │   ├── home.ts
│   │   ├── user.ts
│   │   └── index.ts
│   ├── utils/           # Utilidades
│   │   ├── formatters.ts
│   │   ├── pagination.ts
│   │   └── index.ts
│   └── constants/       # Constantes globales
│       └── index.ts
├── styles/              # Estilos globales
│   └── globals.css
└── main.tsx            # Punto de entrada
```

## 🛠️ Instalación y Ejecución

### 1. Instalar dependencias

```bash
npm install
```

### 2. Ejecutar en modo desarrollo

```bash
npm run dev
```

### 3. Compilar para producción

```bash
npm run build
```

### 4. Vista previa de producción

```bash
npm run preview
```

## 🔐 Autenticación (Demo)

El sistema incluye un **login simulado** para demostración:

- **Email**: Cualquier email con formato válido (ej: `demo@test.com`)
- **Contraseña**: Mínimo 6 caracteres (ej: `123456`)

### Flujo de Autenticación

1. El login simula una llamada API con delay de 1 segundo
2. Se genera un token fake y se almacena en localStorage
3. El usuario es redirigido al dashboard
4. El token se envía automáticamente en todas las requests subsequentes
5. El logout limpia la sesión y redirige al login

## 📊 Implementación del Dashboard de Usuarios

### Características Implementadas

- **Lista paginada**: Visualización optimizada de usuarios
- **Búsqueda en tiempo real**: Con debounce para mejor rendimiento
- **Carga con skeleton**: Mejora la experiencia de usuario durante la carga
- **React Query**: Cache y gestión eficiente de datos del servidor
- **Error handling**: Manejo de errores con opciones de reintento

### Implementación Técnica

```typescript
// Hook personalizado con React Query
export const useUsers = ({ page, query }: UseUsersParams) => {
  const queryKey = ["users", { page, query }];

  const { data, isLoading, error } = useQuery({
    queryKey,
    queryFn: () => userService.getUsers(page, query, RESULTS_PER_PAGE),
    staleTime: STALE_TIME,
    gcTime: CACHE_TIME,
  });

  return {
    users: data?.results || [],
    isLoading,
    error: error
      ? error instanceof Error
        ? error.message
        : "An unknown error occurred"
      : null,
    totalPages,
  };
};
```

## 🔄 Manejo de Estado y Token

### Arquitectura de Estado

```
localStorage ←→ Zustand Store ←→ React Context ←→ Components
```

#### 1. **Zustand Store** (`auth.store.ts`)

- **Estado centralizado**: User, token, loading, errors
- **Acciones**: login, logout, initializeAuth
- **Persistencia**: Sincronización automática con localStorage

#### 2. **React Context** (`auth.context.tsx`)

- **Provider**: Wrapper para toda la aplicación
- **Inicialización**: Restaura sesión al cargar la app
- **Tipado**: Interfaces TypeScript completas

#### 3. **Hook personalizado** (`useAuth.ts`)

- **API simple**: `const { user, isAuthenticated, login, logout } = useAuth()`
- **Validación**: Error si se usa fuera del AuthProvider
- **Type safety**: Tipado completo de retorno

### Estrategia de Logout

1. **Limpieza de estado**: Reset completo del store de Zustand
2. **Limpieza de storage**: Eliminación de token y user de localStorage
3. **Redirección**: Navegación automática a `/login`
4. **Interceptor**: Axios interceptor limpia headers de Authorization

## 🎨 Diseño y UX

### Componentes Implementados

- **LoginPage**: Formulario con validación en tiempo real
- **Layout**: Header con user info y logout button
- **UserList**: Lista paginada con búsqueda
- **LoadingStates**: Spinners y skeleton loaders
- **SearchBar**: Input con icono y debounce
- **Pagination**: Navegación entre páginas

### Responsividad

- **Mobile-first**: Diseño optimizado para móviles
- **Grid system**: Uso de Tailwind grid para layouts responsivos
- **Componentes adaptativos**: UI que se ajusta a diferentes tamaños

## 🧪 Decisiones Técnicas

### Principales elecciones tecnológicas

- **React 19**: Aprovechando las últimas mejoras de rendimiento
- **Vite 7**: Build system ultrarrápido con HMR instantáneo
- **TailwindCSS 4**: Utilidades CSS con mejor DX y rendimiento
- **React Query**: Gestión eficiente de estado del servidor
- **Zustand**: Estado global simple y performante

## 📝 Scripts Disponibles

```bash
npm run dev          # Desarrollo con HMR
npm run build        # Build de producción
npm run preview      # Preview del build
npm run lint         # Linting con ESLint
```

## 🚀 Próximos Pasos

- **Testing**: Implementación de pruebas unitarias y de integración
- **Mejoras de rendimiento**: Optimización adicional del bundle
- **Persistencia de filtros**: Guardar estado de búsqueda y paginación
- **Modo oscuro**: Implementación de tema oscuro/claro
- **PWA**: Soporte para instalación como aplicación

---

**Desarrollado con ❤️ usando tecnologías modernas para el desafío de Tenpo**
