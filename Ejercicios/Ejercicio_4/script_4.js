const denominaciones = [

    // SUPRAAUTONÓMICAS
    "DOP Cava",
    "DOP Jumilla",
    "DOP Rioja",
    "IGP Ribera del Queiles",

    // ANDALUCÍA
    "DOP Condado de Huelva",
    "DOP Granada",
    "DOP Jerez-Xérès-Sherry / Jerez / Xérès / Sherry",
    "DOP Lebrija",
    "DOP Málaga",
    "DOP Manzanilla-Sanlúcar de Barrameda / Manzanilla",
    "DOP Montilla-Moriles",
    "DOP Sierras de Málaga",
    "IGP Altiplano de Sierra Nevada",
    "IGP Bailén",
    "IGP Cádiz",
    "IGP Córdoba",
    "IGP Cumbres del Guadalfeo",
    "IGP Desierto de Almería",
    "IGP Laderas del Genil",
    "IGP Laujar-Alpujarra",
    "IGP Los Palacios",
    "IGP Norte de Almería",
    "IGP Ribera del Andarax",
    "IGP Sierra Norte de Sevilla",
    "IGP Sierra Sur de Jaén",
    "IGP Sierras de Las Estancias y Los Filabres",
    "IGP Torreperogil",
    "IGP Villaviciosa de Córdoba",

    // ARAGÓN
    "DOP Aylés",
    "DOP Calatayud",
    "DOP Campo de Borja",
    "DOP Cariñena",
    "DOP Somontano",
    "DOP Urbezo",
    "IGP Bajo Aragón",
    "IGP Ribera del Gállego - Cinco Villas",
    "IGP Ribera del Jiloca",
    "IGP Valdejalón",
    "IGP Valle del Cinca",

    // ASTURIAS
    "DOP Cangas",

    // BALEARES
    "DOP Binissalem",
    "DOP Pla i Llevant",
    "IGP Formentera",
    "IGP Ibiza / Eivissa",
    "IGP Illes Balears",
    "IGP Isla de Menorca / Illa de Menorca",
    "IGP Mallorca",
    "IGP Serra de Tramuntana-Costa Nord",

    // CANARIAS
    "DOP Abona",
    "DOP El Hierro",
    "DOP Gran Canaria",
    "DOP Islas Canarias",
    "DOP La Gomera",
    "DOP La Palma",
    "DOP Lanzarote",
    "DOP Tacoronte-Acentejo",
    "DOP Valle de Güímar",
    "DOP Valle de la Orotava",
    "DOP Ycoden-Daute-Isora",

    // CANTABRIA
    "IGP Costa de Cantabria",
    "IGP Liébana",

    // CASTILLA Y LEÓN
    "DOP Abadía Retuerta",
    "DOP Arlanza",
    "DOP Arribes",
    "DOP Bierzo",
    "DOP Cebreros",
    "DOP Cigales",
    "DOP Dehesa Peñalba",
    "DOP León",
    "DOP Ribera del Duero",
    "DOP Rueda",
    "DOP Sierra de Salamanca",
    "DOP Tierra del Vino de Zamora",
    "DOP Toro",
    "DOP Uruñuela",
    "DOP Valles de Benavente",
    "DOP Valtiendas",
    "IGP Castilla y León",

    // CASTILLA-LA MANCHA
    "DOP Almansa",
    "DOP Calzadilla",
    "DOP Campo de Calatrava",
    "DOP Campo de La Guardia",
    "DOP Casa del Blanco",
    "DOP Dehesa del Carrizal",
    "DOP Dominio de Valdepusa",
    "DOP El Vicario",
    "DOP Finca Élez",
    "DOP Guijoso",
    "DOP La Jaraba",
    "DOP La Mancha",
    "DOP Los Cerrillos",
    "DOP Manchuela",
    "DOP Méntrida",
    "DOP Mondéjar",
    "DOP Pago Florentino",
    "DOP Ribera del Júcar",
    "DOP Río Negro",
    "DOP Rosalejo",
    "DOP Uclés",
    "DOP Valdepeñas",
    "DOP Vallegarcía",
    "IGP Castilla",

    // CATALUÑA
    "DOP Alella",
    "DOP Cataluña / Catalunya",
    "DOP Conca de Barberà",
    "DOP Costers del Segre",
    "DOP Empordà",
    "DOP Montsant",
    "DOP Penedès",
    "DOP Pla de Bages",
    "DOP Priorat / Priorato",
    "DOP Tarragona",
    "DOP Terra Alta",

    // EXTREMADURA
    "DOP Ribera del Guadiana",
    "IGP Extremadura",

    // GALICIA
    "DOP Monterrei",
    "DOP Rías Baixas",
    "DOP Ribeira Sacra",
    "DOP Ribeiro",
    "DOP Valdeorras",
    "IGP Barbanza e Iria",
    "IGP Betanzos",
    "IGP Ribeiras do Morrazo",
    "IGP Terras do Navia",
    "IGP Valle del Miño-Ourense / Val do Miño-Ourense",

    // LA RIOJA
    "IGP Valles de Sadacia",

    // MADRID
    "DOP Vinos de Madrid",

    // MURCIA
    "DOP Bullas",
    "DOP Yecla",
    "IGP Campo de Cartagena",
    "IGP Murcia",

    // NAVARRA
    "DOP Bolandín",
    "DOP Navarra",
    "DOP Pago de Arínzano",
    "DOP Pago de Otazu",
    "DOP Prado de Irache",
    "IGP 3 Riberas",

    // PAÍS VASCO
    "DOP Arabako Txakolina / Txakolí de Álava / Chacolí de Álava",
    "DOP Bizkaiko Txakolina / Chacolí de Bizkaia / Txakolí de Bizkaia",
    "DOP Getariako Txakolina / Chacolí de Getaria / Txakolí de Getaria",

    // COMUNIDAD VALENCIANA
    "DOP Alicante",
    "DOP Chozas Carrascal",
    "DOP El Terrerazo",
    "DOP Los Balagueses",
    "DOP Tharsys",
    "DOP Utiel-Requena",
    "DOP Valencia",
    "DOP Vera de Estenas",
    "IGP Castelló"
];

//Prueba de número de denominaciones
console.log("denominaciones", denominaciones.length);



const listaDO = document.getElementById("wineList");
const searchInput = document.getElementById("searchInput");

for (const denominacion of denominaciones) {
    console.log(denominacion);
    
    const li= document.createElement("li");
    
    li.textContent = denominacion;
    
    listaDO.appendChild(li);
};

searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase();
    for (const li of listaDO.children) {
        if (li.textContent.toLowerCase().includes(searchText)) {
            li.style.display = "flex";
        } else {
            li.style.display = "none";
        }
    }
});