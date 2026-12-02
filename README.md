# Veltrix · Landing

Landing de Veltrix con escenas 3D en tiempo real (Next.js 16, React 19, Tailwind CSS 4, Three.js, Lenis).

## Comandos

```bash
npm install
npm run dev      # desarrollo en http://localhost:3000
npm run build    # build de producción
npm start        # servir el build
npm run lint
```

## Dónde cambiar cosas

- **Textos, servicios, proyectos, equipo, FAQ, número de WhatsApp y redes:** `src/lib/site.ts`
- **Secciones de la página:** `src/components/sections/`
- **Escenas 3D:** `src/lib/three/scenes/` (hero con la burbuja que estalla, servicios, proceso, globo, océano de partículas)
- **Colores y estilos globales:** `src/app/globals.css`

## Notas

- Las escenas 3D se cargan después de la primera pintura y se pausan cuando no están en pantalla.
- Con "reducir movimiento" activado en el sistema, se muestran fijas y sin scroll suave.
- Si el navegador no soporta WebGL, se muestra un degradado en lugar del 3D.
