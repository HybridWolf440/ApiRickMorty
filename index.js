function getCharacters(done){
    // Se hace una petición HTTP a la API usando fetch (esto regresa una promesa)
    const results = fetch("https://rickandmortyapi.com/api/character");

    results
    .then(response => response.json())
    // Aquí convertimos la respuesta a formato JSON (también devuelve una promesa)
    
    .then (data => {
        // Cuando ya tenemos los datos listos, ejecutamos la función "done"
        // Esto es como un callback para usar los datos fuera de la función
        done(data)
    });
}

// Aquí llamamos la función y le pasamos otra función como parámetro (callback)
getCharacters(data =>{
    // Este console.log sirve para ver toda la información que trae la API
    console.log(data);
})