# Proyecto BDD Personalizado

Este proyecto lo armé aplicando **BDD (Behavior Driven Development)** en Node.js con Cucumber.  
Incluye dos casos de uso que desarrollé:

1. **Prensa hidráulica (GRAFCET)**  
   Simulación de estados de una prensa controlada por sensores y E-stop.

2. **Resumen financiero**  
   Procesamiento de transacciones para calcular balance, promedios y detectar movimientos grandes.

## Cómo usarlo

1. Instalar dependencias:
```bash
npm install
```

2. Correr todos los tests:
```bash
npm test
```

3. Correr solo la prensa:
```bash
npm run test:prensa
```

4. Correr solo las finanzas:
```bash
npm run test:finanzas
```

## Notas
- Cambié la configuración para generar reportes en JSON en la carpeta `reports/`.
- Los features están en español y pensados para ser claros y prácticos.
- A futuro quiero mejorar validaciones y simular tiempos en la prensa.
