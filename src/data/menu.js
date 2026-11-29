// Datos del menú de COMIDAS RÁPIDAS EL BOXTER
// Precios actualizados el 28/11/2026 con las hojas escritas a mano.
//
// price: número sin puntos (7000 = $7.000). La pantalla agrega el "$" y los puntos.
// ingredients: descripción corta. null = no se muestra nada.
// image: imagen importada desde src/assets/images. null = la categoría NO lleva foto.
// Las líneas que empiezan con // son comentarios: NO se muestran en el menú.
//
// Busca con Ctrl + F:
//   SUGERIDA  → descripción escrita a partir del nombre (confirmar con el cliente)
//   CONFIRMAR → dato dudoso que hay que verificar con el cliente

import asadosImg from '../assets/images/ASADOS.jpg'
import desgranadoImg from '../assets/images/DESGRANADO.jpg'
import hamburguesaImg from '../assets/images/HAMBURGUESA.jpg'
import pataconadaImg from '../assets/images/PATACONADA.jpg'
import perroCalienteImg from '../assets/images/PERRO CALIENTE.jpg'
import salchipapaImg from '../assets/images/SALCHIPAPA.jpg'
import salvajadasImg from '../assets/images/SALVAJADAS.jpg'
import wrapsImg from '../assets/images/WPRAS.jpg'

// Textos que se repiten (se escriben una sola vez)
const baseWrap = 'Lechuga, tomate, cebolla, mozzarella y tocineta'
const baseDesgranado =
  'Lechuga, bollo limpio, pimentón, cebolla, queso costeño, maíz y mozzarella'

export const categories = [
  {
    id: 'perros',
    name: 'PERROS CALIENTES',
    image: perroCalienteImg,
    products: [
      { name: 'Sencillo', ingredients: 'Perro caliente clásico', price: 7000 }, // SUGERIDA
      { name: 'Perro a la plancha', ingredients: null, price: 8000 },
      { name: 'Super', ingredients: null, price: 10000 },
      { name: 'Choriperro', ingredients: 'Perro caliente con chorizo', price: 16000 }, // SUGERIDA
      { name: 'Butiperro', ingredients: 'Perro caliente con butifarra', price: 16000 }, // SUGERIDA
      { name: 'Chori-Buti', ingredients: 'Perro caliente con chorizo y butifarra', price: 16000 }, // SUGERIDA
      { name: 'Gemelo', ingredients: 'Doble salchicha', price: 10000 },
      { name: 'Suizo', ingredients: null, price: 20000 }, // CONFIRMAR: la hoja parece decir 26.000
      { name: 'Medio Suizo', ingredients: null, price: 12000 },
      { name: 'Medio Suizo-Pollo/Carne', ingredients: 'Medio suizo con pollo o carne', price: 20000 }, // SUGERIDA
      { name: 'Suizo-Ranchero', ingredients: 'Combinación de suizo y ranchero', price: 24000 }, // SUGERIDA
      { name: 'Suizo-Pollo', ingredients: 'Suizo con pollo', price: 25000 }, // SUGERIDA
      { name: 'PollyPerro', ingredients: 'Perro caliente con pollo', price: 16000 }, // SUGERIDA
      {
        name: 'Super-Boxter',
        ingredients: 'Suiza, chorizo, butifarra, salchicha, pollo y carne',
        price: 25000,
      },
      {
        name: 'Ítalo-Hawaiano',
        ingredients: 'Salchicha, jamón y queso',
        price: 13000,
      },
    ],
  },
  {
    id: 'hamburguesas',
    name: 'HAMBURGUESAS',
    image: hamburguesaImg,
    products: [
      {
        name: 'Hamburguesa de Carne',
        ingredients: 'Hamburguesa con una porción de carne',
        price: 17000,
      },
      {
        name: 'Doble Carne',
        ingredients: 'Hamburguesa con doble porción de carne',
        price: 23000,
      },
      {
        name: 'Hamburguesa de Pollo',
        ingredients: 'Hamburguesa con pollo',
        price: 18000,
      },
      { name: 'Mixta', ingredients: 'Hamburguesa con carne y pollo', price: 24000 }, // SUGERIDA
      { name: 'Ranchera', ingredients: 'Hamburguesa con ranchera', price: 20000 }, // SUGERIDA
      { name: 'Ranchera con Carne', ingredients: 'Hamburguesa con ranchera y carne', price: 28000 }, // SUGERIDA
      { name: 'Ranchera con Pollo', ingredients: 'Hamburguesa con ranchera y pollo', price: 28000 }, // SUGERIDA
      { name: 'Criolla con Huevo', ingredients: 'Hamburguesa criolla con huevo', price: 24000 }, // SUGERIDA
      { name: 'Criolla con Huevo Mixta', ingredients: 'Hamburguesa criolla con huevo, carne y pollo', price: 26000 }, // SUGERIDA
      { name: 'Bacon', ingredients: 'Hamburguesa con tocineta', price: 22000 }, // SUGERIDA
    ],
  },
  {
    id: 'salchipapas',
    name: 'SALCHIPAPAS',
    image: salchipapaImg,
    products: [
      { name: 'Sencilla', ingredients: null, price: 13000 },
      { name: 'Gratinada', ingredients: null, price: 17000 },
      { name: 'Buti-Chorizo', ingredients: null, price: 17000 },
      { name: 'Salchipollo', ingredients: null, price: 20000 },
      { name: 'Salchicarne', ingredients: null, price: 20000 },
      { name: 'Mixta', ingredients: 'Carne y pollo', price: 24000 },
      // CONFIRMAR: estos 5 aparecían sin título en el PDF original
      { name: 'Suiza', ingredients: null, price: 22000 },
      { name: 'Suiza-Pollo', ingredients: null, price: 24000 },
      { name: 'Suiza-Ranchera', ingredients: null, price: 25000 },
      { name: '4 Sabores', ingredients: 'Carne, pollo, butifarra y chorizo', price: 28000 },
      { name: '6 Sabores', ingredients: 'Carne, pollo, butifarra, chorizo, ranchera y suiza', price: 35000 },
    ],
  },
  {
    id: 'desgranados',
    name: 'DESGRANADOS',
    image: desgranadoImg,
    products: [
      { name: 'Pollo', ingredients: baseDesgranado, price: 18000 },
      { name: 'Carne', ingredients: baseDesgranado, price: 19000 },
      { name: 'Carne y Pollo', ingredients: baseDesgranado, price: 22000 },
      {
        name: '4 Sabores',
        ingredients: `${baseDesgranado}. Carne, pollo, butifarra y chorizo`,
        price: 27000,
      },
      // CONFIRMAR: el PDF repetía aquí "(Carne, Pollo, Butifarra y Chorizo)", parece un error
      { name: 'Chorizo y Butifarra', ingredients: baseDesgranado, price: 15000 },
    ],
  },
  {
    id: 'pataconadas',
    name: 'PATACONADAS',
    image: pataconadaImg,
    products: [
      {
        name: 'Personal',
        ingredients: '8 a 10 patacones, pollo y carne, butifarra y chorizo, mozzarella y salsas',
        price: 22000,
      },
      {
        name: 'La Soledeña',
        // CONFIRMAR: la hoja tiene un tachón, parece "18 a 22" patacones
        ingredients: '18 a 22 patacones, pollo y carne, butifarra y chorizo, mozzarella y salsas',
        price: 34000,
      },
      {
        name: 'La Mega Soledeña',
        ingredients: '22 a 24 patacones, pollo y carne, butifarra, suiza, ranchera, chorizo, mozzarella y salsas',
        price: 44000,
      },
    ],
  },
  {
    id: 'wraps',
    name: 'WRAPS',
    image: wrapsImg,
    products: [
      { name: 'Pollo', ingredients: baseWrap, price: 20000 },
      { name: 'Carne', ingredients: baseWrap, price: 20000 },
      { name: 'Carne y Pollo', ingredients: baseWrap, price: 25000 },
      {
        name: 'Mixta',
        ingredients: `${baseWrap} (carne o pollo; butifarra o chorizo)`,
        price: 30000,
      },
    ],
  },
  {
    id: 'asados',
    name: 'ASADOS',
    image: asadosImg,
    products: [
      { name: 'Carne Asada', ingredients: null, price: 30000 },
      { name: 'Pechuga Asada', ingredients: null, price: 26000 },
      { name: 'Loncha de Cerdo', ingredients: null, price: 25000 }, // CONFIRMAR: ¿Loncha o Lomo?
      { name: 'Lomo de Cerdo', ingredients: null, price: 25000 },
      { name: 'Pechuga Gratinada', ingredients: null, price: 30000 },
      { name: 'Costilla BBQ', ingredients: null, price: 30000 },
      { name: 'Carne-Pollo-Cerdo', ingredients: 'Papa a la francesa o bollo limpio', price: 38000 },
      { name: 'Mixto', ingredients: 'Carne y pollo', price: 32000 },
    ],
  },
  {
    id: 'salvajadas',
    name: 'SALVAJADAS',
    subtitle: 'Para compartir',
    image: salvajadasImg,
    products: [
      {
        name: 'La Cariñosa',
        ingredients: '2 porciones de papas, chorizo, butifarra, carne, pollo y manguera',
        price: 33000,
      },
      {
        name: 'La Amorosa',
        ingredients: '3 porciones de papas, chorizo, butifarra, carne, suiza, ranchera, pollo y manguera',
        price: 43000,
      },
      {
        // CONFIRMAR: no aparece en las hojas nuevas, quedó con el precio anterior
        name: 'Familiar',
        ingredients: '4 porciones de papas, chorizo, butifarra, carne, suiza, ranchera, pollo y manguera',
        price: 60000,
      },
      {
        // CONFIRMAR: la hoja parece decir 93.000; puse 83.000 porque las otras subieron $3.000
        name: 'Granjera',
        ingredients: '5 porciones de papas, chorizo, butifarra, carne, suiza, ranchera, pollo y manguera',
        price: 83000,
      },
      {
        // CONFIRMAR: no aparece en las hojas nuevas, quedó con el precio anterior
        name: 'La Boxter',
        ingredients: '8 porciones de papas, chorizo, butifarra, carne, suiza, ranchera, pollo y manguera',
        price: 120000,
      },
    ],
  },
  {
    // JUGOS Y BEBIDAS en una sola categoría (una sola hoja)
    id: 'jugos-bebidas',
    name: 'JUGOS Y BEBIDAS',
    type: 'drinks', // muestra jugos + cócteles a la izquierda y bebidas a la derecha
    image: null, // SIN FOTO

    // Jugos Boxter (fuente: flyer). milk = precio con leche, water = con agua (null = solo leche)
    flavors: [
      { name: 'Tomate de árbol', milk: 6000, water: 5000 },
      { name: 'Maracuyá', milk: 6000, water: 5000 },
      { name: 'Guayaba', milk: 6000, water: 5000 },
      { name: 'Zapote', milk: 6000, water: 5000 },
      { name: 'Níspero', milk: 6000, water: 5000 },
      { name: 'Banano', milk: 6000, water: 5000 },
      { name: 'Mora', milk: 6000, water: 5000 },
      { name: 'Fresa', milk: 6000, water: 5000 },
      { name: 'Jugo de naranja', milk: 6000, water: 6000 },
      { name: 'Milo', milk: 6000, water: null },
    ],

    // Cócteles (fuente: flyer)
    cocktails: [
      { name: 'Cerezada', price: 12500 },
      { name: 'Limonada de coco', price: 13000 },
      { name: 'Piña colada', price: 18000 },
    ],

    // Bebidas (fuente: hoja escrita a mano)
    products: [
      // CONFIRMAR: la hoja no dice "Gaseosa", lo deduje por los tamaños
      { name: 'Gaseosa personal (mini)', ingredients: null, price: 2500 },
      { name: 'Gaseosa personal', ingredients: null, price: 4000 }, // la hoja tenía un 3.500 tachado
      { name: 'Gaseosa 1 litro', ingredients: null, price: 6000 },
      { name: 'Gaseosa 2 litros', ingredients: null, price: 8000 },
      { name: 'Gaseosa 1,5 litros', ingredients: null, price: 10000 },
      { name: 'Jugo Hit 1 litro', ingredients: null, price: 6000 },
      { name: 'Jugo Hit personal', ingredients: null, price: 4000 },
      { name: 'Pony Malta', ingredients: null, price: 7000 }, // CONFIRMAR: la hoja dice solo "Pony"
      { name: 'Jugo del Valle', ingredients: null, price: 7000 }, // CONFIRMAR: ¿es de litro?
      { name: 'Jugo del Valle personal', ingredients: null, price: 3000 },
      { name: 'Agua Manzana 1 litro', ingredients: null, price: 7000 },
      { name: 'Agua Manzana personal', ingredients: null, price: 3000 },
      { name: 'Té', ingredients: null, price: 6000 }, // CONFIRMAR: ¿qué té y qué tamaño?
    ],
  },
  {
    id: 'adicionales',
    name: 'ADICIONALES',
    image: null, // SIN FOTO
    products: [
      { name: 'Papas a la francesa', ingredients: null, price: 6000 },
      { name: 'Queso mozzarella', ingredients: null, price: 5000 },
      { name: 'Tocineta', ingredients: null, price: 5000 },
      { name: 'Jamón', ingredients: null, price: 3000 },
    ],
  },
]