export const GENEROS = [
  'Todos',
  'Ficción',
  'Ciencia Ficción',
  'Misterio',
  'Historia',
  'Clásicos',
];

export const LIBROS = [
  {
    id: 'lib-1',
    titulo: 'Cien años de soledad',
    autor: 'Gabriel García Márquez',
    isbn: '978-0307474728',
    genero: 'Ficción',
    copiasTotales: 5,
  },
  {
    id: 'lib-2',
    titulo: 'La sombra del viento',
    autor: 'Carlos Ruiz Zafón',
    isbn: '978-8408079545',
    genero: 'Misterio',
    copiasTotales: 4,
  },
  {
    id: 'lib-3',
    titulo: 'Dune',
    autor: 'Frank Herbert',
    isbn: '978-0441172719',
    genero: 'Ciencia Ficción',
    copiasTotales: 4,
  },
  {
    id: 'lib-4',
    titulo: 'Sapiens: De animales a dioses',
    autor: 'Yuval Noah Harari',
    isbn: '978-0062316097',
    genero: 'Historia',
    copiasTotales: 3,
  },
  {
    id: 'lib-5',
    titulo: 'Orgullo y prejuicio',
    autor: 'Jane Austen',
    isbn: '978-0141439518',
    genero: 'Clásicos',
    copiasTotales: 4,
  },
  {
    id: 'lib-6',
    titulo: 'El nombre de la rosa',
    autor: 'Umberto Eco',
    isbn: '978-8426417558',
    genero: 'Misterio',
    copiasTotales: 3,
  },
  {
    id: 'lib-7',
    titulo: 'Fahrenheit 451',
    autor: 'Ray Bradbury',
    isbn: '978-1451673319',
    genero: 'Ciencia Ficción',
    copiasTotales: 5,
  },
  {
    id: 'lib-8',
    titulo: 'Rayuela',
    autor: 'Julio Cortázar',
    isbn: '978-8420471839',
    genero: 'Ficción',
    copiasTotales: 3,
  },
  {
    id: 'lib-9',
    titulo: 'Los pilares de la Tierra',
    autor: 'Ken Follett',
    isbn: '978-0451207142',
    genero: 'Historia',
    copiasTotales: 4,
  },
  {
    id: 'lib-10',
    titulo: '1984',
    autor: 'George Orwell',
    isbn: '978-0451524935',
    genero: 'Ciencia Ficción',
    copiasTotales: 6,
  },
  {
    id: 'lib-11',
    titulo: 'Pedro Páramo',
    autor: 'Juan Rulfo',
    isbn: '978-8437604182',
    genero: 'Ficción',
    copiasTotales: 3,
  },
  {
    id: 'lib-12',
    titulo: 'Ficciones',
    autor: 'Jorge Luis Borges',
    isbn: '978-0802130303',
    genero: 'Ficción',
    copiasTotales: 4,
  },
  {
    id: 'lib-13',
    titulo: 'La casa de los espíritus',
    autor: 'Isabel Allende',
    isbn: '978-1501117015',
    genero: 'Ficción',
    copiasTotales: 4,
  },
  {
    id: 'lib-14',
    titulo: 'El túnel',
    autor: 'Ernesto Sabato',
    isbn: '978-8432216275',
    genero: 'Ficción',
    copiasTotales: 2,
  },
  {
    id: 'lib-15',
    titulo: 'Conversación en La Catedral',
    autor: 'Mario Vargas Llosa',
    isbn: '978-8420412146',
    genero: 'Ficción',
    copiasTotales: 3,
  },
  {
    id: 'lib-16',
    titulo: 'Los detectives salvajes',
    autor: 'Roberto Bolaño',
    isbn: '978-0312427481',
    genero: 'Ficción',
    copiasTotales: 3,
  },
  {
    id: 'lib-17',
    titulo: 'El amor en los tiempos del cólera',
    autor: 'Gabriel García Márquez',
    isbn: '978-0307389732',
    genero: 'Ficción',
    copiasTotales: 4,
  },
  {
    id: 'lib-18',
    titulo: 'Aura',
    autor: 'Carlos Fuentes',
    isbn: '978-9681661986',
    genero: 'Ficción',
    copiasTotales: 2,
  },
  {
    id: 'lib-19',
    titulo: 'Sobre héroes y tumbas',
    autor: 'Ernesto Sabato',
    isbn: '978-8432224379',
    genero: 'Ficción',
    copiasTotales: 2,
  },
  {
    id: 'lib-20',
    titulo: 'Crimen y castigo',
    autor: 'Fiódor Dostoyevski',
    isbn: '978-0140449136',
    genero: 'Clásicos',
    copiasTotales: 3,
  },
];

export const USUARIOS = [
  { id: 'usr-1', nombre: 'Camila Rojas' },
  { id: 'usr-2', nombre: 'Matías Soto' },
  { id: 'usr-3', nombre: 'Valentina Herrera' },
  { id: 'usr-4', nombre: 'Diego Morales' },
];

export const PRESTAMOS = [
  {
    id: 'prs-1',
    usuarioId: 'usr-1',
    libroId: 'lib-1',
    fechaPrestamo: '2026-12-01',
    fechaDevolucion: '2026-12-22',
    activo: true,
  },
  {
    id: 'prs-2',
    usuarioId: 'usr-1',
    libroId: 'lib-3',
    fechaPrestamo: '2026-12-05',
    fechaDevolucion: '2026-12-26',
    activo: true,
  },
  {
    id: 'prs-3',
    usuarioId: 'usr-2',
    libroId: 'lib-1',
    fechaPrestamo: '2026-12-03',
    fechaDevolucion: '2026-12-24',
    activo: true,
  },
  {
    id: 'prs-4',
    usuarioId: 'usr-2',
    libroId: 'lib-2',
    fechaPrestamo: '2026-12-07',
    fechaDevolucion: '2026-12-28',
    activo: true,
  },
  {
    id: 'prs-5',
    usuarioId: 'usr-3',
    libroId: 'lib-4',
    fechaPrestamo: '2026-12-02',
    fechaDevolucion: '2026-12-23',
    activo: true,
  },
  {
    id: 'prs-6',
    usuarioId: 'usr-4',
    libroId: 'lib-10',
    fechaPrestamo: '2026-12-10',
    fechaDevolucion: '2026-12-31',
    activo: true,
  },
  {
    id: 'prs-7',
    usuarioId: 'usr-4',
    libroId: 'lib-20',
    fechaPrestamo: '2026-11-15',
    fechaDevolucion: '2026-12-06',
    activo: false,
  },
];

export const LIMITE_POR_GENERO = 10;

export function construirLibroConDisponibilidad(libro) {
  const prestamosActivos = PRESTAMOS.filter(
    (p) => p.libroId === libro.id && p.activo
  );
  const copiasPrestadas = prestamosActivos.length;
  const copiasDisponibles = Math.max(0, libro.copiasTotales - copiasPrestadas);

  const usuariosConCopiasPrestadas = prestamosActivos.map((prestamo) => {
    const usuario = USUARIOS.find((u) => u.id === prestamo.usuarioId);
    return {
      prestamoId: prestamo.id,
      usuarioId: prestamo.usuarioId,
      nombre: usuario ? usuario.nombre : 'Usuario no registrado',
      fechaPrestamo: prestamo.fechaPrestamo,
      fechaDevolucion: prestamo.fechaDevolucion,
    };
  });

  return {
    ...libro,
    copiasPrestadas,
    copiasDisponibles,
    usuariosConCopiasPrestadas,
  };
}

export function construirUsuariosConPrestamos() {
  return USUARIOS.map((usuario) => {
    const prestamosUsuario = PRESTAMOS.filter((p) => p.usuarioId === usuario.id).map(
      (prestamo) => {
        const libro = LIBROS.find((l) => l.id === prestamo.libroId);
        return {
          prestamoId: prestamo.id,
          fechaPrestamo: prestamo.fechaPrestamo,
          fechaDevolucion: prestamo.fechaDevolucion,
          activo: prestamo.activo,
          libro: libro
            ? {
                id: libro.id,
                titulo: libro.titulo,
                autor: libro.autor,
                isbn: libro.isbn,
                genero: libro.genero,
              }
            : null,
        };
      }
    );

    return {
      id: usuario.id,
      nombre: usuario.nombre,
      prestamos: prestamosUsuario,
    };
  });
}