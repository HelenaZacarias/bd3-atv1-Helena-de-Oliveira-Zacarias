/*Criação da constante de banco de dados*/
const database = 'BD3-NoSQL-AtlasMongoDB';

/*Criacão da constante de nome da coleção de arquivos*/
const collection = 'bd3-nosql-atv1';

/*
Cria o banco de dados caso esse não exista
se existir seleciona o banco de dados. 
*/
use(database);

/* Cria uma coleção de dados */
db.createCollection(collection);

