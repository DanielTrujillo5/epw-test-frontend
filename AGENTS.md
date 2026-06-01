# AGENTS.md

## Proyecto

Frontend web para sistema MiniPOS.

## Stack

- React
- TypeScript
- Vite
- TailwindCSS

## Arquitectura

- src/components = componentes reutilizables
- src/pages = páginas principales
- src/services = llamadas API
- src/hooks = hooks personalizados
- src/layouts = layouts
- src/context = estados globales

## Reglas

- Usar TypeScript estricto
- No usar any
- No usar CSS inline
- Mantener diseño responsive
- Reutilizar componentes
- Mantener consistencia visual

## Backend

El backend está separado en otro proyecto.
Toda comunicación debe hacerse mediante API REST.

## Convenciones

- Componentes en PascalCase
- Hooks empiezan con use
- Servicios API en /services
- Interfaces en /types

## Estado actual

- Dashboard implementado
- Gráficas en desarrollo
- Integración API parcial