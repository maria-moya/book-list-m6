## Proyecto ABP Módulo 6

Proyecto consiste en desarrollar un BookList interactivo utilizando Vue.js que registre, edite, elimine y vizualice una categoria de libros, utilizando:
- Templates, eventos y formularios.
- Vue Router.
- Bootstrap 5.

## Funcionalidad del código

1. Arquitectura Base y Modularidad
App.vue: Cumple el rol de contenedor global. Se estructuró para contener únicamente la barra de navegación (Navbar) y el <RouterView />, respetando la estructura semántica de template, script y style.
  - Componentes Reutilizables: 
      - HeaderComp.vue: Implementa un sistema de slots para inyectar títulos dinámicos en cada vista.
      - CardBookComp.vue: Encapsula la vista individual de un libro, recibiendo la información mediante Props (defineProps).
      - NovedadesComp.vue: Un slider interactivo para destacar libros, promoviendo la reutilización de la CardBookComp.

2. Gestión de Estado y Reactividad
Se implementó Pinia creando el módulo booksStore.js. Esto garantiza que el inventario y las funciones del CRUD estén centralizadas y sean accesibles en tiempo real desde cualquier vista.
Patrón MVVM y Reactividad Básica: Se utilizaron ref y computed para manejar variables locales, simulando interacciones como contadores de lectura, demostrando la vista vinculada directamente al modelo de datos.

3. Vue Router
Se implementó vue-router para simular la navegación fluida:
  - Rutas estáticas: / (Inicio) y /books (Lista de Libros).
  - Rutas Dinámicas (/book/:id): Se recibe el id del libro como parámetro de ruta y se inyecta en BookDetailView.vue a través del decorador props: true.
  - Ruta de Administración (/admin/books): Agregada para separar el flujo de cliente del flujo de inventario (CRUD).

4. Control de Flujo y Directivas
Para la interacción de la interfaz de usuario se controló la visualización empleando las directivas estándar de Vue:
  - v-for: Iteración entre libros obtenidos del Store.
  - v-if y v-else: Para condicionar el renderizado.
  - v-show: Para montar u ocultar retroalimentación visual amena de forma ligera.
  - v-bind y enlazamiento bidireccional: Todo el formulario de creación de libros interactúa mediante v-model, reflejando visualmente cualquier ajuste del modelo de datos de inmediato.

5. Implementación del Formulario y Eventos
El formulario cumple con los requerimientos solicitados (input text, input number, select para categorías y textarea para la descripción).
  - Eventos: Se utilizan escuchas @click para acciones de agregar o la eliminación.
  - Modificadores integrados: El uso de @submit.prevent detiene la recarga por defecto del navegador al enviar el formulario. A su vez, se incluyen eventos de teclado como @keyup.enter permitiendo enviar la información mediante el teclado.
  - SweetAlert2: Para las acciones destructivas de eliminar,Editar y agregar, se integró la librería SweetAlert2. Esto mejora la experiencia de usuario confirmando interacciones de manera estética, asegurando que el usuario apruebe las eliminaciones y ediciones antes de mutar la lista reactiva.

6. Diseño Visual
Se implementó Bootstrap 5 gestionando el layout mediante un sistema de grillas (Row / Col) y Cards orgánicas auto-ajustables.
Se dio énfasis a funcionalidades anexas como paginación real y un filtro por categoría dinámico.

## Autor

**Autor**: Maria Moya
