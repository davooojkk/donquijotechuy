# Glosario de traducciones

Criterios usados en los catálogos de `i18n/`:

- **Español (`es`)**: es el idioma base. El contenido visible reproduce el texto original del sitio y la carta. Los nombres y descripciones de platos no se duplican en `menu.es.js`: si no hay una entrada en el catálogo español, se usa el texto original de `cartaData.js` / `deliveryData.js`.
- **Inglés (`en`)**: inglés neutro de Estados Unidos, orientado al visitante extranjero. Se mantienen los nombres propios uruguayos y las preparaciones locales cuando no tienen equivalente claro (por ejemplo *Chivito*, *Milanesa*, *Baurú*, *Pamplona*, *Gramajo*).
- **Portugués (`pt`)**: portugués brasileño cercano al uso de Rio Grande do Sul y la frontera con Uruguay. Se usan formas habituales en la región, como *churrasco*, *muçarela*, *pimentão*, *batata frita*, *cachorro-quente*, *sanduíche*, *sorvete*, *cardápio* y *presencial*.

## Términos frecuentes

| Español | English | Português (BR / frontera) |
| --- | --- | --- |
| Carta / Carta presencial | Menu / Dine-in menu | Cardápio / Cardápio presencial |
| Delivery | Delivery | Delivery |
| Parrilla | Grill | Churrasco |
| Pizzería | Pizzeria | Pizzaria |
| Cafetería | Coffee Shop | Cafeteria |
| Minutas | Short Orders | Pratos Rápidos |
| Guarniciones | Sides | Acompanhamentos |
| Mariscos y Pescados | Seafood & Fish | Peixes e Frutos do Mar |
| Menú Kids | Kids Menu | Menu Infantil |
| Helados Crufi | Crufi Ice Cream | Sorvetes Crufi |
| 1/2 metro | Half meter | Meio metro |
| Porción | Portion | Porção |
| Medios de pago | Payment methods | Formas de pagamento |
| Efectivo | Cash | Dinheiro |
| Tarjetas | Cards | Cartões |
| Cotizamos a 8 / 40 | Exchange rate: 8 / 40 | Cotação: 8 / 40 |
| Pedir ahora | Order now | Pedir agora |
| Cómo llegar | Get directions | Como chegar |
| Abrir menú / Cerrar menú | Open menu / Close menu | Abrir menu / Fechar menu |

## Nombres de platos y bebidas

- Se conservan las marcas y denominaciones comerciales: *Don Quijote*, *Crufi*, *Pepsi*, *Salus*, *Patricia*, *Pilsen*, *Stella Artois*, *Zillertal*, *Norton*, *Don Pascual*, *Concha y Toro*, *Casillero del Diablo*, *Freixenet*, *Conaprole*.
- Los cortes y platos sin equivalente exacto se mantienen o se explican entre paréntesis: *Chivito*, *Milanesa*, *Baurú*, *Asado*, *Entrecot*, *Chinchulín*, *Fileto*, *Cazón*.
- En portugués se prefieren formas corrientes en Brasil antes que traducciones literales del español rioplatense (por ejemplo *batata frita* en lugar de *papa frita*, *frango* en lugar de *pollo*, *camarão* en lugar de *camarón*).
- Los precios, la estructura de categorías, subcategorías y platos no se modifican al traducir.

## Validación

Ejecutar desde la raíz del proyecto:

```bash
node scripts/validate-i18n.mjs
```

El script verifica que todas las claves de interfaz usadas en `index.html` y `cartadelivery.html` existan en los tres idiomas, que los catálogos de interfaz tengan las mismas claves y marcadores, y que todas las categorías, subcategorías, nombres y descripciones de la carta estén traducidos al inglés y al portugués.
