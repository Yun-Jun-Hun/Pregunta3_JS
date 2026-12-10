# Universidades del Perú

Prototipo en React que consulta universidades peruanas en la API de Hipolabs y permite filtrar los resultados por nombre, dominio o departamento sin recargar la página.

Como la API puede no informar el departamento, la interfaz completa ese campo con un mapeo local de universidades conocidas. El mapeo es parcial y se puede ampliar en `src/universityDepartments.js`; los resultados sin ubicación confirmada aparecen como “Departamento no informado”.

## Ejecutar

```bash
npm install
npm run dev
```

La aplicación obtiene la lista desde `https://universities.hipolabs.com/search?country=Peru` y filtra los datos en el navegador mientras se escribe.

## Renderizado de la lista

La lista se muestra con `universities.map(...)`. Cada tarjeta recibe una `key` basada en el nombre y el dominio (o página web) de la universidad, con un índice como último recurso, porque la API no proporciona un identificador único. React usa esa clave para identificar cada elemento entre renderizados y actualizar la lista eficientemente cuando cambia la búsqueda.

## ¿Por qué separar frontend y backend?

En este prototipo, React puede consultar directamente una API pública y no hace falta mantener un servidor propio. En una aplicación más completa, separar frontend y backend permite centralizar credenciales y reglas de negocio, validar y almacenar datos, controlar el acceso a la API externa y cambiar cada parte de forma independiente. El backend también puede actuar como intermediario si la API externa no ofrece CORS o disponibilidad adecuada.
