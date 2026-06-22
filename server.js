const express = require('express');
const { graphqlHTTP} = require('express-graphql');

const sequelize = require('./database/database');
const schema = require('./schema/schema');


// Abrir el archivo server.js e importar los modelos:
const Director = require('./models/Director');
const Pelicula = require('./models/Pelicula');
const Actor = require('./models/Actor');
const Elenco = require('./models/Elenco');

// Relaciones
//Un director puede dirigir varias películas y una película pertenece a un único director.
Director.hasMany(Pelicula);
Pelicula.belongsTo(Director);

//Una película puede tener varios actores y un actor puede participar en varias películas (relación muchos a muchos).
Pelicula.belongsToMany(Actor, { through: Elenco, foreignKey: 'peliculaId' });
Actor.belongsToMany(Pelicula, { through: Elenco, foreignKey: 'actorId' });

const app = express();

sequelize.sync({ force: true })
.then(() => {

    console.log('Base de datos creada');

})
.catch((error) => {
    console.log(error);
});

// Middleware de GraphQL
app.use('/graphql', graphqlHTTP({
  schema,
  graphiql: true // Habilita la interfaz web de pruebas
}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});